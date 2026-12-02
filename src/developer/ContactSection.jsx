import { useRef, useState } from 'react';
import { ArrowRight, Check, Copy, Download, Mail, ShieldCheck } from 'lucide-react';
import { profile } from './data.js';
import { Button, Modal } from './ui.jsx';
import { useScrollLock } from '../hooks.js';

export default function ContactSection() {
  const [values, setValues] = useState({ name: '', email: '', project: '' });
  const [draft, setDraft] = useState(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [formError, setFormError] = useState('');
  const textRef = useRef(null);
  useScrollLock(Boolean(draft));
  const message = draft ? `EXODUS project enquiry\n\nName: ${draft.name}\nEmail: ${draft.email}\n\nThe idea\n${draft.project}\n` : '';
  const submit = event => {
    event.preventDefault();
    if (!values.name.trim() || values.project.trim().length < 10) {
      setFormError('Please add your name and a little more detail about the idea.');
      event.currentTarget.elements.namedItem(!values.name.trim() ? 'name' : 'project')?.focus();
      return;
    }
    setFormError(''); setCopied(false); setCopyError(false);
    setDraft({ ...values, name: values.name.trim(), email: values.email.trim(), project: values.project.trim() });
  };
  const copy = async () => {
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(message);
      else { textRef.current.focus(); textRef.current.select(); if (!document.execCommand('copy')) throw new Error('Clipboard unavailable'); }
      setCopied(true); setCopyError(false);
    } catch { textRef.current?.focus(); textRef.current?.select(); setCopyError(true); }
  };
  const save = () => {
    const url = URL.createObjectURL(new Blob([message], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a'); link.href = url; link.download = 'exodus-project-brief.txt'; document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return <section id="contact" className="developer-contact"><div className="contact-glow" aria-hidden="true" /><div className="section-shell contact-layout">
    <div className="developer-contact-copy" data-reveal="true"><p className="eyebrow"><span />Good things start with a conversation</p><h2>Something in mind?<br /><span>Let's build it well.</span></h2><p>A new website, a useful application or a better version of what you already have. Tell me what you are thinking.</p><div className="contact-promise"><span><Check size={14} />A thoughtful first step</span><span><Check size={14} />A clearer way forward</span></div>{profile.email ? <a className="contact-email" href={`mailto:${profile.email}`}><Mail size={17} />{profile.email}<ArrowRight size={17} /></a> : <p className="contact-email-pending"><Mail size={16} />Direct email details are being updated.</p>}</div>
    <form className="project-enquiry-form" onSubmit={submit} data-reveal="true"><div className="enquiry-form-heading"><span><span />A little about your idea</span><small>All fields are required</small></div><div className="form-field-row"><label>Your name<input name="name" autoComplete="name" required maxLength="100" placeholder="What should I call you?" value={values.name} onChange={event => setValues(current => ({ ...current, name: event.target.value }))} /></label><label>Your email<input name="email" type="email" autoComplete="email" required maxLength="180" placeholder="you@example.com" value={values.email} onChange={event => setValues(current => ({ ...current, email: event.target.value }))} /></label></div><label>What are you thinking?<textarea name="project" required rows="4" minLength="10" maxLength="5000" placeholder="Tell me a little about the idea, the goals and what a good outcome looks like." value={values.project} onChange={event => setValues(current => ({ ...current, project: event.target.value }))} /></label>{formError && <p className="form-error" role="alert">{formError}</p>}<div className="enquiry-form-bottom"><p><ShieldCheck size={15} />Nothing is sent automatically.</p><Button type="submit" variant="white">Prepare enquiry</Button></div><p className="enquiry-form-note">Create a brief you can review, copy or save. Email delivery is not connected yet.</p></form>
  </div>
    <Modal open={Boolean(draft)} onClose={() => setDraft(null)} title="Your project brief" labelId="enquiry-dialog-title" className="enquiry-dialog"><div className="enquiry-draft"><p>A considered start. Review the details below before you choose what to do next.</p><textarea ref={textRef} readOnly aria-label="Prepared project enquiry" value={message} rows="11" /><div className="enquiry-draft-actions"><Button onClick={copy} icon={false} variant="dark">{copied ? <><Check size={16} />Copied</> : <><Copy size={16} />Copy enquiry</>}</Button><Button onClick={save} icon={false} variant="outline"><Download size={16} />Save brief</Button>{profile.email && <Button href={`mailto:${profile.email}?subject=${encodeURIComponent('A project for EXODUS')}&body=${encodeURIComponent(message)}`}>Open email</Button>}</div><p className="draft-status" aria-live="polite">{copyError ? 'Your browser could not copy automatically. The brief is selected so you can copy it yourself.' : copied ? 'Your enquiry is copied. Nothing has been sent.' : 'Your information stays here until you choose to share it.'}</p></div></Modal>
  </section>;
}

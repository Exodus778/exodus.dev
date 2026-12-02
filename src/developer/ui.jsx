import { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

export function Brand({ footer = false, className = '' }) {
  if (footer) return <img className={`brand-lockup ${className}`} src="/images/developer/exodus-lockup-512.webp" alt="EXODUS Web Development" width="512" height="241" />;
  return (
    <span className={`brand ${className}`}>
      <img className="brand-name" src="/images/developer/exodus-wordmark-512.webp" alt="EXODUS Web Development" width="512" height="86" />
    </span>
  );
}

export function Button({ href, variant = 'primary', children, icon = true, className = '', ...props }) {
  const Tag = href ? 'a' : 'button';
  return <Tag {...(href ? { href } : { type: 'button' })} className={`button button-${variant} ${className}`} {...props}><span>{children}</span>{icon && <ArrowUpRight size={17} aria-hidden="true" />}</Tag>;
}

// eyebrowIcon swaps the default dot marker for a lucide glyph.
export function SectionHeading({ eyebrow, eyebrowIcon: Icon, children, description, className = '' }) {
  return <div className={`section-intro ${className}`} data-reveal="true"><div>{eyebrow && <p className="eyebrow">{Icon ? <Icon size={14} strokeWidth={1.9} aria-hidden="true" /> : <span />}{eyebrow}</p>}<h2>{children}</h2></div>{description && <p className="section-description">{description}</p>}</div>;
}

export function Modal({ open, onClose, title, children, className = '', labelId = 'modal-title' }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return <dialog ref={ref} className={`site-dialog ${className}`} aria-labelledby={labelId} onCancel={(event) => { event.preventDefault(); onClose(); }} onClick={(event) => { if (event.target === ref.current) onClose(); }}>
    <div className="dialog-panel"><div className="dialog-top"><h2 id={labelId}>{title}</h2><button className="icon-button" type="button" aria-label="Close dialog" onClick={onClose}><X size={20} /></button></div>{children}</div>
  </dialog>;
}

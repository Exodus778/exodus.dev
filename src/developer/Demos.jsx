import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Bell, Check, ChevronDown, ChevronRight, FolderKanban, LayoutDashboard, ListTodo, MessageSquare, Minus, Moon, MoreHorizontal, Plus, Search, Settings, ShoppingBag, Sparkles, Sun, Users, X } from 'lucide-react';

function useLocalList(key, initial, enabled, valid = Array.isArray) {
  const [value, setValue] = useState(() => {
    if (!enabled) return initial;
    try { const saved = JSON.parse(localStorage.getItem(key)); return valid(saved) ? saved : initial; } catch { return initial; }
  });
  useEffect(() => { if (enabled) try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* The preview still works without browser storage. */ } }, [enabled, key, value]);
  return [value, setValue];
}

export function BrowserFrame({ domain, children, className = '' }) {
  return <div className={`browser-frame ${className}`}><div className="browser-toolbar"><span className="browser-dots"><i /><i /><i /></span><span className="browser-address"><span />{domain}</span><span className="browser-toolbar-end"><MoreHorizontal size={15} /></span></div>{children}</div>;
}

const initialTasks = [
  { id: 'overview', text: 'Build the project overview', status: 'active', tag: 'Interface', color: 'purple' },
  { id: 'navigation', text: 'Refine the mobile navigation', status: 'active', tag: 'Design', color: 'blue' },
  { id: 'settings', text: 'Connect the settings flow', status: 'next', tag: 'Application', color: 'amber' },
  { id: 'validation', text: 'Review form validation', status: 'active', tag: 'Quality', color: 'purple' },
  { id: 'states', text: 'Polish the empty states', status: 'done', tag: 'Design', color: 'blue' },
  { id: 'library', text: 'Document the component library', status: 'done', tag: 'Interface', color: 'purple' },
];

function OrbitDemo({ interactive }) {
  const [tasks, setTasks] = useLocalList('exodus-orbit-tasks', initialTasks, interactive, value => Array.isArray(value) && value.length > 0 && value.every(task => typeof task.text === 'string' && ['active', 'next', 'done'].includes(task.status)));
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [adding, setAdding] = useState(false);
  const [taskText, setTaskText] = useState('');
  const [notice, setNotice] = useState('');
  const input = useRef(null);
  const completed = tasks.filter(task => task.status === 'done').length;
  const percent = Math.round(completed / tasks.length * 100);
  const visible = tasks.filter(task => (filter === 'all' || (filter === 'active' ? task.status !== 'done' : task.status === 'done')) && task.text.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => { if (adding) input.current?.focus(); }, [adding]);
  const addTask = event => {
    event.preventDefault();
    const text = taskText.trim();
    if (!text) return;
    setTasks(current => [...current, { id: `task${Date.now()}`, text, status: 'active', tag: 'New task', color: 'purple' }]);
    setTaskText(''); setAdding(false); setFilter('all'); setQuery(''); setNotice('Your task has been added to this browser demo.');
  };

  return <div className="demo-scene orbit-demo" data-demo="orbit">
    <aside className="demo-sidebar"><div className="orbit-demo-brand"><span><i /><i /><i /></span>orbit<span className="tiny-pro">workspace</span></div><div className="demo-workspace"><span className="workspace-avatar">E</span><span>EXODUS Studio<small>Demo workspace</small></span><ChevronDown size={13} /></div><p className="demo-sidebar-label">Workspace</p><div className="demo-side-item active"><LayoutDashboard size={16} />Overview</div><div className="demo-side-item"><ListTodo size={16} />My tasks<span className="demo-nav-count">{tasks.length - completed}</span></div><div className="demo-side-item"><FolderKanban size={16} />Projects</div><div className="demo-side-item"><MessageSquare size={16} />Messages<span className="demo-unread" /></div><p className="demo-sidebar-label demo-project-label">Your projects</p>{['Website redesign', 'Product experience', 'Design system'].map((label, index) => <div className="demo-project-item" key={label}><i className={`project-dot dot-${index}`} />{label}</div>)}<div className="demo-sidebar-bottom"><div className="demo-side-item"><Settings size={16} />Settings</div><div className="demo-profile"><span>EX</span><div>EXODUS<small>Portfolio concept</small></div><MoreHorizontal size={16} /></div></div></aside>
    <div className="orbit-main"><header className="demo-app-header"><div><span className="demo-breadcrumb">Workspace</span><ChevronRight size={13} /><strong>Overview</strong></div><div className="demo-header-tools"><label className="demo-search"><Search size={14} /><input aria-label="Search tasks" placeholder="Search workspace" value={query} onChange={event => setQuery(event.target.value)} /></label><Bell size={16} /><span className="demo-avatar">EX</span></div></header>
      <div className="orbit-content"><div className="demo-page-heading"><div><p className="demo-overline">A LITTLE CLARITY GOES A LONG WAY</p><h3>Make room for good work<span>.</span></h3><p>Here is how your projects are coming together.</p></div><button type="button" className="demo-primary" onClick={() => setAdding(value => !value)}><Plus size={15} />Add task</button></div>
        <div className="orbit-stat-grid"><div><span className="orbit-stat-icon"><FolderKanban size={17} /></span><div><p>Open tasks</p><strong>{tasks.length - completed}<small>to move forward</small></strong></div></div><div><span className="orbit-stat-icon blue"><Check size={17} /></span><div><p>Completed</p><strong>{completed}<small>small wins count</small></strong></div></div><div><span className="orbit-stat-icon peach"><Sparkles size={17} /></span><div><p>Project progress</p><strong>{percent}%<small>one step at a time</small></strong></div></div></div>
        <div className="orbit-content-grid"><section className="orbit-task-panel"><div className="demo-panel-heading"><h4>Your workstream <span>{tasks.length}</span></h4><span className="demo-muted-icon"><MoreHorizontal size={19} /></span></div><div className="demo-tabs" role="group" aria-label="Task status filters">{[['all', 'All tasks'], ['active', 'In progress'], ['done', 'Completed']].map(([value, label]) => <button type="button" key={value} aria-pressed={filter === value} className={filter === value ? 'active' : ''} onClick={() => setFilter(value)}>{label}</button>)}</div>
          {adding && <form className="orbit-add-form" onSubmit={addTask}><input ref={input} aria-label="New task title" placeholder="What needs to be done?" maxLength="90" value={taskText} onChange={event => setTaskText(event.target.value)} required /><button className="demo-primary" type="submit">Save task</button><button className="demo-small-icon" type="button" aria-label="Cancel new task" onClick={() => setAdding(false)}><X size={15} /></button></form>}
          <div className="task-list">{visible.map(task => <div className={`task-row ${task.status === 'done' ? 'task-complete' : ''}`} key={task.id}><button type="button" className="task-checkbox" aria-label={`${task.status === 'done' ? 'Reopen' : 'Complete'} ${task.text}`} aria-pressed={task.status === 'done'} onClick={() => { setTasks(current => current.map(item => item.id === task.id ? { ...item, status: item.status === 'done' ? 'active' : 'done' } : item)); setNotice('Task updated in this browser.'); }}>{task.status === 'done' && <Check size={12} />}</button><span className="task-title">{task.text}</span><span className={`task-tag ${task.color}`}>{task.tag}</span><span className="task-row-dots"><MoreHorizontal size={15} /></span></div>)}{visible.length === 0 && <p className="demo-empty">No tasks match this view.</p>}</div><div className="orbit-task-footer"><span><span className="demo-live-dot" />Browser demo</span><span>{visible.length} tasks in view</span></div>
        </section><aside className="orbit-project-card"><span className="orbit-project-glyph"><FolderKanban size={22} /></span><span className="demo-overline">IN FOCUS</span><h4>A better website<br />starts here.</h4><p>A shared place for the details that bring the experience together.</p><div className="orbit-progress-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="48" /><circle cx="60" cy="60" r="48" style={{ strokeDasharray: `${percent * 3.016} 301.6` }} /></svg><span>{percent}%<small>completed</small></span></div><div className="orbit-project-team"><span>E</span><span>D</span><span>P</span><small>A little collaboration.</small></div></aside></div>
        <p className="demo-screen-reader" aria-live="polite">{notice}</p>
      </div>
    </div>
  </div>;
}

const storeProducts = [
  { id: 'one', name: 'Form One', category: 'care', label: 'The daily essential', price: 48, variant: 'violet' },
  { id: 'two', name: 'Form Two', category: 'care', label: 'A little everyday luxury', price: 64, variant: 'pearl' },
  { id: 'studio', name: 'Form Studio', category: 'essentials', label: 'Made for your ritual', price: 84, variant: 'sand' },
];
const money = value => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);

function FormDemo({ interactive }) {
  const [filter, setFilter] = useState('all');
  const [bag, setBag] = useLocalList('exodus-form-bag', [], interactive, value => Array.isArray(value) && value.every(item => storeProducts.some(product => product.id === item.id) && Number.isInteger(item.quantity) && item.quantity > 0 && item.quantity <= 99));
  const [open, setOpen] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [notice, setNotice] = useState('');
  const productsRef = useRef(null);
  const bagButton = useRef(null);
  const closeButton = useRef(null);
  const storeRef = useRef(null);
  const savedScroll = useRef(0);
  const count = bag.reduce((total, item) => total + item.quantity, 0);
  const total = bag.reduce((sum, item) => sum + storeProducts.find(product => product.id === item.id).price * item.quantity, 0);
  const visible = storeProducts.filter(product => filter === 'all' || product.category === filter);
  const add = product => {
    setBag(current => current.some(item => item.id === product.id) ? current.map(item => item.id === product.id ? { ...item, quantity: Math.min(item.quantity + 1, 99) } : item) : [...current, { id: product.id, quantity: 1 }]);
    setNotice(`${product.name} added to your demo bag.`);
  };
  const change = (id, amount) => setBag(current => current.map(item => item.id === id ? { ...item, quantity: Math.min(item.quantity + amount, 99) } : item).filter(item => item.quantity > 0));
  const openBag = () => {
    savedScroll.current = storeRef.current?.scrollTop || 0;
    if (storeRef.current) storeRef.current.scrollTop = 0;
    setOpen(true); setCheckout(false);
    requestAnimationFrame(() => closeButton.current?.focus());
  };
  const close = () => {
    setOpen(false);
    requestAnimationFrame(() => {
      if (storeRef.current) storeRef.current.scrollTop = savedScroll.current;
      bagButton.current?.focus({ preventScroll: true });
    });
  };

  return <div ref={storeRef} className={`demo-scene form-demo ${open ? 'is-bag-open' : ''}`} data-demo="form" onKeyDown={event => { if (open && event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); close(); } }}>
    <div className="form-store-content" inert={open ? true : undefined}><div className="form-announcement">Considered objects. Everyday rituals.</div><header className="form-store-header"><strong>FORM<span>.</span></strong><div><span className="active">Collection</span><span>Our philosophy</span><span>The journal</span></div><button type="button" ref={bagButton} className="store-bag-button" aria-label={`Open shopping bag with ${count} ${count === 1 ? 'item' : 'items'}`} onClick={openBag}><ShoppingBag size={16} /><span>Bag</span><b>{count}</b></button></header>
      <section className="form-store-hero"><div><span className="form-store-eyebrow">A LITTLE LESS. A LITTLE BETTER.</span><h3>Good things.<br /><em>Simple rituals.</em></h3><p>Objects that feel as good as they look.<br />Made to find a place in your everyday.</p><button type="button" onClick={() => productsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })}>Explore the collection<ArrowRight size={15} /></button><span className="form-hero-note">Thoughtfully made. Beautifully simple.</span></div><div className="form-product-hero"><span className="form-product-halo" /><img src="/images/developer/form-object.webp" alt="Form One concept product" /><span className="form-floating-label"><i />Meet your new essential</span></div></section>
      <section className="form-collection" ref={productsRef}><div className="form-collection-heading"><div><span className="form-store-eyebrow">THE COLLECTION</span><h4>Small collection. Lasting impression.</h4></div><div className="form-filters" role="group" aria-label="Product collection filters">{[['all', 'All'], ['care', 'Daily care'], ['essentials', 'Essentials']].map(([value, label]) => <button type="button" key={value} aria-pressed={filter === value} className={filter === value ? 'active' : ''} onClick={() => setFilter(value)}>{label}</button>)}</div></div><div className="form-product-grid">{visible.map(product => <article className="form-product-card" key={product.id}><div className={`form-product-image ${product.variant}`}><span>FORM OBJECTS</span><img src="/images/developer/form-object.webp" alt={`${product.name} concept product`} /><button type="button" aria-label={`Add ${product.name} to bag`} onClick={() => add(product)}><Plus size={17} /></button></div><div className="form-product-info"><div><h5>{product.name}</h5><p>{product.label}</p></div><strong>{money(product.price)}</strong></div></article>)}</div><p className="form-store-demo-note">A storefront concept. Products and prices are illustrative.</p></section>
    </div>
    {open && <><button type="button" className="form-bag-backdrop" aria-label="Close shopping bag backdrop" onClick={close} /><aside className="form-shopping-bag" role="group" aria-label="Shopping bag"><div className="form-bag-title"><h4>Your bag <span>{count}</span></h4><button type="button" ref={closeButton} aria-label="Close shopping bag" onClick={close}><X size={19} /></button></div>{bag.length ? <><div className="form-bag-items">{bag.map(item => { const product = storeProducts.find(value => value.id === item.id); return <div className="form-bag-item" key={item.id}><img src="/images/developer/form-object.webp" alt="" className={product.variant} /><div><h5>{product.name}</h5><p>{money(product.price)}</p><div className="form-quantity"><button type="button" aria-label={`Decrease ${product.name} quantity`} onClick={() => change(item.id, -1)}><Minus size={12} /></button><span>{item.quantity}</span><button type="button" aria-label={`Increase ${product.name} quantity`} onClick={() => change(item.id, 1)}><Plus size={12} /></button></div></div><strong>{money(product.price * item.quantity)}</strong></div>; })}</div><div className="form-bag-bottom"><div><span>Subtotal</span><strong>{money(total)}</strong></div><p>Shipping and taxes would be calculated at checkout.</p><button type="button" onClick={() => setCheckout(true)}>Demo checkout<ArrowRight size={15} /></button>{checkout && <p className="form-checkout-notice" role="status">This is a portfolio concept. No order has been placed and no payment is processed.</p>}</div></> : <div className="form-bag-empty"><ShoppingBag size={30} /><h5>A little room for something good.</h5><p>Your demo bag is empty.</p><button type="button" onClick={close}>Explore the collection</button></div>}</aside></>}
    <p className="demo-screen-reader" aria-live="polite">{notice}</p>
  </div>;
}

const chartSeries = {
  week: [25, 38, 32, 57, 44, 71, 67, 89, 73, 97, 86, 111],
  month: [35, 29, 48, 41, 64, 52, 79, 67, 92, 80, 105, 123],
  quarter: [18, 31, 27, 43, 39, 62, 57, 88, 76, 101, 113, 132],
};
const chartMetrics = {
  week: ['12,840', '4m 12s', '3.8%'],
  month: ['48,296', '4m 38s', '4.2%'],
  quarter: ['142,870', '5m 06s', '4.8%'],
};
const pageData = [
  { name: 'Home', visits: '18,240', share: 80, change: '+12.4%' },
  { name: 'Product', visits: '12,804', share: 62, change: '+8.6%' },
  { name: 'Pricing', visits: '8,420', share: 43, change: '+16.2%' },
  { name: 'Journal', visits: '5,630', share: 29, change: '+4.8%' },
];

function SignalDemo() {
  const gradientId = useId();
  const [period, setPeriod] = useState('month');
  const [light, setLight] = useState(false);
  const [search, setSearch] = useState('');
  const [point, setPoint] = useState(null);
  const values = chartSeries[period];
  const path = useMemo(() => values.map((value, index) => `${index ? 'L' : 'M'}${30 + index * 53},${215 - value * 1.25}`).join(' '), [values]);
  const area = `${path} L613,235 L30,235 Z`;
  const metrics = chartMetrics[period];
  const pages = pageData.filter(page => page.name.toLowerCase().includes(search.toLowerCase()));

  return <div className={`demo-scene signal-demo ${light ? 'signal-light' : ''}`} data-demo="signal">
    <aside className="demo-sidebar signal-sidebar"><div className="signal-brand"><span><i /><i /><i /><i /></span>signal<span className="signal-brand-dot">.</span></div><div className="signal-workspace"><span>E</span><div>EXODUS Analytics<small>Demo workspace</small></div><ChevronDown size={13} /></div><p className="demo-sidebar-label">Analytics</p><div className="demo-side-item active"><LayoutDashboard size={16} />Overview</div><div className="demo-side-item"><Users size={16} />Audience</div><div className="demo-side-item"><ArrowUpRight size={16} />Acquisition</div><div className="demo-side-item"><FolderKanban size={16} />Pages</div><div className="demo-side-item"><Sparkles size={16} />Events</div><div className="demo-sidebar-bottom"><div className="signal-upgrade"><Sparkles size={18} /><strong>Clarity changes things.</strong><p>Put the important numbers in focus.</p></div><div className="demo-side-item"><Settings size={16} />Workspace settings</div></div></aside>
    <div className="signal-main"><header className="demo-app-header"><div><span className="demo-breadcrumb">Workspace</span><ChevronRight size={13} /><strong>Overview</strong></div><div className="demo-header-tools"><span className="signal-sample"><i />Sample data</span><button type="button" className="demo-small-icon" aria-label={light ? 'Use dark dashboard theme' : 'Use light dashboard theme'} onClick={() => setLight(value => !value)}>{light ? <Moon size={16} /> : <Sun size={16} />}</button><span className="demo-avatar">EX</span></div></header>
      <div className="signal-content"><div className="demo-page-heading"><div><p className="demo-overline">THE BIG PICTURE, WITHOUT THE NOISE</p><h3>A little more insight.</h3><p>Understand what is working and where to go next.</p></div><div className="signal-periods" role="group" aria-label="Analytics date range">{[['week', '7 days'], ['month', '30 days'], ['quarter', '90 days']].map(([value, label]) => <button type="button" key={value} onClick={() => { setPeriod(value); setPoint(null); }} aria-pressed={period === value} className={period === value ? 'active' : ''}>{label}</button>)}</div></div>
        <div className="signal-stat-grid">{[['Total visits', metrics[0], '+12.8%', 'purple'], ['Average engagement', metrics[1], '+8.2%', 'blue'], ['Conversion rate', metrics[2], '+0.6%', 'mint']].map(([label, value, change, color]) => <div key={label}><p>{label}<span className={`signal-stat-dot ${color}`} /></p><strong>{value}</strong><span><ArrowUpRight size={12} />{change}<small>vs previous period</small></span></div>)}</div>
        <section className="signal-chart-panel"><div className="demo-panel-heading"><div><h4>Visitors over time</h4><p>A view of your sample audience activity.</p></div><span className="signal-chart-legend"><i />Visitors</span></div><div className="signal-chart" onMouseLeave={() => setPoint(null)}><svg viewBox="0 0 650 260" preserveAspectRatio="none" role="img" aria-label="Sample visitor trend" data-period={period} onMouseMove={event => { const bounds = event.currentTarget.getBoundingClientRect(); setPoint(Math.max(0, Math.min(11, Math.round(((event.clientX - bounds.left) / bounds.width * 650 - 30) / 53)))); }}><defs><linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#aa81ff" stopOpacity=".27" /><stop offset="100%" stopColor="#aa81ff" stopOpacity="0" /></linearGradient></defs>{[40, 90, 140, 190, 235].map(y => <line key={y} x1="30" x2="625" y1={y} y2={y} className="chart-gridline" />)}<path d={area} fill={`url(#${gradientId})`} /><path d={path} className="signal-chart-line" />{point !== null && <><line x1={30 + point * 53} x2={30 + point * 53} y1="20" y2="235" className="chart-hover-line" /><circle cx={30 + point * 53} cy={215 - values[point] * 1.25} r="5" fill="#b592ff" stroke="#fff" strokeWidth="2" /></>}{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((label, index) => <text x={30 + index * 96} y="257" key={label}>{label}</text>)}</svg>{point !== null && <span className="chart-tooltip">{values[point] * 100} sample visits</span>}</div></section>
        <div className="signal-bottom-grid"><section className="signal-pages"><div className="demo-panel-heading"><h4>Pages in focus</h4><label className="signal-page-search"><Search size={12} /><input aria-label="Search pages" placeholder="Search pages" value={search} onChange={event => setSearch(event.target.value)} /></label></div><div className="signal-page-table">{pages.map(page => <div key={page.name}><span>{page.name}</span><i><b style={{ width: `${page.share}%` }} /></i><strong>{page.visits}</strong><small>{page.change}</small></div>)}{!pages.length && <p className="demo-empty">No pages match your search.</p>}</div></section><section className="signal-channels"><h4>Where people find you</h4>{[['Direct', '46%', 46], ['Search', '32%', 32], ['Social', '22%', 22]].map(([name, value, width]) => <div key={name}><span><i />{name}</span><strong>{value}</strong><b style={{ width: `${width}%` }} /></div>)}</section></div>
      </div>
    </div>
  </div>;
}

export default function DemoScene({ type, interactive = false }) {
  if (type === 'form') return <FormDemo interactive={interactive} />;
  if (type === 'signal') return <SignalDemo />;
  return <OrbitDemo interactive={interactive} />;
}

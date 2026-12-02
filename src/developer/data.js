export const profile = {
  brand: 'EXODUS',
  descriptor: 'Web Development',
  role: 'Full stack web developer',
  email: '',
  github: '',
  linkedin: '',
  cvUrl: '',
};

export const navigation = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Contact', href: '#contact' },
];

export const projectData = [
  {
    id: 'orbit',
    name: 'Orbit Workspace',
    type: 'Application',
    category: 'Team productivity platform',
    tagline: 'Turn scattered work into one decisive view.',
    description: 'A workspace concept engineered so a team can read priority, ownership and progress in a single pass, then act without ever leaving the screen.',
    tags: ['React', 'State Architecture', 'Design System'],
    number: '01',
    domain: 'orbit.preview',
    challenge: 'Teams lose their mornings hunting for status. The brief was to replace a crowded dashboard with one view that answers a single question: what needs attention right now.',
    focus: 'Priority is carried by hierarchy and position, never by colour alone. Filters, inline completion and keyboard reachable controls keep every common action one step away.',
    targets: [
      'Complete a task in one click with no page reload',
      'Filtered views resolve instantly from local state',
      'Every control reachable by keyboard and screen reader',
    ],
    architecture: ['React interface composed from reusable primitives', 'Node.js service for projects, roles and permissions', 'PostgreSQL schema for tasks, assignment and activity history'],
    built: 'The task interactions in this preview are fully functional. New and completed tasks persist in your browser.',
  },
  {
    id: 'form',
    name: 'Form Store',
    type: 'Commerce',
    category: 'Conversion focused storefront',
    tagline: 'Fewer steps between interest and checkout.',
    description: 'A boutique commerce concept where confident typography carries the brand and the path to purchase stays visible on every screen size.',
    tags: ['React', 'Commerce UI', 'Responsive Design'],
    number: '02',
    domain: 'form.preview',
    challenge: 'A small collection has to feel distinctive without burying the next step. Every extra decision between browsing and the bag costs a sale.',
    focus: 'A restrained product grid gives each item room, collection filters narrow intent quickly, and a persistent bag keeps the total and the next action always in view.',
    targets: [
      'Bag total updates with no full page navigation',
      'Collection filtering stays usable down to 320 pixels',
      'Product imagery served in modern formats at tuned sizes',
    ],
    architecture: ['React storefront holding product and bag state', 'Node.js service for catalog, pricing and inventory', 'Database and a payment provider for a production launch'],
    built: 'Collection filters and bag interactions are functional. Checkout is a demonstration and processes no payment.',
  },
  {
    id: 'signal',
    name: 'Signal Analytics',
    type: 'Data',
    category: 'Decision support dashboard',
    tagline: 'Make the number that matters impossible to miss.',
    description: 'An analytics concept that turns a sample dataset into a readable story, so the answer arrives before the explanation does.',
    tags: ['React', 'Data Visualization', 'Dashboard UI'],
    number: '03',
    domain: 'signal.preview',
    challenge: 'Most dashboards fill the screen with numbers and leave the interpretation to the reader. This one had to lead with the finding.',
    focus: 'A decisive overview sits above readable trends. Date controls and search narrow the picture without resetting context or losing the comparison.',
    targets: [
      'Headline figure legible within the first screen',
      'Range changes repaint the chart without a reload',
      'Colour never the only carrier of meaning',
    ],
    architecture: ['React charts with accessible filter controls', 'Aggregation layer serving precomputed event rollups', 'PostgreSQL queries and a cache for a production pipeline'],
    built: 'Date controls, chart interactions and page search are functional against clearly labelled sample data.',
  },
];

export const expertise = [
  { icon: 'interface', title: 'Interfaces that convert', description: 'Responsive, accessible interfaces built to hold attention and carry people toward the action that matters.', tags: ['React', 'TypeScript', 'Accessibility'] },
  { icon: 'application', title: 'Logic that scales', description: 'APIs, authentication and application flows designed to stay predictable as features, data and traffic grow.', tags: ['Node.js', 'REST', 'Auth'] },
  { icon: 'data', title: 'Data you can trust', description: 'Schemas and clear boundaries that keep information consistent, fast to query and inexpensive to extend later.', tags: ['PostgreSQL', 'Modeling', 'Caching'] },
  { icon: 'delivery', title: 'Delivery that holds up', description: 'Testing, performance budgets and deployment pipelines so the result stays fast long after launch day.', tags: ['Testing', 'CI', 'Performance'] },
];

export const process = [
  { number: '01', icon: 'target', title: 'Define the outcome', copy: 'Agree the result the project has to produce, and the measure that will prove it.' },
  { number: '02', icon: 'route', title: 'Architect the path', copy: 'Map the journey, the interface and the data model before any production code is written.' },
  { number: '03', icon: 'hammer', title: 'Build in the open', copy: 'Ship in reviewable increments so progress stays visible and direction stays correctable.' },
  { number: '04', icon: 'gauge', title: 'Measure and refine', copy: 'Test against the target, tune performance and hand over something ready to grow.' },
];

export const questions = [
  { question: 'Can you work from an existing design?', answer: 'Yes. A supplied design can be translated into a responsive, accessible interface, with attention to the states and behaviour between breakpoints that static files rarely cover.' },
  { question: 'What if I already have an application?', answer: 'An existing codebase can be reviewed to understand the constraints, the risks and the highest value improvements, so scope is agreed on evidence rather than assumption.' },
  { question: 'How do we measure success?', answer: 'We agree the target before the build starts, whether that is load performance, accessibility conformance, conversion on a key flow or simply a codebase your team can extend without help.' },
  { question: 'How does a project usually begin?', answer: 'With a short conversation about the outcome you need and the people who will use it. Scope, responsibilities and delivery dates are then agreed together before work starts.' },
  { question: 'Are these examples live client projects?', answer: 'No. The featured examples are original portfolio concepts. Their working previews run on local browser state and sample data, never on production services or client information.' },
];

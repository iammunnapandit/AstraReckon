// Homepage copy. Edit here — sections read from these lists.
// Items marked `placeholder` must be replaced with real, verified content before launch.

// `summary` and `tags` (capabilities) appear on the service panels — keep them to work AstraReckon delivers.
export const SERVICES = [
  {
    title: 'Custom Software Development',
    text: 'Build scalable software tailored to your business.',
    summary:
      'From internal tools to customer-facing platforms, we design and engineer software around the way your business actually works — built to scale as you grow.',
    tags: ['Web applications', 'APIs & integrations', 'Cloud-native'],
    photo: 'svc-software',
    alt: 'Software engineer working across multiple monitors of application code',
  },
  {
    title: 'ERP Development',
    text: 'Connect finance, operations, inventory and business processes.',
    summary:
      'We implement and tailor ERP systems that bring finance, operations, inventory and reporting together into one connected source of truth.',
    tags: ['Finance & accounting', 'Inventory & operations', 'Custom modules'],
    photo: 'svc-erp',
    alt: 'Business analytics dashboard with revenue and operations charts on a laptop',
  },
  {
    title: 'Business Automation',
    text: 'Automate repetitive workflows and improve operational efficiency.',
    summary:
      'We map repetitive processes and replace them with reliable automated workflows, so your team spends its time on the work that matters.',
    tags: ['Workflow automation', 'AI automation', 'System integrations'],
    photo: 'svc-automation',
    alt: 'Engineer programming an automated production system',
  },
  {
    title: 'SEO & Digital Growth',
    text: 'Improve online visibility and convert digital traffic into business growth.',
    summary:
      'We improve how customers find you online — technical SEO, content and analytics working together to turn traffic into enquiries.',
    tags: ['Technical SEO', 'Content strategy', 'Analytics & reporting'],
    photo: 'svc-seo',
    alt: 'Website analytics dashboard showing traffic, sessions and conversion data',
  },
  {
    title: 'Web & Mobile Development',
    text: 'Build modern web and mobile experiences.',
    summary:
      'Fast, accessible websites and mobile apps with clean interfaces — built on modern frameworks and designed around real users.',
    tags: ['React / Next.js', 'iOS & Android', 'UI / UX design'],
    photo: 'svc-web-mobile',
    alt: 'Mobile app in hand with the matching desktop web application behind it',
  },
  {
    title: 'Technology Consulting',
    text: 'Create technology strategies aligned with business objectives.',
    summary:
      'Clear advice on architecture, platforms and roadmaps, so every technology investment lines up with what the business is trying to achieve.',
    tags: ['Technology strategy', 'Architecture reviews', 'Digital roadmaps'],
    photo: 'svc-consulting',
    alt: 'Technology consultant mapping system architecture on a whiteboard',
  },
]

export const DIFFERENTIATORS = [
  ['Business-first thinking', 'We start with how your business works and what it needs to achieve — then choose the technology.'],
  ['Engineering excellence', 'Senior engineers, code review and automated testing on every project, not just the large ones.'],
  ['Scalable architecture', 'Systems designed to handle more users, data and integrations as the business grows.'],
  ['Transparent collaboration', 'Short iterations, working software early and a clear view of progress, budget and risk.'],
  ['Long-term partnership', 'We stay after launch to support, maintain and improve what we built together.'],
]

// Keep to technologies AstraReckon actually delivers with.
export const EXPERTISE = [
  ['Frontend & Backend', ['React', 'Next.js', 'Node.js', 'Python', '.NET', 'Java']],
  ['Mobile', ['React Native', 'Flutter', 'iOS', 'Android']],
  ['Cloud & DevOps', ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'CI/CD']],
  ['AI / ML', ['Machine Learning', 'Generative AI', 'AI Automation', 'Intelligent Systems']],
  ['Database & APIs', ['PostgreSQL', 'MySQL', 'MongoDB', 'REST APIs', 'GraphQL']],
]

export const PROCESS = [
  ['Discovery', 'Understand the business, users, systems and goals.'],
  ['Strategy & Planning', 'Define scope, architecture, roadmap and budget.'],
  ['Design', 'Shape user journeys, interfaces and system design.'],
  ['Development', 'Build in short, transparent iterations.'],
  ['Testing', 'Verify quality, security and performance.'],
  ['Launch & Support', 'Go live, monitor, maintain and improve.'],
]

export const INDUSTRIES = [
  ['Healthcare', 'Clinical and operational systems that keep care connected.', 'ind-healthcare', 'Doctor using a smartphone for digital healthcare'],
  ['Finance', 'Reliable financial platforms, analytics and reporting.', 'ind-finance', 'Financial market analytics on a trading screen'],
  ['E-commerce', 'Commerce platforms built to convert and scale.', 'ind-ecommerce', 'Customer completing an online purchase with a card and laptop'],
  ['Education', 'Digital learning platforms for students and institutions.', 'ind-education', 'Student joining an online class on a laptop'],
  ['Real Estate', 'Property technology, listings and portfolio analytics.', 'ind-real-estate', 'Modern architect-designed home at dusk'],
  ['Startups / SMEs', 'Products and systems for fast-growing businesses.', 'ind-startups', 'Small team building a digital product together'],
]

// Demonstration projects — shown with a clear label. Replace with real, approved client work.
export const CASE_STUDIES = [
  {
    placeholder: true,
    title: 'Custom ERP platform',
    industry: 'Manufacturing',
    challenge: 'Finance, inventory and sales ran on disconnected tools and spreadsheets.',
    solution: 'A custom ERP unifying sales, inventory, procurement, finance and analytics.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    result: '[Verified outcome, e.g. XX% faster month-end close]',
    photo: 'work-manufacturing',
    alt: 'Robotic arms assembling car bodies on a factory production line',
  },
  {
    placeholder: true,
    title: 'Custom business software',
    industry: 'Professional services',
    challenge: 'Manual, paper-based workflows slowed delivery and hid performance.',
    solution: 'A web application automating client onboarding, billing and reporting.',
    tech: ['Next.js', 'Python', 'MySQL', 'Azure'],
    result: '[Verified outcome, e.g. XX hours saved per week]',
    photo: 'work-software',
    alt: 'Business web application dashboard showing revenue and billing figures on a laptop',
  },
  {
    placeholder: true,
    title: 'SEO & digital growth',
    industry: 'E-commerce',
    challenge: 'Strong products, but low organic visibility and weak conversion.',
    solution: 'Technical SEO, content strategy and conversion analytics.',
    tech: ['Technical SEO', 'Google Analytics', 'Search Console'],
    result: '[Verified outcome, e.g. XX% growth in organic traffic]',
    photo: 'work-ecommerce',
    alt: 'Customer receiving an online order delivered in a cardboard parcel',
  },
]

// Placeholder testimonials — replace only with real, approved client quotes.
export const TESTIMONIALS = [1, 2, 3].map((n) => ({
  quote: 'Add a verified client testimonial here — a short quote about the problem solved and the result achieved.',
  name: `[Client name ${n}]`,
  role: '[Role]',
  company: '[Company]',
}))

// Placeholders — replace XX with verified AstraReckon figures.
export const STATS = [
  ['XX+', 'Projects delivered'],
  ['XX+', 'Clients'],
  ['XX+', 'Years of experience'],
  ['XX+', 'Team members'],
]

export const FAQ = [
  [
    'What type of software does AstraReckon develop?',
    'Custom business software, ERP systems, web and mobile applications, workflow automation and integrations, plus the websites and digital platforms that support SEO and growth.',
  ],
  [
    'How long does a software project take?',
    'It depends on scope. A focused application or integration can take a few weeks; a full ERP or platform is delivered in phases over several months. You get a timeline after discovery.',
  ],
  [
    'How does the development process work?',
    'Discovery, strategy and planning, design, development, testing, then launch and support. We work in short iterations so you see working software early and can steer priorities.',
  ],
  [
    'How much does custom software development cost?',
    'Cost depends on scope, complexity and integrations. After a discovery conversation we provide a clear estimate — fixed-scope or phased — before any build begins.',
  ],
  [
    'Do you provide support and maintenance?',
    'Yes. We offer ongoing support, monitoring, updates and improvements after launch so your systems stay secure and keep pace with the business.',
  ],
  [
    'What technologies do you work with?',
    'Modern web, mobile, cloud, data and AI technologies — including React, Next.js, Node.js, Python, .NET, Flutter, AWS, Azure and PostgreSQL. We choose the stack that fits the problem.',
  ],
  [
    'Can AstraReckon integrate with existing systems?',
    'Yes. We connect new software with your existing ERP, CRM, accounting, e-commerce and third-party tools through APIs and integrations, so data flows without manual work.',
  ],
]

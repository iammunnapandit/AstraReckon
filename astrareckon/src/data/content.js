// Site copy, word for word from "AstraReckon_Website_Final_Client_Requirements_for_Developer.docx"
// (section numbers below refer to that document). Edit the copy here.

export const CONTACT_EMAIL = 'contact@astrareckon.com'

// Main navigation (doc 18). `page` matches data-page on each HTML entry; Contact opens the enquiry popup.
export const NAV = [
  { label: 'Home', href: '/', page: 'home' },
  { label: 'About', href: '/about/', page: 'about' },
  { label: 'Solutions', href: '/solutions/', page: 'solutions' },
  { label: 'Services', href: '/services/', page: 'services', sub: true },
  { label: 'How We Work', href: '/how-we-work/', page: 'process' },
  { label: 'Contact', contact: true },
]

// 2. Core business positioning
export const POSITIONING =
  'AstraReckon helps businesses simplify complex and manual processes through custom software, system integration, business automation, ERP and AI-powered solutions.'
export const OPERATING_MESSAGE = [
  'Understand the business process',
  'Identify inefficiencies',
  'Build/Integrate the right technology',
  'Automate',
  'Support & Improve',
]
export const FRAMEWORK = 'Build • Integrate • Automate'

// 23. Final intended message
export const INTENDED_MESSAGE =
  'If your business has manual processes, disconnected systems, repetitive work, or software that does not fit your needs, AstraReckon can build, integrate and automate the technology to solve it.'

// 3. Hero
export const HERO_TEXT =
  'AstraReckon builds custom software, automates routine work with AI and helps you reach customers on social media.'
export const HERO_SUPPORT = ['Understand the problem.', 'Design the solution.', 'Build for growth.']

// 4. About AstraReckon
export const ABOUT_TEXT = [
  'AstraReckon is a technology solutions company focused on helping businesses simplify operations, automate repetitive processes, connect existing systems and build software around the way they actually work.',
  'We work with businesses that rely on manual processes, spreadsheets, disconnected applications or software that no longer fits their requirements.',
  'Our approach is simple: understand the business problem first, identify the right technology approach, build or integrate the solution, automate where possible and continue improving it as the business grows.',
  'Our focus includes custom business software, ERP and business applications, system and API integration, workflow automation, web and mobile applications, AI solutions and WhatsApp automation.',
]
export const VALUES = [
  ['Understand Before We Build', 'Understand the business process, users, challenges and objectives first.'],
  ['Practical Technology', 'Recommend technology based on business needs rather than technology for its own sake.'],
  ['Integration Over Isolation', 'Connect existing systems wherever possible instead of creating another disconnected application.'],
  ['Built for Growth', 'Design solutions that can evolve as business requirements, users and operations grow.'],
]

// 6. Our Services. The slug links to the detail section. Featured services also have a hero label.
export const SERVICES_INTRO =
  'We build software around your business, connect the systems your team uses and help you reach new customers through social media.'
export const SERVICES = [
  {
    slug: 'custom-business-software',
    title: 'Custom Business Software',
    heroLabel: 'Custom Software',
    summary: 'Software designed around the way your business actually works.',
    capabilities: [
      'Custom business applications',
      'ERP',
      'CRM',
      'HR / HRMS',
      'Inventory Management',
      'Payroll Management',
      'Sales & Order Management',
      'Business dashboards',
      'Internal business applications',
    ],
    photo: 'service-custom-software',
    alt: 'Tablet displaying software and database development concepts',
  },
  {
    slug: 'dynamics-365fo',
    title: 'Dynamics 365FO',
    heroLabel: 'Dynamics 365FO',
    summary: 'Connect finance, supply chain and operational processes with Microsoft Dynamics 365 Finance & Operations.',
    capabilities: [
      'Finance and accounting',
      'Procurement and sourcing',
      'Inventory and warehouse management',
      'Supply chain management',
      'Production control',
      'Reporting and analytics',
      'Data migration and integrations',
      'Configuration and support',
    ],
    photo: 'service-dynamics-365fo',
    alt: 'Microsoft Dynamics 365 business applications ecosystem infographic',
  },
  {
    slug: 'system-integration',
    title: 'System Integration',
    summary: 'Connect your applications, systems and data so your business works as one connected ecosystem.',
    capabilities: [
      'API integration',
      'ERP/CRM integration',
      'Third-party integrations',
      'Application integration',
      'Data synchronization',
      'Payment/service integrations',
      'Connected business workflows',
    ],
    photo: 'service-system-integration',
    alt: 'Business systems connected through a mobile integration workflow',
  },
  {
    slug: 'business-automation',
    title: 'Business Automation',
    summary: 'Reduce repetitive manual work through intelligent workflows and process automation.',
    capabilities: [
      'Workflow automation',
      'Approval workflows',
      'Notification automation',
      'Data-entry automation',
      'Business process automation',
      'Email automation',
      'Document/process workflows',
      'WhatsApp workflows',
    ],
    photo: 'service-business-automation',
    alt: 'Business automation workflow displayed on a mobile device',
  },
  {
    slug: 'web-mobile-applications',
    title: 'Web & Mobile Applications',
    heroLabel: 'Mobile Applications',
    summary: 'Build modern digital applications for customers, employees and business operations.',
    capabilities: [
      'Business websites',
      'Web applications',
      'Customer portals',
      'Employee portals',
      'Mobile applications',
      'Android/iOS applications',
      'E-commerce applications',
      'Custom digital platforms',
    ],
    photo: 'service-web-mobile',
    alt: 'Illustrated mobile and web application interfaces',
  },
  {
    slug: 'ai-whatsapp-automation',
    title: 'AI & WhatsApp Automation',
    heroLabel: 'AI Automation',
    summary: 'Use AI and conversational automation to improve customer engagement and business workflows.',
    capabilities: [
      'AI chatbots',
      'Customer-support assistants',
      'Lead-generation bots',
      'AI business assistants',
      'AI-powered workflows',
      'WhatsApp automation',
      'WhatsApp lead capture',
      'Conversational business workflows',
    ],
    photo: 'service-ai-whatsapp',
    alt: 'WhatsApp messaging symbols connected through digital workflows',
  },
  {
    slug: 'social-media-marketing',
    title: 'Social Media Marketing',
    heroLabel: 'Social Media Marketing',
    summary: 'Reach the right audience with social content and ad campaigns, then see which posts lead to enquiries.',
    capabilities: [
      'Audience research',
      'Content calendars',
      'Post design and copy',
      'Community management',
      'Paid social campaigns',
      'Performance reports',
    ],
    photo: 'case-seo',
    alt: 'Campaign dashboard showing click-through rates and performance trends',
  },
]

// 8. Why Choose AstraReckon
export const DIFFERENTIATORS = [
  ['Business-First Thinking', 'We understand the process, challenge and objective before recommending technology.'],
  ['Solutions Built Around You', 'We design solutions around actual business requirements rather than forcing a business into a predefined system.'],
  ['Integration Over Isolation', 'We connect systems, applications, data and workflows so the technology ecosystem works together.'],
  ['Practical Technology', 'We focus on useful, maintainable technology that addresses a real business need.'],
  ['Scalable Solutions', 'Solutions are designed to evolve as users, operations and requirements grow.'],
  ['Long-Term Partnership', 'Support, enhancements, optimization and future technology needs can continue after launch.'],
]

// 10. Our Process
export const PROCESS = [
  ['Discover', 'Understand the business, current processes, users, systems, challenges and objectives.'],
  ['Analyse', 'Identify opportunities for digitization, automation, integration and improvement.'],
  ['Plan', 'Define scope, priorities, architecture, technology, integrations, roadmap and delivery approach.'],
  ['Design', 'Design intuitive user experiences and practical business workflows.'],
  ['Build', 'Develop, integrate and configure the solution iteratively.'],
  ['Test', 'Validate functionality, integrations, performance, usability and reliability.'],
  ['Launch', 'Deploy the solution and support the transition to production.'],
  ['Improve', 'Provide ongoing support, enhancements, optimization and future improvements.'],
]

// 11. Industries / Business Domains: [name, photo, alt]
// The hyphen in E‑commerce is non-breaking (U+2011), so a narrow panel never splits the word
export const INDUSTRIES = [
  ['Startups & SMEs', 'ind-startups', 'Growing business team planning a digital product'],
  ['Professional Services', 'about', 'Consulting team planning a client project around a whiteboard'],
  ['Retail & E‑commerce', 'ind-ecommerce', 'Customer completing an online purchase with a card and laptop'],
  ['Trading & Distribution', 'case-erp', 'Laptop showing sales and inventory dashboards'],
  ['Manufacturing', 'work-manufacturing', 'Robotic arms assembling car bodies on a factory production line'],
  ['Real Estate', 'ind-real-estate', 'Modern residential property'],
  ['Education', 'ind-education', 'Online class in progress on a laptop'],
  ['Other Growing Businesses', 'hero', 'Two colleagues with tablets walking through a data centre'],
]
export const INDUSTRIES_NOTE =
  'Our solutions are designed around business processes and can be adapted to different industries based on specific operational requirements.'

// 12. Solution Showcase. Illustrative concepts, not client projects: always labelled 'Solution Concept'.
export const CASE_STUDIES = [
  {
    title: 'Business Process Automation Platform',
    challenge: 'Manual processes, spreadsheets and repetitive operational tasks.',
    solution: 'Centralized workflows, approvals, notifications and dashboards.',
    outcome: 'Improved visibility and reduced manual effort.',
    photo: 'process',
    alt: 'Hand mapping a business workflow on a planning board',
  },
  {
    title: 'Integrated CRM & Lead Management',
    url: 'https://integrated-crm-lead-management.b12sites.com/',
    challenge: 'Customer and lead information spread across multiple channels.',
    solution: 'Centralized CRM, automated follow-ups, dashboards and communication integration.',
    outcome: 'Better lead visibility and a more structured sales process.',
    photo: 'work-software',
    alt: 'Business web application dashboard showing revenue and billing figures on a laptop',
  },
  {
    title: 'AI-Powered Customer Support Assistant',
    challenge: 'Teams spend significant time answering repetitive customer questions.',
    solution: 'AI assistant connected to approved business information and workflows.',
    outcome: 'Faster responses and reduced repetitive support workload.',
    photo: 'work-ecommerce',
    alt: 'Customer receiving an online order delivered in a cardboard parcel',
  },
]

// 16. Final Call-to-Action
export const FINAL_CTA_TEXT =
  "Whether you want to automate a process, build custom software, connect your systems, implement a business application or explore AI, tell us what you're trying to solve and we'll help you explore the right technology approach."

// 17. Footer
export const FOOTER_TAGLINE = 'Technology that simplifies. Automation that scales.'
export const FOOTER_TEXT =
  'AstraReckon helps businesses transform complex processes into practical digital solutions through custom software, Dynamics 365FO, business automation, system integration and AI-powered technology.'
// [label, Services page anchor]
export const FOOTER_SERVICES = [
  ['Custom Software', 'custom-business-software'],
  ['Dynamics 365FO', 'dynamics-365fo'],
  ['Business Automation', 'business-automation'],
  ['ERP & Business Applications', 'custom-business-software'],
  ['System & API Integration', 'system-integration'],
  ['AI Solutions', 'ai-whatsapp-automation'],
  ['Web & Mobile Applications', 'web-mobile-applications'],
  ['WhatsApp Automation', 'ai-whatsapp-automation'],
  ['Social Media Marketing', 'social-media-marketing'],
]

// Sections below are not on the site at present (see App.jsx); their copy is unchanged.

// Capabilities rather than unverified vendor or technology claims.
export const EXPERTISE = [
  ['Web & Frontend', ['Business websites', 'Web applications']],
  ['Backend & APIs', ['Business applications', 'System integration']],
  ['Mobile', ['Android applications', 'iOS applications']],
  ['Cloud & Data', ['Business data', 'Dashboards & reporting']],
  ['AI & Automation', ['AI assistants', 'Workflow automation', 'WhatsApp workflows']],
]

export const TESTIMONIALS = [
  {
    quote:
      'Successful technology projects begin with understanding the business problem and continue through reliable delivery, support and continuous improvement.',
    name: 'Built Around Client Success',
    role: 'AstraReckon approach',
    company: 'Business technology solutions',
  },
]

export const STATS = [
  ['Business-first', 'solutions'],
  ['Connected', 'systems'],
  ['Practical', 'automation'],
  ['Ongoing', 'improvement'],
]

export const FAQ = [
  [
    'What type of businesses do you work with?',
    'We work with startups, SMEs and growing businesses that want to digitize operations, automate repetitive processes, connect existing systems or build custom software around their requirements.',
  ],
  [
    'Can you build software specifically for our business process?',
    'Yes. We can design custom business applications around your workflows, users, requirements and future growth plans.',
  ],
  [
    'Do you work with existing systems?',
    'Yes. Where appropriate, we can integrate existing applications, databases and business systems through APIs and other integration approaches rather than replacing everything.',
  ],
  [
    'Can you automate existing manual processes?',
    'Yes. We first understand the current process and identify repetitive or inefficient activities that can be digitized or automated.',
  ],
  [
    'Do you provide ERP solutions?',
    'Yes. We can develop, customize, integrate or support ERP and related business applications depending on the business requirement.',
  ],
  [
    'Can you integrate WhatsApp?',
    'WhatsApp can be integrated into appropriate business workflows for communication, notifications, lead capture, customer interaction and automation, subject to applicable platform requirements.',
  ],
  [
    'Do you provide AI solutions?',
    'We can explore practical AI use cases such as chatbots, business assistants, document processing, knowledge assistants and AI-enabled workflows based on the business requirement.',
  ],
  [
    'How long does a project take?',
    'Timelines depend on scope, complexity, integrations, number of users and requirements. After understanding the requirement, we can propose an appropriate delivery plan.',
  ],
  [
    'Do you provide support after launch?',
    'Yes. Support, maintenance, enhancements and optimization can be provided based on the project requirements and agreed engagement model.',
  ],
  [
    'Do you offer fixed-price projects?',
    'Yes, where requirements and scope can be clearly defined. For evolving or complex requirements, a phased or other engagement model may be more appropriate.',
  ],
  [
    'How much does a project cost?',
    'Pricing depends on scope, functionality, integrations, technology, complexity and delivery requirements. We prefer to understand the business requirement before providing a meaningful estimate.',
  ],
]

export type GalleryImage = { src: string; alt: string; orientation?: "mobile" | "wide" };

export type Project = {
  slug: string;
  title: string;
  category: string;
  eyebrow: string;
  summary: string;
  overview: string;
  useCase: string;
  workflow: string;
  role: string;
  capabilities: string[];
  technologies: string[];
  cover: GalleryImage;
  gallery: GalleryImage[];
};

const image = (src: string, alt: string, orientation?: GalleryImage["orientation"]): GalleryImage => ({ src, alt, orientation });

export const projects: Project[] = [
  {
    slug: "finarch-construction-management", title: "Finarch Construction Management", category: "Construction operations platform", eyebrow: "Multi-site business software",
    summary: "A unified internal platform for construction companies to manage sites, clients, teams, tasks, inventory, and accounting from one workspace.",
    overview: "Built for Finarch Construction, this Next.js operations suite replaces scattered spreadsheets and disconnected tools with one role-aware system for running multiple construction sites and client engagements. The interface uses a clean, data-first admin theme: a crisp white workspace, soft blue navigation, blue primary actions, and colour-coded operational metrics that make key information easy to scan.",
    useCase: "Designed for construction businesses coordinating multiple companies, projects, sites, clients, workforce members, suppliers, purchase orders, materials, assets, budgets, and accounts. Multi-user access gives each team member the tools and visibility appropriate to their role.",
    workflow: "The dashboard surfaces live project, site, inventory, task, purchase-order, asset, budget, warehouse, audit, and approval signals. Dedicated project and task views help teams plan work and track progress, while accounting and inventory workflows keep costs, stock, suppliers, and site operations connected. English and Arabic dashboards support multilingual teams.",
    role: "Full-stack product development — Next.js application, FastAPI services, Neon database, Redis caching, multi-user workflows, and responsive dashboard UI.", capabilities: ["Multi-site & multi-client management", "Role-based multi-user workspace", "Project, task & workforce tracking", "Inventory, suppliers & purchase orders", "Budgeting, accounting & audit workflows", "Arabic & English language support"], technologies: ["Next.js", "FastAPI", "Neon PostgreSQL", "Redis", "TypeScript"],
    cover: image("/constrution-management-software-for-finearch constrution/Dashboard-english.png", "Finarch Construction Management dashboard"), gallery: [
      image("/constrution-management-software-for-finearch constrution/Dashboard-english.png", "English operations dashboard"), image("/constrution-management-software-for-finearch constrution/projects page.png", "Multi-project management workspace"), image("/constrution-management-software-for-finearch constrution/task-management.png", "Construction task management"), image("/constrution-management-software-for-finearch constrution/arabic dashboard for mutiple lanuage suppeort.png", "Arabic dashboard with multilingual support")
    ]
  },
  {
    slug: "dcreative-studio", title: "DCreative Studio", category: "Marketing website", eyebrow: "Brand experience",
    summary: "An editorial, visual-first website designed to make a creative studio’s work feel immediate and memorable.",
    overview: "A polished marketing presence that demonstrates how narrative, art direction, and responsive layout can turn a portfolio into a conversion-focused brand experience.",
    useCase: "Built for a creative studio that needs to turn its work into a clear sales tool: visitors can understand the studio’s point of view, scan selected work, and move naturally toward an enquiry.",
    workflow: "The page uses editorial pacing, large visual moments, and focused calls to action to guide a potential client from first impression to a project conversation without overwhelming them.",
    role: "Editable project role: full-stack design and development.", capabilities: ["Responsive marketing site", "Portfolio storytelling", "Visual hierarchy"], technologies: ["React", "Next.js", "CSS"],
    cover: image("/websites/dcreativestudio.png", "DCreative Studio website homepage"), gallery: [image("/websites/dcreativestudio.png", "DCreative Studio full website design")]
  },
  {
    slug: "the-manali-bungee", title: "The Manali Bungee", category: "Experience website", eyebrow: "Travel & adventure",
    summary: "A high-energy digital destination for an adventure experience, built to make discovery and action effortless.",
    overview: "This visual concept balances bold destination-led storytelling with clear calls to action and practical information for visitors planning an experience.",
    useCase: "Designed for adventure travellers deciding whether to book a jump. It brings the destination, safety information, pricing cues, and booking action into one energetic discovery flow.",
    workflow: "Strong destination imagery establishes the experience first, while the page progressively introduces practical details and clear booking points so visitors can make a confident decision.",
    role: "Editable project role: website experience and implementation.", capabilities: ["Experience-led UX", "Responsive pages", "Conversion paths"], technologies: ["React", "Next.js", "CSS"],
    cover: image("/websites/themanalibungee.png", "The Manali Bungee website homepage"), gallery: [image("/websites/themanalibungee.png", "The Manali Bungee full website design")]
  },
  {
    slug: "lrgp", title: "LRGP", category: "Business website", eyebrow: "Corporate presence",
    summary: "A considered business website that communicates credibility through clarity, structure, and restrained visual detail.",
    overview: "The work presents a flexible foundation for a service-focused organisation: confident messaging, scannable content, and a polished responsive interface.",
    useCase: "Created for a service business that needs to establish credibility quickly and make its offer easy to understand for new visitors, partners, and prospective clients.",
    workflow: "The layout leads with the core promise, groups services into easy-to-scan sections, and uses consistent calls to action to turn interest into a direct enquiry.",
    role: "Editable project role: web design and development.", capabilities: ["Information architecture", "Business presence", "Responsive interface"], technologies: ["React", "Next.js", "CSS"],
    cover: image("/websites/lrgp.png", "LRGP website homepage"), gallery: [image("/websites/lrgp.png", "LRGP full website design")]
  },
  {
    slug: "e-commerce-storefront", title: "E-commerce Storefront", category: "E-commerce website", eyebrow: "Shopping experience",
    summary: "A dedicated customer-facing shopping experience with a product-led homepage and detailed product discovery flow.",
    overview: "Separated from the ERP operations platform, this project focuses entirely on the customer journey: browsing a storefront, understanding products, and moving confidently toward purchase.",
    useCase: "Made for shoppers who need a quick, low-friction way to discover products, compare options, and complete a purchase across desktop and mobile devices.",
    workflow: "Product-led pages surface the information needed to choose confidently, then keep the path from product detail to cart and checkout focused with clear actions at every step.",
    role: "Editable project role: e-commerce interface and frontend development.", capabilities: ["Storefront UX", "Product discovery", "Responsive shopping", "Customer checkout journey"], technologies: ["React", "Next.js", "Django", "PostgreSQL"],
    cover: image("/erp/ecom-home-page.png", "E-commerce storefront homepage"), gallery: [
      image("/erp/ecom-home-page.png", "E-commerce storefront homepage"), image("/erp/ecom-product-detail-page.png", "E-commerce product detail page")
    ]
  },
  {
    slug: "udakpure", title: "Udakpure", category: "Brand website", eyebrow: "Digital commerce",
    summary: "A clean product-led website concept that gives a growing brand a refined, trustworthy online home.",
    overview: "An approachable experience shaped around product presentation, brand narrative, and simple navigation — ready to be extended into a larger commerce platform.",
    useCase: "Designed for an emerging consumer brand that needs a distinctive online home where visitors can understand the product, connect with the brand story, and start shopping.",
    workflow: "A calm visual system gives products room to stand out, while concise navigation and intentional content blocks lead visitors toward the most important collections and conversion actions.",
    role: "Editable project role: interface design and frontend development.", capabilities: ["Product presentation", "Brand systems", "Mobile-first layout"], technologies: ["React", "Next.js", "CSS"],
    cover: image("/websites/udakpure.png", "Udakpure website homepage"), gallery: [image("/websites/udakpure.png", "Udakpure full website design")]
  },
  {
    slug: "context-engine", title: "Context Engine", category: "SaaS product", eyebrow: "Project intelligence",
    summary: "A calm operational dashboard that helps teams see their projects, progress, and next actions at a glance.",
    overview: "A SaaS interface concept focused on reducing operational friction with concise project cards, progress visibility, and a clean workspace structure.",
    useCase: "Built for teams managing content and campaign projects who need one place to see project status, performance signals, audience fit, and the next action to take.",
    workflow: "The dashboard brings the most useful project signals to the top, then combines project cards, scoring, and guided actions so teams can start, review, and progress work without switching tools.",
    role: "Editable project role: product interface and full-stack implementation.", capabilities: ["SaaS dashboard", "Project workflows", "Information design"], technologies: ["React", "Next.js", "Python", "PostgreSQL"],
    cover: image("/conext-engine-saas-dashbaord.png", "Context Engine SaaS dashboard"), gallery: [image("/conext-engine-saas-dashbaord.png", "Context Engine projects dashboard")]
  },
  {
    slug: "commerce-erp", title: "Commerce ERP", category: "E-commerce platform", eyebrow: "Operations & checkout",
    summary: "An operations platform for managing the catalog, point of sale, internal workflows, and the day-to-day systems behind commerce.",
    overview: "A back-office product experience designed around the moments that keep commerce moving: managing products, tracking activity, moving work through the team, and operating point-of-sale flows.",
    useCase: "Designed for retail teams that need to manage products, orders, fulfilment, POS activity, and internal approvals from one dependable operational workspace.",
    workflow: "A role-friendly dashboard highlights orders, revenue, workflow status, and actions that need attention. Dedicated catalog, POS, and checkout views keep each stage of the commerce operation connected.",
    role: "Editable project role: full-stack product development.", capabilities: ["ERP dashboard", "Catalog operations", "POS workflow", "Internal workflow"], technologies: ["React", "Django", "Django REST Framework", "PostgreSQL"],
    cover: image("/erp/home.png", "Commerce ERP dashboard"), gallery: [
      image("/erp/home.png", "Commerce ERP dashboard overview"), image("/erp/catlog.png", "Commerce ERP catalog management"), image("/erp/workflow.png", "Commerce ERP workflow view"), image("/erp/pos.png", "Commerce point of sale"), image("/erp/custom-checkout.png", "Custom commerce checkout", "mobile"), image("/erp/cutom-checkout-with-chat-support.png", "Checkout with chat support", "mobile")
    ]
  },
  {
    slug: "usa-tax-gurus", title: "USA Tax Gurus", category: "Financial workflow SaaS", eyebrow: "Client operations",
    summary: "A secure tax-services workspace connecting client onboarding, payments, documents, and internal teams.",
    overview: "The product surface brings a complex service workflow into one understandable system, with a focus on application progress, engagement paperwork, payments, and internal collaboration.",
    useCase: "Built for tax-service teams handling many clients at once, where each case needs clear ownership, document tracking, payments, engagement letters, and a visible return-progress status.",
    workflow: "The workspace uses a workflow board to move client applications through defined stages. Filters, assignments, status cards, and linked payment or document steps make handoffs and follow-up easier to manage.",
    role: "Editable project role: full-stack SaaS development.", capabilities: ["Secure client portal", "Workflow automation", "Payment flows", "Document workspace"], technologies: ["React", "Django", "Django REST Framework", "PostgreSQL"],
    cover: image("/usataxgurus/Dashboard.png", "USA Tax Gurus workflow dashboard"), gallery: [
      image("/usataxgurus/homepage.png", "USA Tax Gurus homepage"), image("/usataxgurus/login.png", "USA Tax Gurus login screen"), image("/usataxgurus/Dashboard.png", "USA Tax Gurus workflow dashboard"), image("/usataxgurus/application-form.png", "USA Tax Gurus application form"), image("/usataxgurus/account-and-secuity.png", "USA Tax Gurus account and security page"), image("/usataxgurus/payments-and-engagementletter.png", "USA Tax Gurus payments and engagement letter"), image("/usataxgurus/payment-integration.png", "USA Tax Gurus payment integration"), image("/usataxgurus/internal-work-space-onlyoffice-integration.png", "USA Tax Gurus internal document workspace"), image("/usataxgurus/pricing.png", "USA Tax Gurus pricing page")
    ]
  },
  {
    slug: "perfomax", title: "PerfoMax", category: "Maritime analytics", eyebrow: "Fleet intelligence",
    summary: "A maritime operations suite for ship performance, vessel location, weather conditions, and route-aware decision-making.",
    overview: "An analytical dashboard concept that brings high-value operational signals together for teams monitoring ships and making performance decisions in changing conditions.",
    useCase: "Created for maritime operations teams that need to monitor vessel machinery, energy performance, route conditions, and exceptions without piecing together data from multiple systems.",
    workflow: "A dark, high-contrast control-room layout groups port and starboard engine signals, live equipment status, and trend data together so operators can spot changes quickly and investigate them in context.",
    role: "Editable project role: dashboard UX and full-stack development.", capabilities: ["Vessel tracking", "Weather intelligence", "Performance dashboards"], technologies: ["React", "Python", "Django", "AWS"],
    cover: image("/perfomax/Ship-engine-tracking-system.png", "PerfoMax ship engine tracking system"), gallery: [image("/perfomax/Ship-engine-tracking-system.png", "PerfoMax ship engine tracking"), image("/perfomax/Weather-and-vessel-tracking.png", "PerfoMax weather and vessel tracking"), image("/perfomax/Ship-tracking-data-dashboard.png", "PerfoMax ship tracking data dashboard")]
  }
];

export const projectBySlug = (slug: string) => projects.find((project) => project.slug === slug);

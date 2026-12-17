/**
 * Case-study ("Sneak Peek") content for each project.
 *
 * Everything shown on /work/[slug] and in the Sneak Peek overlay comes from
 * here — edit copy, screenshots, or highlights without touching components.
 *
 * `highlights` should only contain real, verifiable numbers. Leave the array
 * empty and the section is hidden.
 */

/** Lighthouse colour band for a metric, exactly as PageSpeed Insights shows it. */
export type MetricRating = "good" | "average" | "poor";

export type VitalsMetric = { value: string; rating: MetricRating };

/** One PageSpeed Insights run (mobile or desktop). Copy numbers from the real report. */
export type PageSpeedRun = {
  scores: {
    performance: number;
    accessibility: number;
    bestPractices: number;
    seo: number;
  };
  /** "Discover what your real users are experiencing" — Chrome UX Report field data. */
  field: {
    passed: boolean;
    lcp: VitalsMetric;
    inp: VitalsMetric;
    cls: VitalsMetric;
    fcp: VitalsMetric;
    ttfb: VitalsMetric;
  };
  /** Lighthouse lab metrics — only add them if they come from the same run. */
  lab?: {
    fcp: VitalsMetric;
    lcp: VitalsMetric;
    tbt: VitalsMetric;
    cls: VitalsMetric;
    si: VitalsMetric;
  };
  /** Unedited screenshots of this run — the proof. Shown in order. */
  screenshots: { label: string; src: string }[];
};

export type PerformanceReport = {
  /** Page that was tested. */
  url: string;
  /** Exactly as printed at the top of the report. */
  reportDate: string;
  /** Link that re-runs the test, or the shared report link. */
  reportLink: string;
  mobile: PageSpeedRun;
  desktop: PageSpeedRun;
  /** What was done to get there. */
  work: string[];
};

export type ShowcaseItem = {
  eyebrow: string;
  title: string;
  text: string;
  points: string[];
  /** Path shown in the browser frame. */
  path: string;
  /** One or more screens; two or more become tabs. */
  /** `phone: true` shows a tall mobile screenshot inside a phone frame. */
  shots: { label: string; src: string; alt: string; phone?: boolean }[];
  /** Optional phone screenshot overlaid on the desktop one. */
  mobile?: { src: string; alt: string };
};

export type Responsibility = {
  icon:
    | "layout"
    | "pricing"
    | "sync"
    | "compass"
    | "wrench"
    | "gauge"
    | "toggle"
    | "code"
    | "sparkles"
    | "zap"
    | "key"
    | "toolbox"
    | "footer"
    | "cart";
  title: string;
  text: string;
  tags?: string[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  role: string;
  timeline: string;
  platform: string;
  /** Shown in the Recent Projects section when true. */
  featured?: boolean;
  /** Portrait cover (3:4) — used on the hero. */
  cover: string;
  /** Landscape preview — used on Recent Projects cards. */
  preview: string;
  /** One or two lines for cards. */
  summary: string;
  overview: string;
  tags: string[];
  highlights: { value: string; label: string }[];
  challenge: string;
  insights: { title: string; text: string }[];
  features: { title: string; text: string }[];
  stack: { group: string; items: string[] }[];
  /** phone: a tall mobile screenshot, shown in a phone frame. */
  gallery: { src: string; alt: string; caption: string; phone?: boolean }[];
  learnings: string[];
  links: { live?: string | null; github?: string | null };
  /** Optional richer sections — rendered only when present. */
  /** Heading above `responsibilities`; defaults to "Ownership across the site". */
  workedOnTitle?: string;
  responsibilities?: Responsibility[];
  showcase?: ShowcaseItem[];
  performance?: PerformanceReport;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "veeble",
    title: "Veeble Softech Website",
    tagline: "A faster, clearer storefront for a multi-region hosting company.",
    category: "Web Hosting · Multi-region Website",
    year: "2025 — 2026",
    role: "Frontend Developer",
    timeline: "Feb 2025 — Present",
    platform: "Web (Global + India)",
    featured: true,
    cover: "/assets/work/veeble-thumb.webp",
    preview: "/assets/work/veeble-thumb3.webp",
    summary:
      "Marketing pages, pricing UIs, an AI domain generator and campaign landing pages for a multi-region hosting site — with Core Web Vitals passing on mobile and desktop.",
    overview:
      "Veeble sells hosting, VPS, dedicated servers, domains and SSL from two storefronts — Global and India. I build and maintain the marketing site and the pages that lead into ordering: interactive pricing, the ordering page, login and sign-up, deal browsing, seasonal campaigns like Black Friday, an AI domain name generator, the free Web Tools (SSL, WHOIS, DNS and latency) and the site footer. The work spans PHP templates, JavaScript and CSS in a large legacy codebase, so every change is kept small, scoped and cache-safe.",
    tags: [
      "Marketing site",
      "Pricing UI",
      "AI domain generator",
      "Campaigns",
      "Performance",
      "Accessibility",
    ],
    highlights: [
      { value: "99", label: "Desktop\nperformance" },
      { value: "91", label: "Mobile\nperformance" },
      { value: "100", label: "SEO\nscore" },
      { value: "Passed", label: "Core Web\nVitals" },
    ],
    challenge:
      "Hosting products are hard to compare, and Veeble sells them in two regions with different catalogues and currencies. Prices, plan data and campaign offers had to stay in sync across Global and India, pages had to stay fast on mobile networks, and every change had to ship into a large legacy frontend without breaking unrelated pages.",
    responsibilities: [
      {
        icon: "layout",
        title: "Multi-region marketing pages",
        text: "Built and maintained marketing pages for the Global and India sites, including seasonal campaign landing pages.",
        tags: ["Global", "India", "Campaigns"],
      },
      {
        icon: "pricing",
        title: "Interactive pricing UIs",
        text: "Billing-term toggles, plan comparison views and category filters for product deals.",
        tags: ["Billing toggle", "Plan compare", "Filters"],
      },
      {
        icon: "sync",
        title: "Pricing & plan data sync",
        text: "Updated and synchronised pricing cards and order-flow plan data across the Global and India catalogues for VPS and Windows VPS.",
        tags: ["VPS", "Windows VPS", "Order flow"],
      },
      {
        icon: "compass",
        title: "Deal browsing UX",
        text: "Category tabs, plan compare, and back navigation that returns users to the product category they came from.",
        tags: ["Category tabs", "Navigation"],
      },
      {
        icon: "sparkles",
        title: "AI domain name generator",
        text: "Describe an idea in a sentence and get brandable names with live availability and a one-click path to registration.",
        tags: ["AI", "Availability check", "Checkout"],
      },
      {
        icon: "cart",
        title: "Ordering page",
        text: "Plan duration with savings, server location, dedicated IP and add-ons, with an order summary that updates totals and GST as options change.",
        tags: ["Checkout", "Add-ons", "Order summary"],
      },
      {
        icon: "key",
        title: "Login & sign-up system",
        text: "Sign-up and log-in flows with Email OTP or password, a “last used” hint, Google sign-in, and the same flow in a site-wide modal.",
        tags: ["Email OTP", "Google sign-in", "Modal"],
      },
      {
        icon: "toolbox",
        title: "Veeble Web Tools",
        text: "Free SSL Checker, WHOIS Checker, DNS Lookup and Server Latency Tester, each with a clear loading state and a readable result panel.",
        tags: ["SSL", "WHOIS", "DNS", "Latency"],
      },
      {
        icon: "footer",
        title: "Site footer",
        text: "Contact strip, product sitemap, a quick-access Web Tools bar, server locations, company details and accepted payment methods.",
        tags: ["Sitemap", "Tools bar", "Trust signals"],
      },
      {
        icon: "wrench",
        title: "Production header fixes",
        text: "Fixed megamenu dropdown alignment and the Black Friday banner includes that were breaking layouts on staging and production.",
        tags: ["Megamenu", "Banners", "Bug fixes"],
      },
      {
        icon: "toggle",
        title: "Campaign configuration",
        text: "Sale status, product listing and coupons/discounts made configurable, so Black Friday can be switched on, off or updated without redeploying unrelated pages.",
        tags: ["Black Friday", "Coupons", "Feature flags"],
      },
      {
        icon: "zap",
        title: "Page speed & image optimisation",
        text: "Improved page speed and optimised images across the site — the Core Web Vitals assessment now passes on both mobile and desktop.",
        tags: ["Core Web Vitals", "Images", "Lighthouse"],
      },
      {
        icon: "code",
        title: "Legacy codebase, safe changes",
        text: "Worked across PHP templates, JavaScript behaviour and CSS in a large legacy frontend, keeping changes scoped and cache-safe for deployments.",
        tags: ["PHP", "JavaScript", "CSS"],
      },
    ],
    showcase: [
      {
        eyebrow: "AI · Domains",
        title: "AI domain name generator",
        text: "Most hosting journeys start with a name. Instead of guessing names one by one, visitors describe their business in a sentence and get short, brandable domains with availability already checked.",
        points: [
          "Three-step flow: describe, generate, register",
          "Suggestions across .in, .co.in, .net.in and more, each with a reason",
          "Availability badge and a direct “Register Domain” action on every card",
        ],
        path: "/in/AI-domain-name-generator-and-checker/",
        shots: [
          {
            label: "Describe",
            src: "/assets/work/veeble/ai-generator.webp",
            alt: "Veeble AI domain name generator with the describe, generate and register steps",
          },
          {
            label: "Results",
            src: "/assets/work/veeble/ai-results.webp",
            alt: "AI-generated domain suggestions for an organic coffee roastery, each marked available",
          },
        ],
      },
      {
        eyebrow: "Checkout",
        title: "Ordering page",
        text: "The step between choosing a plan and paying. Visitors configure the plan on the left while the order summary on the right updates the price, savings and tax as they go.",
        points: [
          "Plan duration selector showing the monthly price and the saving",
          "Server location, dedicated IP and add-ons as clear, selectable cards",
          "Live order summary with subtotal, GST and total; a sticky summary on mobile",
        ],
        path: "/in/cpanel-hosting/order/",
        shots: [
          {
            label: "Configure",
            src: "/assets/work/veeble/order.webp",
            alt: "cPanel hosting order page with plan duration, server location and order summary",
          },
          {
            label: "Add-ons",
            src: "/assets/work/veeble/order-addons.webp",
            alt: "Order page add-ons such as website protection, website builder and SSL certificate",
          },
          {
            label: "Mobile",
            src: "/assets/work/veeble/order-mobile.webp",
            alt: "Order page on mobile with a sticky order summary and Add to Cart button",
            phone: true,
          },
        ],
      },
      {
        eyebrow: "Pricing",
        title: "Billing-term pricing toggle",
        text: "Plan cards answer the main questions — price, specs and savings — without opening another page. The billing switch updates every card at once and shows the saving for each term.",
        points: [
          "Monthly, yearly and 2-year terms with the saving on each tab",
          "Plan data kept in sync across the Global and India catalogues",
          "Same component on desktop and a stacked layout on mobile",
        ],
        path: "/in/vps-hosting/",
        shots: [
          {
            label: "Desktop",
            src: "/assets/work/veeble/vps-pricing.webp",
            alt: "VPS hosting plan cards with a Monthly, Yearly and 2 Years billing toggle",
          },
          {
            label: "Mobile",
            src: "/assets/work/veeble/vps-mobile.webp",
            alt: "VPS pricing toggle and plan card on mobile",
            phone: true,
          },
        ],
      },
      {
        eyebrow: "Tools",
        title: "Veeble Web Tools",
        text: "Four free tools that help visitors check a domain or pick a data centre before they buy — each one follows the same pattern: enter a domain, see a loading state, read a clear result.",
        points: [
          "SSL Checker: certificate type, issuer and expiry at a glance",
          "WHOIS Checker and DNS Lookup: records grouped and explained in plain words",
          "Server Latency Tester: loading on the button, then location and average latency",
        ],
        path: "/in/tools/",
        shots: [
          {
            label: "All tools",
            src: "/assets/work/veeble/tools.webp",
            alt: "Veeble Web Tools page with SSL Checker, WHOIS Checker, Server Latency Tester and DNS Lookup",
          },
          {
            label: "SSL",
            src: "/assets/work/veeble/ssl-checker.webp",
            alt: "SSL Checker result for veeble.com showing the domain is protected",
          },
          {
            label: "WHOIS",
            src: "/assets/work/veeble/whois-checker.webp",
            alt: "WHOIS Checker result for veeble.com showing the host is operational",
          },
          {
            label: "DNS",
            src: "/assets/work/veeble/dns-lookup.webp",
            alt: "DNS Lookup result for veeble.com with record counts and A/AAAA records",
          },
          {
            label: "Latency",
            src: "/assets/work/veeble/latency-tester.webp",
            alt: "Latency test completed for Mumbai, India showing an average of 60.5 ms",
          },
        ],
      },
      {
        eyebrow: "Accounts",
        title: "Login & sign-up",
        text: "One flow for new and returning customers: switch between sign up and log in, choose Email OTP or a password, or continue with Google.",
        points: [
          "Email OTP or password, with a “Last used” hint on the method chosen before",
          "Google sign-in alongside email",
          "The same flow on a full page and in a modal on every page",
        ],
        path: "/in/welcome/#login",
        shots: [
          {
            label: "Log in",
            src: "/assets/work/veeble/login.webp",
            alt: "Veeble log in page with Email OTP and password options and Google sign-in",
          },
          {
            label: "Sign up",
            src: "/assets/work/veeble/signup.webp",
            alt: "Veeble create account screen with email OTP and Google sign-up",
          },
          {
            label: "Mobile",
            src: "/assets/work/veeble/login-mobile.webp",
            alt: "Veeble log in on mobile",
            phone: true,
          },
        ],
      },
      {
        eyebrow: "Campaigns",
        title: "Deals & campaign pages",
        text: "Deal pages group offers by product, and the campaign setup lets the team turn a sale on or off, change listed products and update coupons without touching unrelated pages.",
        points: [
          "Category tabs and plan compare for browsing deals",
          "Back navigation returns visitors to the category they came from",
          "Sale status, product listing and coupons driven by configuration",
        ],
        path: "/in/web-hosting-deals/",
        shots: [
          {
            label: "Deals",
            src: "/assets/work/veeble/deals.webp",
            alt: "Best web hosting discounts and deals page with coupon cards",
          },
        ],
      },
      {
        eyebrow: "Navigation",
        title: "Header & footer",
        text: "A large catalogue needs navigation that holds together on every page. I fixed production issues in the header megamenu and built the footer that ties the whole site together.",
        points: [
          "Megamenu dropdowns aligned; Black Friday banner includes fixed",
          "Footer with contact strip, product sitemap and a Web Tools quick bar",
          "Server locations, company details and payment methods as trust signals",
        ],
        path: "/in/",
        shots: [
          {
            label: "Megamenu",
            src: "/assets/work/veeble/megamenu.webp",
            alt: "Veeble header with the VPS megamenu open",
          },
          {
            label: "Footer",
            src: "/assets/work/veeble/footer.webp",
            alt: "Veeble footer with contact links, sitemap columns and the Web Tools bar",
          },
        ],
      },
    ],
    performance: {
      url: "https://www.veeble.com/in/",
      reportDate: "Dec 14, 2026, 1:18:41 PM",
      reportLink:
        "https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fwww.veeble.com%2Fin%2F",
      mobile: {
        scores: { performance: 91, accessibility: 95, bestPractices: 92, seo: 100 },
        field: {
          passed: true,
          lcp: { value: "2.4 s", rating: "good" },
          inp: { value: "196 ms", rating: "good" },
          cls: { value: "0", rating: "good" },
          fcp: { value: "2.1 s", rating: "average" },
          ttfb: { value: "1.6 s", rating: "average" },
        },
        screenshots: [
          { label: "Core Web Vitals", src: "/assets/work/veeble/pagespeed-mobile-vitals.webp" },
          { label: "Scores", src: "/assets/work/veeble/pagespeed-mobile.webp" },
        ],
      },
      desktop: {
        scores: { performance: 99, accessibility: 95, bestPractices: 96, seo: 100 },
        field: {
          passed: true,
          lcp: { value: "1.5 s", rating: "good" },
          inp: { value: "66 ms", rating: "good" },
          cls: { value: "0.01", rating: "good" },
          fcp: { value: "1.3 s", rating: "good" },
          ttfb: { value: "1 s", rating: "average" },
        },
        screenshots: [
          { label: "Core Web Vitals", src: "/assets/work/veeble/pagespeed-desktop-vitals.webp" },
          { label: "Scores", src: "/assets/work/veeble/pagespeed-desktop.webp" },
        ],
      },
      work: [
        "Image optimisation across the site",
        "Page-speed improvements on key landing and product pages",
        "Scoped, cache-safe frontend changes so fixes reach visitors straight after deploy",
      ],
    },
    insights: [
      {
        title: "Decisions happen on the plan cards",
        text: "Price, renewal and key specs need to be visible together — so plan cards were redesigned to answer the main questions without opening another page.",
      },
      {
        title: "Speed is part of the trust signal",
        text: "For a hosting company, a slow website undermines the product. Core Web Vitals were treated as a design requirement, not an afterthought.",
      },
      {
        title: "Support must be one click away",
        text: "First-time buyers want reassurance. Sales and technical support entry points were surfaced across product pages.",
      },
    ],
    features: [
      {
        title: "Domain search hero",
        text: "Search-first landing with instant pricing so visitors can start where most journeys begin.",
      },
      {
        title: "Product & plan pages",
        text: "Consistent layouts for hosting, VPS, cloud and SSL with scannable plan comparison.",
      },
      {
        title: "Secure login & auth",
        text: "Smooth, reliable sign-in workflows connected to the customer area.",
      },
      {
        title: "REST API integration",
        text: "Dynamic pricing and product data pulled from APIs instead of hard-coded content.",
      },
    ],
    stack: [
      { group: "Frontend", items: ["JavaScript", "HTML", "CSS", "Tailwind CSS"] },
      { group: "Templates", items: ["PHP"] },
      { group: "Integration", items: ["REST APIs"] },
      { group: "Quality", items: ["Lighthouse"] },
    ],
    gallery: [
      {
        src: "/assets/work/veeble/home-hero.webp",
        alt: "Veeble India homepage hero on desktop",
        caption: "Veeble India homepage",
      },
      {
        src: "/assets/work/veeble-thumb3.webp",
        alt: "Veeble domain search landing page on desktop and mobile",
        caption: "Domain search landing — desktop and mobile",
      },
      {
        src: "/assets/work/veeble-thumb2.webp",
        alt: "Veeble domain pages with pricing and support sections",
        caption: "Domain pricing, support and transfer flow",
      },
      {
        src: "/assets/work/veeble-thumb.webp",
        alt: "Veeble managed hosting homepage",
        caption: "Managed hosting homepage",
      },
      {
        src: "/assets/work/veeble/pricing-cpanel.webp",
        alt: "cPanel hosting pricing cards with Monthly, Yearly and 3 Years billing toggle",
        caption: "cPanel hosting — billing toggle and plan cards",
      },
      {
        src: "/assets/work/veeble/pricing-windows-vps.webp",
        alt: "Windows VPS pricing cards for Lite, Plus, Pro and Max plans",
        caption: "Windows VPS — four-tier pricing cards",
      },
      {
        src: "/assets/work/veeble/pricing-email.webp",
        alt: "Email hosting plan cards with Monthly and Annually toggle",
        caption: "Email hosting plans",
      },
      {
        src: "/assets/work/veeble/pricing-domains.webp",
        alt: "Domain name pricing table for .com, .net, .org, .in and .co.in",
        caption: "Domain pricing table",
      },
      {
        src: "/assets/work/veeble/order.webp",
        alt: "cPanel hosting ordering page with plan duration, location and order summary",
        caption: "Ordering page — configure your plan",
      },
      {
        src: "/assets/work/veeble/order-addons.webp",
        alt: "Ordering page add-ons section with order summary and GST",
        caption: "Ordering page — add-ons and live order summary",
      },
      {
        src: "/assets/work/veeble/login.webp",
        alt: "Veeble login page with Email OTP and password options",
        caption: "Login — Email OTP or password",
      },
      {
        src: "/assets/work/veeble/pricing-cpanel-mobile.webp",
        alt: "cPanel hosting pricing cards on mobile",
        caption: "Pricing cards — mobile",
        phone: true,
      },
      {
        src: "/assets/work/veeble/order-mobile.webp",
        alt: "Ordering page on mobile",
        caption: "Ordering page — mobile",
        phone: true,
      },
      {
        src: "/assets/work/veeble/login-mobile.webp",
        alt: "Login page on mobile",
        caption: "Login — mobile",
        phone: true,
      },
      {
        src: "/assets/work/veeble/home-mobile.webp",
        alt: "Veeble India homepage on mobile",
        caption: "Homepage — mobile",
        phone: true,
      },
    ],
    learnings: [
      "Performance budgets are easiest to keep when they're set before the first component is built.",
      "Accessibility fixes made early cost minutes; the same fixes late cost days.",
      "Consistent page templates let a small team ship many product pages without the design drifting.",
      "In a large legacy codebase, small scoped and cache-safe changes ship faster than big rewrites — and break nothing else.",
      "Putting campaign switches in configuration means a sale can go live or end without a risky deploy.",
    ],
    links: { live: "https://www.veeble.com/in/", github: null },
  },
  {
    slug: "extravelmoney",
    title: "ExTravelMoney",
    tagline: "Forex and money transfers — extra simple.",
    category: "Fintech · Forex Ordering System",
    year: "2025 — 2026",
    role: "Frontend Developer (Consultant)",
    timeline: "Aug 2025 — Jun 2026",
    platform: "Web (responsive)",
    cover: "/assets/work/extravelmoney-thumb.webp",
    preview: "/assets/work/extravelmoney-thumb2.webp",
    summary:
      "A secure forex ordering system processing 500+ transactions a month with 99.9% uptime — built on a white-label theme system.",
    overview:
      "ExTravelMoney helps people in India buy foreign currency, load forex cards and send money abroad at better rates through RBI-authorised partners. I built the frontend of its forex ordering system and the reusable component library behind the platform's interfaces.",
    tags: ["Fintech", "Ordering System", "White-label Theming", "SEO"],
    highlights: [
      { value: "500+", label: "Transactions\nper month" },
      { value: "99.9%", label: "Uptime" },
      { value: "+25%", label: "Organic\ntraffic" },
    ],
    challenge:
      "Ordering forex involves rates, destinations, purposes of remittance and compliance details — and customers need to trust the flow with their money. The ordering experience had to stay simple and dependable, and the same product had to be deployable for different businesses under their own branding.",
    insights: [
      {
        title: "Quote first, details later",
        text: "Customers want to see what they'll get before committing, so the flow leads with destination, purpose and amount, and asks for the rest after the quote.",
      },
      {
        title: "One product, many brands",
        text: "Instead of forking the UI per partner, a theme system drives colours and branding so the same ordering system can be white-labelled.",
      },
      {
        title: "Consistency builds trust",
        text: "In a money product, inconsistent UI reads as risk. A shared component library keeps every screen behaving the same way.",
      },
    ],
    features: [
      {
        title: "Forex ordering flow",
        text: "Currency, forex card and money-transfer orders from quote to checkout.",
      },
      {
        title: "White-label theme system",
        text: "Branding and colours configurable per business, so the platform can be deployed across different environments.",
      },
      {
        title: "Reusable component library",
        text: "Built on atomic design principles and documented in Storybook as part of the design system.",
      },
      {
        title: "SEO-friendly, responsive pages",
        text: "Responsive layouts and search-friendly markup that grew organic traffic by 25%.",
      },
    ],
    stack: [
      { group: "Frontend", items: ["JavaScript", "HTML", "CSS", "Tailwind CSS"] },
      { group: "Integration", items: ["REST APIs"] },
      { group: "Quality", items: ["Lighthouse"] },
    ],
    gallery: [
      {
        src: "/assets/work/extravelmoney-thumb2.webp",
        alt: "ExTravelMoney homepage with the send-money quote form",
        caption: "Homepage and send-money quote form",
      },
      {
        src: "/assets/work/extravelmoney-shot2.webp",
        alt: "ExTravelMoney how-it-works steps: compare rates, transfer funds, get credit",
        caption: "How it works — compare, transfer, get credit",
      },
      {
        src: "/assets/work/extravelmoney-shot3.webp",
        alt: "ExTravelMoney specialist support section",
        caption: "Talk to a money-transfer specialist",
      },
    ],
    learnings: [
      "Theming is an architecture decision — designing tokens up front made white-labelling a configuration change, not a rewrite.",
      "A component library pays for itself as soon as a second team or brand starts using it.",
      "In fintech, clarity is a feature: fewer surprises in the flow means fewer abandoned orders.",
    ],
    links: { live: "https://www.extravelmoney.com/", github: null },
  },
  {
    slug: "nestora",
    title: "Nestora",
    tagline: "Finding a home, from the palm of your hand.",
    category: "Real Estate · Mobile App",
    year: "2026",
    role: "Full Stack Developer",
    timeline: "Mar 2026 — Apr 2026",
    platform: "iOS & Android (Expo)",
    cover: "/assets/work/nestora-thumb.webp",
    preview: "/assets/work/nestora-thumb2.webp",
    summary:
      "A cross-platform real estate app with secure authentication, property listings and a responsive UI — shipped to production with Expo EAS.",
    overview:
      "Nestora is a cross-platform real estate app for browsing, saving and enquiring about properties. I built it end to end: the React Native interface, authentication with Clerk, and the Supabase backend that stores listings and user data.",
    tags: ["Mobile App", "Authentication", "Listings", "Dashboard"],
    highlights: [],
    challenge:
      "Property search on mobile is usually a cramped version of a desktop site. The goal was a native-feeling experience that works on both iOS and Android from a single codebase, with sign-in that's secure but painless.",
    insights: [
      {
        title: "Photos sell properties",
        text: "Listings lead with large imagery and keep price and location visible at a glance, so users can triage quickly.",
      },
      {
        title: "Saving is the real conversion",
        text: "Most users aren't ready to enquire on day one — favourites let them build a shortlist and come back.",
      },
      {
        title: "Auth shouldn't be a wall",
        text: "Visitors can browse freely; sign-in is only asked for when it adds value, like saving or contacting an agent.",
      },
    ],
    features: [
      {
        title: "Property discovery",
        text: "Featured listings, categories and search to explore homes quickly.",
      },
      {
        title: "Secure authentication",
        text: "Clerk-powered sign-up and sign-in with session handling.",
      },
      {
        title: "Favourites & shortlist",
        text: "Save properties and return to them later across devices.",
      },
      {
        title: "Production builds",
        text: "Shipped via Expo EAS for both iOS and Android.",
      },
    ],
    stack: [
      { group: "Mobile", items: ["React Native", "Expo", "Tailwind CSS"] },
      { group: "Backend", items: ["Supabase"] },
      { group: "Auth", items: ["Clerk"] },
    ],
    gallery: [
      {
        src: "/assets/work/nestora-thumb2.webp",
        alt: "Nestora dashboard and mobile listing screens",
        caption: "Listings dashboard and mobile property view",
      },
      {
        src: "/assets/work/nestora-thumb.webp",
        alt: "Nestora mobile app home, listings and sign-in screens",
        caption: "Home, saved properties and sign-in",
      },
    ],
    learnings: [
      "One codebase for iOS and Android only pays off if platform differences are designed for from the start.",
      "Managed auth (Clerk) and a hosted backend (Supabase) let me spend time on the product instead of plumbing.",
      "Building for production with EAS early surfaces config problems before launch week.",
    ],
    links: { live: null, github: "https://github.com/mohdalthaf" },
  },
  {
    slug: "voltreserve",
    title: "VoltReserve",
    tagline: "Smart EV charging. Seamless booking.",
    category: "EV Charging · Full Stack Platform",
    year: "2026",
    role: "Full Stack Developer",
    timeline: "Jul 2026 — Aug 2026",
    platform: "Installable PWA · Driver app + Admin panel",
    cover: "/assets/work/voltreserve-thumb.webp",
    preview: "/assets/work/voltreserve-thumb.webp",
    summary:
      "A full stack EV charging network: drivers sign in with OTP and book a charger slot in five steps, while operators run stations, chargers, bookings and reports from an admin panel with a built-in AI assistant, Volty. Both install as a PWA.",
    overview:
      "VoltReserve runs a smart EV charging network in Kochi. It has two sides on one API. Drivers sign in with a one-time code and book a slot on a specific charger in five steps. Operators manage the network from an admin panel: live dashboard, stations and chargers, users, bookings, reports with CSV and Excel export, admin accounts, push notifications, and Volty, an AI assistant that answers questions about the network from live data. The whole thing is an installable Progressive Web App, with an app-shell cache and push notifications that work even when the app is closed. I built all of it: the React frontend, the Node.js / Express REST API and the MongoDB data model behind stations, chargers, users and bookings.",
    workedOnTitle: "End to end, driver app to admin panel",
    tags: [
      "Booking system",
      "OTP auth",
      "Admin dashboard",
      "AI assistant",
      "PWA",
      "Reports & exports",
      "REST API",
    ],
    highlights: [
      { value: "5", label: "Step booking\nflow" },
      { value: "38", label: "REST API\nendpoints" },
      { value: "2", label: "Apps on\none API" },
      { value: "PWA", label: "Installable,\npush-enabled" },
    ],
    challenge:
      "Drivers often reach a charger only to find it taken. Different chargers also need different amounts of time: a 60 kW DC charger books in 2½-hour windows, an 80 kW AC one in 3-hour windows. The platform had to offer only slots that are really free on that charger, stop double bookings, and free a slot as soon as a booking is cancelled. Operators needed one place to run the network, see what is happening and get answers without writing queries.",
    responsibilities: [
      {
        icon: "key",
        title: "OTP sign-in & driver profiles",
        text: "Passwordless mobile sign-in with a one-time code (demo mode on the live site), then a one-time profile step for name, car model and a unique registration number. Returning drivers go straight to station selection, and can edit their profile from the account drawer.",
        tags: ["OTP", "Bearer auth", "Validation"],
      },
      {
        icon: "compass",
        title: "Five-step booking wizard",
        text: "Details → Station → Charger → Schedule → Confirm, with each step on its own route, a progress stepper and back navigation that keeps earlier choices.",
        tags: ["React Router", "Stepper", "Responsive"],
      },
      {
        icon: "sync",
        title: "Slot availability engine",
        text: "Slots are built back to back from each charger's slot length, booked times are skipped on the server, and booking is limited to the next three days. Drivers can only pick free time.",
        tags: ["Scheduling", "No double booking", "Express"],
      },
      {
        icon: "cart",
        title: "Booking lifecycle & My bookings",
        text: "Booking references (EVB…), a confirmation summary, Add to Google Calendar, and a My bookings page listing every session with its status. Drivers or admins can cancel an upcoming booking, which frees the slot straight away. Statuses run upcoming → active → completed / cancelled.",
        tags: ["Statuses", "Google Calendar", "Cancellation"],
      },
      {
        icon: "layout",
        title: "Admin dashboard",
        text: "Live KPI cards for stations, chargers, users and every booking status, plus bookings-by-station and charger-utilisation charts. Each card links to the matching filtered list.",
        tags: ["KPIs", "Recharts", "Drill-down"],
      },
      {
        icon: "wrench",
        title: "Stations & chargers management",
        text: "Add, edit and deactivate stations. Inside each station, manage chargers: code, AC/DC type, power rating, slot duration and status (Available, Busy, Maintenance, Not Working).",
        tags: ["CRUD", "Status control", "Modals"],
      },
      {
        icon: "gauge",
        title: "Reports & exports",
        text: "Date-range reports for completed, active, upcoming and cancelled bookings, frequent users and charger utilisation, with server-generated CSV and Excel downloads.",
        tags: ["Date range", "CSV", "Excel"],
      },
      {
        icon: "sparkles",
        title: "Volty — AI admin assistant",
        text: "Admins ask questions in plain language, like “Which station has the most bookings?”. Volty replies with a short answer, KPI tiles, a chart and a results table, all from live data, and keeps context for follow-up questions.",
        tags: ["AI", "Natural language", "Charts"],
      },
      {
        icon: "zap",
        title: "Progressive Web App & push",
        text: "Installable on phone and desktop from a web app manifest (standalone display, maskable icons, theme colour). A Workbox service worker precaches the app shell so it opens fast and loads offline, and sends Web Push alerts that open the right page when tapped. Drivers and admins each turn push on from their own settings.",
        tags: ["PWA", "Workbox", "Web Push", "Offline shell"],
      },
      {
        icon: "code",
        title: "REST API & data model",
        text: "A Node.js / Express API with 38 endpoints covering auth, stations, chargers, slots, bookings, admin reports, exports, the assistant and push. MongoDB models stations, chargers, users and bookings.",
        tags: ["Node.js", "Express", "MongoDB"],
      },
      {
        icon: "toolbox",
        title: "Users & admin accounts",
        text: "Searchable user list with a profile drawer and full booking history, plus admin account creation and session management in Settings.",
        tags: ["Search", "Profiles", "Roles"],
      },
    ],
    showcase: [
      {
        eyebrow: "Driver app · Booking",
        title: "Book a charger in five steps",
        text: "The booking flow asks for one thing at a time. Drivers pick a station, then a specific charger with its type, power and slot length, then a day and an open start time. The next step stays locked until the current one is valid.",
        points: [
          "Stations show their charger count and open status at a glance",
          "Charger cards show AC/DC, power and the booking window for that charger",
          "Calendar limited to the next three days; only free, back-to-back slots are listed",
        ],
        path: "/book/schedule",
        shots: [
          {
            label: "Station",
            src: "/assets/work/voltreserve/station.webp",
            alt: "VoltReserve station selection step listing four Kochi charging stations",
          },
          {
            label: "Charger",
            src: "/assets/work/voltreserve/charger.webp",
            alt: "Charger selection step showing a DC 60 kW and an AC 80 kW charger with their booking windows",
          },
          {
            label: "Schedule",
            src: "/assets/work/voltreserve/schedule.webp",
            alt: "Date and time step with a three-day calendar and a list of open charging slots",
          },
          {
            label: "Mobile · Station",
            src: "/assets/work/voltreserve/station-mobile.webp",
            alt: "Station selection step on mobile",
            phone: true,
          },
          {
            label: "Mobile · Charger",
            src: "/assets/work/voltreserve/charger-mobile.webp",
            alt: "Charger selection step on mobile",
            phone: true,
          },
          {
            label: "Mobile · Schedule",
            src: "/assets/work/voltreserve/schedule-mobile.webp",
            alt: "Booking schedule step on mobile with calendar and slot list",
            phone: true,
          },
        ],
      },
      {
        eyebrow: "Driver app · Auth",
        title: "Passwordless OTP sign-in",
        text: "Drivers sign in with just their mobile number and a six-digit code. First-time users then add their name, car model and registration number once, and every booking after that starts already filled in.",
        points: [
          "Mobile number → one-time code → profile, with change-number and resend options",
          "Registration numbers are unique, so one vehicle can't be registered twice",
          "Demo mode on the live site so anyone can try it",
        ],
        path: "/login",
        shots: [
          {
            label: "OTP",
            src: "/assets/work/voltreserve/login-otp.webp",
            alt: "VoltReserve OTP verification screen with the six-digit code entered",
          },
          {
            label: "Profile",
            src: "/assets/work/voltreserve/details.webp",
            alt: "Driver details step with mobile number, name, car model and registration number",
          },
          {
            label: "Mobile",
            src: "/assets/work/voltreserve/login-mobile.webp",
            alt: "OTP sign-in screen on mobile",
            phone: true,
          },
        ],
      },
      {
        eyebrow: "Driver app · Confirmation",
        title: "Confirmation, calendar and cancellation",
        text: "After booking, drivers get a reference number and a full summary of station, charger, vehicle, date and time. They can add the session to Google Calendar, or cancel it, which frees the slot for someone else straight away.",
        points: [
          "Unique booking reference for every reservation",
          "One-click Add to Google Calendar",
          "Self-service cancellation with a clear cancelled state",
        ],
        path: "/book/success",
        shots: [
          {
            label: "Confirmed",
            src: "/assets/work/voltreserve/success.webp",
            alt: "Booking confirmed screen with booking reference and summary",
          },
          {
            label: "Cancelled",
            src: "/assets/work/voltreserve/cancelled.webp",
            alt: "Booking cancelled screen showing the slot is no longer reserved",
          },
          {
            label: "Mobile",
            src: "/assets/work/voltreserve/success-mobile.webp",
            alt: "Booking confirmation on mobile with Add to Google Calendar and Cancel booking",
            phone: true,
          },
        ],
      },
      {
        eyebrow: "Driver app · Account",
        title: "Profile drawer & My bookings",
        text: "Tapping the avatar opens an account drawer where drivers edit their details, open My bookings, turn on push notifications or log out. My bookings lists every charging session with its status, and upcoming ones can be cancelled to free the slot for others.",
        points: [
          "Editable name, car model and registration, mobile kept read-only",
          "Session cards with reference, station, charger, date, time and duration",
          "Status badges (Upcoming, Cancelled, Completed) and a one-tap Cancel",
        ],
        path: "/book/my-bookings",
        shots: [
          {
            label: "My bookings",
            src: "/assets/work/voltreserve/my-bookings.webp",
            alt: "My bookings page with an upcoming and a cancelled charging session",
          },
          {
            label: "Profile",
            src: "/assets/work/voltreserve/profile.webp",
            alt: "Driver account drawer with profile fields, My bookings, push notifications and log out",
          },
          {
            label: "Mobile · Profile",
            src: "/assets/work/voltreserve/profile-mobile.webp",
            alt: "Driver account drawer on mobile",
            phone: true,
          },
          {
            label: "Mobile · Bookings",
            src: "/assets/work/voltreserve/my-bookings-mobile.webp",
            alt: "My bookings on mobile",
            phone: true,
          },
        ],
      },
      {
        eyebrow: "Platform · PWA",
        title: "Installable PWA with push notifications",
        text: "VoltReserve is a Progressive Web App. Drivers can add it to their home screen and it opens full-screen like a native app. The service worker caches the app shell so repeat visits load instantly, and push notifications bring booking updates even when the app is closed.",
        points: [
          "Web app manifest: standalone display, 192/512 px and maskable icons, brand theme colour",
          "Workbox service worker with a precached app shell and an offline-ready navigation fallback",
          "Web Push for drivers and admins; tapping a notification opens the relevant page",
        ],
        path: "/login",
        shots: [
          {
            label: "Driver push",
            src: "/assets/work/voltreserve/profile-mobile.webp",
            alt: "Push notifications toggle in the driver account drawer",
            phone: true,
          },
          {
            label: "Mobile app",
            src: "/assets/work/voltreserve/login-mobile.webp",
            alt: "VoltReserve sign-in screen on mobile",
            phone: true,
          },
          {
            label: "Admin push",
            src: "/assets/work/voltreserve/admin-settings.webp",
            alt: "Admin settings with push notifications for new and cancelled bookings",
          },
        ],
      },
      {
        eyebrow: "Admin · Overview",
        title: "Live operations dashboard",
        text: "The admin home shows the whole network at a glance: stations, chargers, users and bookings by status, plus charts for bookings by station and charger utilisation. Every tile links to the matching list.",
        points: [
          "Eight KPI tiles, each linking to a filtered view",
          "Bookings-by-station bar chart and charger-utilisation radial chart",
          "Collapsible sidebar and a stacked layout on mobile",
        ],
        path: "/admin",
        shots: [
          {
            label: "Dashboard",
            src: "/assets/work/voltreserve/admin-dashboard.webp",
            alt: "Admin dashboard with KPI tiles and a bookings-by-station chart",
          },
          {
            label: "Charts",
            src: "/assets/work/voltreserve/admin-charts.webp",
            alt: "Bookings by station and charger utilisation charts",
          },
          {
            label: "Mobile",
            src: "/assets/work/voltreserve/admin-dashboard-mobile.webp",
            alt: "Admin dashboard KPI tiles on mobile",
            phone: true,
          },
          {
            label: "Mobile menu",
            src: "/assets/work/voltreserve/admin-nav-mobile.webp",
            alt: "Admin sidebar menu open on mobile",
            phone: true,
          },
        ],
      },
      {
        eyebrow: "Admin · Network",
        title: "Stations & chargers",
        text: "Operators can change the network without touching the database. Expand a station to manage its chargers, change a charger's status inline, or add a new one with its type, power rating and slot length. The driver app picks up those changes immediately.",
        points: [
          "Add, edit and deactivate stations",
          "Charger status: Available, Busy, Maintenance or Not Working",
          "Slot duration per charger drives the slot sizes drivers see",
        ],
        path: "/admin/network",
        shots: [
          {
            label: "Stations",
            src: "/assets/work/voltreserve/admin-network.webp",
            alt: "Stations and chargers page with a station expanded to show its chargers",
          },
          {
            label: "Add charger",
            src: "/assets/work/voltreserve/admin-add-charger.webp",
            alt: "Add charger dialog with code, type, status, power rating and slot duration",
          },
          {
            label: "Add station",
            src: "/assets/work/voltreserve/admin-add-station.webp",
            alt: "Add station dialog with station name and status",
          },
          {
            label: "Edit station",
            src: "/assets/work/voltreserve/admin-edit-station.webp",
            alt: "Edit station dialog",
          },
          {
            label: "Mobile",
            src: "/assets/work/voltreserve/admin-network-mobile.webp",
            alt: "Stations and chargers management on mobile",
            phone: true,
          },
        ],
      },
      {
        eyebrow: "Admin · People",
        title: "Users, bookings & admin accounts",
        text: "Admins can search every driver by name, mobile, car or registration, then open a profile with full booking history. Bookings are grouped by status, and any upcoming or active session can be cancelled to free its slot. Settings is where new admin accounts are created and push alerts are switched on.",
        points: [
          "Searchable users table with a profile and booking-history dialog",
          "Upcoming / active / completed / cancelled lists with cancel-to-free-slot",
          "Create admin accounts, manage the session and enable push in Settings",
        ],
        path: "/admin/users",
        shots: [
          {
            label: "Users",
            src: "/assets/work/voltreserve/admin-users.webp",
            alt: "Users table with search (personal details blurred)",
          },
          {
            label: "User profile",
            src: "/assets/work/voltreserve/admin-user-profile.webp",
            alt: "User profile dialog with vehicle details and booking history",
          },
          {
            label: "Bookings",
            src: "/assets/work/voltreserve/admin-bookings.webp",
            alt: "Bookings page with status cards and the completed bookings list (personal details blurred)",
          },
          {
            label: "Settings",
            src: "/assets/work/voltreserve/admin-settings.webp",
            alt: "Admin settings with create admin account form, notifications and session",
          },
        ],
      },
      {
        eyebrow: "Admin · Reports",
        title: "Reports & exports",
        text: "Pick a date range to see bookings, completions and cancellations for that period. Below are the full report tables and charts, and the same data can be downloaded as CSV or Excel for offline analysis.",
        points: [
          "From / to date pickers with an Apply range action",
          "In-range totals, booking table, active and completed sessions, frequent users",
          "Server-generated CSV and Excel downloads; station and charger utilisation charts",
        ],
        path: "/admin/reports",
        shots: [
          {
            label: "Reports",
            src: "/assets/work/voltreserve/admin-reports.webp",
            alt: "Reports page with date range, totals and bookings in range (personal details blurred)",
          },
          {
            label: "Date range",
            src: "/assets/work/voltreserve/admin-reports-range.webp",
            alt: "Date range picker open on the reports page",
          },
          {
            label: "Charts & export",
            src: "/assets/work/voltreserve/admin-reports-charts.webp",
            alt: "CSV and Excel download buttons with bookings-by-station and charger utilisation charts",
          },
        ],
      },
      {
        eyebrow: "Admin · AI",
        title: "Volty, the AI assistant",
        text: "Volty is a chat assistant built into the admin panel. Admins ask questions the way they'd ask a teammate. Each answer comes back as a sentence plus KPI tiles, a comparison chart and a detailed table, built from live booking, station, charger and user data.",
        points: [
          "Suggested starter questions, or ask anything in plain language",
          "Answers rendered as summary, metrics, chart and table",
          "Keeps context for follow-up questions; edit or copy any message",
        ],
        path: "/admin/assistant",
        shots: [
          {
            label: "Answer",
            src: "/assets/work/voltreserve/volty.webp",
            alt: "Volty answering which station has the most bookings with metrics and a chart",
          },
          {
            label: "Mobile",
            src: "/assets/work/voltreserve/volty-mobile.webp",
            alt: "Volty assistant answer on mobile",
            phone: true,
          },
        ],
      },
    ],
    insights: [
      {
        title: "Availability is the product",
        text: "Drivers only care whether a charger is free when they arrive, so the schedule step only ever shows slots that are really open on that charger.",
      },
      {
        title: "One decision per step",
        text: "Splitting booking into station, charger and time keeps each screen simple on a phone, and each step checks its input before moving on.",
      },
      {
        title: "Operators ask questions, not queries",
        text: "Dashboards cover the usual questions; Volty covers the rest, so an admin can ask in plain words instead of digging through reports.",
      },
    ],
    features: [
      {
        title: "OTP sign-in",
        text: "Passwordless mobile login with a one-time profile step.",
      },
      {
        title: "Slot booking",
        text: "Five-step wizard with per-charger slot lengths and server-side availability.",
      },
      {
        title: "Admin panel",
        text: "Dashboard, stations & chargers, users, bookings, reports and admin accounts.",
      },
      {
        title: "Volty AI assistant",
        text: "Plain-language questions answered with metrics, charts and tables.",
      },
      {
        title: "Exports & notifications",
        text: "CSV/Excel reports and Web Push alerts for new and cancelled bookings.",
      },
      {
        title: "Installable PWA",
        text: "Add to home screen, app-shell caching and push notifications.",
      },
    ],
    stack: [
      { group: "Frontend", items: ["React", "Vite", "React Router", "Tailwind CSS", "Radix UI", "Recharts", "Axios"] },
      { group: "Backend", items: ["Node.js", "Express.js", "REST APIs"] },
      { group: "PWA", items: ["Web App Manifest", "Service Worker", "Workbox", "Web Push"] },
      { group: "Database", items: ["MongoDB"] },
      { group: "Hosting", items: ["Vercel", "Render"] },
    ],
    gallery: [
      {
        src: "/assets/work/voltreserve-thumb.webp",
        alt: "VoltReserve booking screens on desktop and mobile",
        caption: "Station discovery and booking — desktop and mobile",
      },
      {
        src: "/assets/work/voltreserve/admin-dashboard.webp",
        alt: "VoltReserve admin dashboard",
        caption: "Admin dashboard — live KPIs and charts",
      },
      {
        src: "/assets/work/voltreserve/my-bookings.webp",
        alt: "VoltReserve My bookings page",
        caption: "My bookings — every session with its status",
      },
      {
        src: "/assets/work/voltreserve/admin-reports-charts.webp",
        alt: "VoltReserve reports with export buttons and charts",
        caption: "Reports — CSV/Excel export and utilisation charts",
      },
      {
        src: "/assets/work/voltreserve/volty.webp",
        alt: "Volty AI assistant answering a question with charts",
        caption: "Volty — the AI assistant inside the admin panel",
      },
    ],
    learnings: [
      "Getting the slot model right up front (charger, start, duration) made it easy to prevent double bookings and to free slots on cancellation.",
      "A clean REST API made it easy to build two very different clients, the driver app and the admin panel, on the same data.",
      "Showing AI answers as metrics, a chart and a table makes them easier to trust than plain text alone.",
    ],
    links: {
      live: "https://voltreserve-alpha.vercel.app/login",
      github: "https://github.com/orgs/VoltReserve/repositories",
    },
  },
  {
    slug: "volty",
    title: "Volty",
    tagline: "Ask your charging network anything.",
    category: "AI Assistant · Admin Analytics",
    year: "2025",
    role: "Full Stack Developer",
    timeline: "2025",
    platform: "Web (responsive) · inside the VoltReserve admin panel",
    workedOnTitle: "From question to chart",
    cover: "/assets/work/volty-thumb.webp",
    preview: "/assets/work/volty-thumb.webp",
    summary:
      "An AI chat assistant for EV charging operators. Ask about bookings, stations, chargers or users in plain language and get back a short answer, KPI tiles, a chart and a table, all from live data.",
    overview:
      "Volty is the AI assistant built into the VoltReserve admin panel. Instead of opening reports or writing queries, operators chat with it like a teammate: “Which station has the most bookings?”, “How many chargers are under maintenance?”, “What about cancelled ones?”. Volty turns each question into a query on the live MongoDB data behind VoltReserve and answers in a sentence, with the numbers laid out as metric tiles, a chart and a detailed table. I built the chat interface, the answer renderer and the Node.js / Express assistant endpoint that connects questions to bookings, stations, chargers and users.",
    tags: ["AI assistant", "Natural language", "Live data", "Charts", "Chat UI"],
    highlights: [],
    challenge:
      "Dashboards answer the questions someone thought of in advance. Operators kept having new ones: which station is busiest, how many sessions were cancelled, whether any charger is down. Each of those meant digging through tables or asking a developer. The assistant had to understand everyday wording, answer from the real current data and present results in a form that can be checked at a glance, not as a wall of text.",
    responsibilities: [
      {
        icon: "sparkles",
        title: "Conversational chat interface",
        text: "A chat screen with user and assistant bubbles, a sticky composer, and suggested starter questions for bookings, stations, maintenance and users.",
        tags: ["Chat UI", "Suggestions", "Responsive"],
      },
      {
        icon: "code",
        title: "Questions to live data",
        text: "An assistant endpoint in the Express API that maps a plain-language question to the right collection (bookings, stations, chargers or users) and returns the matching rows from MongoDB.",
        tags: ["Node.js", "Express", "MongoDB"],
      },
      {
        icon: "gauge",
        title: "Rich answer rendering",
        text: "Each answer is shown as a one-line summary, KPI tiles (entries, total, top item), a comparison or distribution chart, and a detailed results table.",
        tags: ["KPI tiles", "Recharts", "Tables"],
      },
      {
        icon: "sync",
        title: "Follow-up questions",
        text: "The last result set is sent with the next question, so follow-ups like “what about cancelled ones?” refine the previous answer instead of starting over.",
        tags: ["Context", "Follow-ups"],
      },
      {
        icon: "compass",
        title: "Friendly small talk",
        text: "Greetings and casual messages get a natural, time-aware reply, and questions with no matching data say so clearly instead of guessing.",
        tags: ["Greetings", "Empty states"],
      },
      {
        icon: "wrench",
        title: "Message actions",
        text: "Edit a sent question to re-ask it, or copy any message or answer.",
        tags: ["Edit", "Copy"],
      },
    ],
    showcase: [
      {
        eyebrow: "Chat",
        title: "Chat with Volty like a teammate",
        text: "Volty opens with suggested questions covering the most common operator needs, and also handles greetings and casual messages, so it feels like asking a colleague rather than running a report.",
        points: [
          "Four suggested starter questions to get going in one tap",
          "Time-aware greeting that introduces Volty and what it can do",
          "Clear empty state when a message has no data to show",
        ],
        path: "/admin/assistant",
        shots: [
          {
            label: "Welcome",
            src: "/assets/work/volty/welcome.webp",
            alt: "Volty welcome screen with four suggested questions",
          },
          {
            label: "Greeting",
            src: "/assets/work/volty/greeting.webp",
            alt: "Volty replying to a hi with a time-aware greeting",
          },
          {
            label: "Mobile",
            src: "/assets/work/volty/welcome-mobile.webp",
            alt: "Volty welcome screen on mobile with suggested questions",
            phone: true,
          },
          {
            label: "Mobile · Greeting",
            src: "/assets/work/volty/greeting-mobile.webp",
            alt: "Volty greeting on mobile",
            phone: true,
          },
        ],
      },
      {
        eyebrow: "Answers",
        title: "Answers as metrics, charts and tables",
        text: "Ask “Which station has the most bookings?” and Volty replies with the answer in one sentence, then shows the supporting numbers as tiles, a colour-coded comparison chart and the full results table, so the answer can be checked at a glance.",
        points: [
          "Plain-language summary first, details below",
          "Entries, total and top item as KPI tiles",
          "Comparison chart plus a detailed results table with row count",
        ],
        path: "/admin/assistant",
        shots: [
          {
            label: "Answer",
            src: "/assets/work/volty/station-answer.webp",
            alt: "Volty answering which station has the most bookings with KPI tiles and a bar chart",
          },
          {
            label: "Chart & table",
            src: "/assets/work/volty/station-answer-table.webp",
            alt: "Volty comparison bar chart and detailed results table",
          },
          {
            label: "Count",
            src: "/assets/work/volty/users-count.webp",
            alt: "Volty answering how many users are registered with a single metric",
          },
          {
            label: "Mobile",
            src: "/assets/work/volty/station-answer-mobile.webp",
            alt: "Volty answer with stacked KPI tiles on mobile",
            phone: true,
          },
        ],
      },
      {
        eyebrow: "Context",
        title: "Follow-up questions keep context",
        text: "Volty remembers what it just showed. After “How many bookings do we have?”, asking “What about cancelled ones?” narrows the same data to cancelled bookings, just as it would in a conversation with a colleague.",
        points: [
          "Previous result set passed along with the next question",
          "Follow-ups refine the last answer instead of starting over",
          "Edit and copy actions on every message",
        ],
        path: "/admin/assistant",
        shots: [
          {
            label: "Follow-up",
            src: "/assets/work/volty/follow-up.webp",
            alt: "Volty conversation: total bookings, then a follow-up about cancelled bookings",
          },
          {
            label: "Mobile",
            src: "/assets/work/volty/follow-up-mobile.webp",
            alt: "Follow-up conversation with Volty on mobile",
            phone: true,
          },
        ],
      },
      {
        eyebrow: "Admin panel",
        title: "Built into the admin panel",
        text: "Volty sits in the VoltReserve admin sidebar next to the dashboard, stations, users, bookings and reports, so it works on the same live data operators already manage.",
        points: [
          "One click from the dashboard and every admin page",
          "Shares the VoltReserve API and MongoDB data",
          "Works on desktop and mobile",
        ],
        path: "/admin",
        shots: [
          {
            label: "Admin panel",
            src: "/assets/work/volty/admin-dashboard.webp",
            alt: "VoltReserve admin dashboard with Volty in the sidebar",
          },
        ],
      },
    ],
    insights: [
      {
        title: "Answer first, evidence second",
        text: "A one-line answer gives operators what they asked for; the tiles, chart and table underneath let them check it.",
      },
      {
        title: "Conversations build on each other",
        text: "Real questions come in chains, so passing the previous result along makes follow-ups feel natural.",
      },
      {
        title: "Suggestions teach the scope",
        text: "Starter questions show new users what Volty can answer without a manual.",
      },
    ],
    features: [
      {
        title: "Natural-language questions",
        text: "Ask about bookings, stations, chargers and users in everyday words.",
      },
      {
        title: "Live data answers",
        text: "Every answer comes from the current VoltReserve database.",
      },
      {
        title: "Charts, tiles & tables",
        text: "Summary, KPI tiles, comparison/distribution charts and detailed tables.",
      },
      {
        title: "Follow-up context",
        text: "Refine the previous answer with a follow-up question.",
      },
    ],
    stack: [
      { group: "Frontend", items: ["React", "Tailwind CSS", "Recharts"] },
      { group: "Backend", items: ["Node.js", "Express.js", "REST APIs"] },
      { group: "Database", items: ["MongoDB"] },
    ],
    gallery: [
      {
        src: "/assets/work/volty-thumb.webp",
        alt: "Volty admin assistant",
        caption: "Volty — AI assistant for EV charging operations",
      },
      {
        src: "/assets/work/volty/station-answer.webp",
        alt: "Volty answer with KPI tiles and chart",
        caption: "An answer with metrics and a comparison chart",
      },
      {
        src: "/assets/work/volty/follow-up.webp",
        alt: "Volty follow-up conversation",
        caption: "Follow-up questions build on the last answer",
      },
    ],
    learnings: [
      "Showing AI answers as metrics, a chart and a table makes them much easier to trust than plain text.",
      "Keeping the previous result as context is a simple way to make a data assistant feel conversational.",
      "Clear empty states matter: saying “no data for this” beats a confident wrong answer.",
    ],
    links: {
      live: "https://voltreserve-alpha.vercel.app/admin-login",
      github: "https://github.com/mohdalthaf",
    },
  },
  {
    slug: "velvet-pour",
    title: "Velvet Pour",
    tagline: "A cocktail brand you can scroll through.",
    category: "Brand Landing Page · Motion",
    year: "2025",
    role: "Frontend Developer",
    timeline: "Dec 2024 — Jan 2025",
    platform: "Web (mobile-first)",
    cover: "/assets/work/velvet-thumb.webp",
    preview: "/assets/work/velvet-thumb1.webp",
    summary:
      "An interactive cocktail brand landing page with GSAP scroll animations, parallax effects and video scrolling.",
    overview:
      "Velvet Pour is a landing page for a premium cocktail brand. The brief was atmosphere: the page should feel like walking into the bar. I built it mobile-first in React with GSAP-driven scroll storytelling.",
    tags: ["Landing Page", "Scroll Animation", "Parallax"],
    highlights: [],
    challenge:
      "Heavy motion and video can easily make a page slow and janky — especially on phones. The animations had to feel rich while staying smooth on mobile devices.",
    insights: [
      {
        title: "Motion should guide, not distract",
        text: "Each scroll animation reveals the next part of the story — drinks, menu, then the bar itself.",
      },
      {
        title: "Mobile first, not mobile later",
        text: "Animations were designed for small screens first, then enhanced for desktop.",
      },
      {
        title: "Reusable sections",
        text: "Components were built to be recombined so new drinks or campaigns are quick to add.",
      },
    ],
    features: [
      {
        title: "GSAP scroll storytelling",
        text: "Scroll-triggered sequences that reveal drinks and copy in rhythm.",
      },
      {
        title: "Parallax layers",
        text: "Depth from layered imagery that moves at different speeds.",
      },
      {
        title: "Video scrubbing",
        text: "Video playback tied to scroll position for a cinematic feel.",
      },
      {
        title: "Cocktail menu",
        text: "Browsable signature drinks with details and pricing.",
      },
    ],
    stack: [
      { group: "Frontend", items: ["React", "Vite", "JavaScript (ES6+)"] },
      { group: "Styling & Motion", items: ["Tailwind CSS", "GSAP"] },
    ],
    gallery: [
      {
        src: "/assets/work/velvet-thumb1.webp",
        alt: "Velvet Pour landing page across tablet and phone",
        caption: "Signature drinks and menu across devices",
      },
      {
        src: "/assets/work/velvet-thumb.webp",
        alt: "Velvet Pour mojito hero section",
        caption: "Hero section",
      },
    ],
    learnings: [
      "Animating transforms and opacity only is the difference between smooth and janky on mobile.",
      "Scroll-driven video needs carefully encoded files — keyframe spacing matters as much as file size.",
    ],
    links: { live: null, github: "https://github.com/mohdalthaf" },
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}

export function getNextCaseStudy(slug: string) {
  const index = caseStudies.findIndex((study) => study.slug === slug);
  return caseStudies[(index + 1) % caseStudies.length];
}

export const featuredCaseStudies = caseStudies.filter((study) => study.featured);

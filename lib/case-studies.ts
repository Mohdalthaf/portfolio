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
    platform: "Web (responsive)",
    cover: "/assets/work/voltreserve-thumb.webp",
    preview: "/assets/work/voltreserve-thumb.webp",
    summary:
      "A full stack platform for finding and reserving EV charging stations — discovery, booking and live availability.",
    overview:
      "VoltReserve helps EV drivers find nearby charging stations, check availability and reserve a slot before they arrive. I built the React frontend, the Node.js / Express API and the MongoDB data model behind stations and bookings.",
    tags: ["Web App", "Booking", "Maps & Discovery", "REST API"],
    highlights: [],
    challenge:
      "Drivers often arrive at a charger only to find it occupied or offline. The platform needed to show real availability and make reserving a slot as quick as finding one.",
    insights: [
      {
        title: "Availability first",
        text: "Station status is the deciding factor, so it is shown up front on every station card.",
      },
      {
        title: "Booking in a few taps",
        text: "The reservation flow keeps steps to a minimum: pick a station, pick a time, confirm.",
      },
      {
        title: "Drivers and operators need different views",
        text: "Driver-facing booking and the operator dashboard (Volty) share one API but are designed for different jobs.",
      },
    ],
    features: [
      {
        title: "Station discovery",
        text: "Find nearby chargers with status, connector and pricing details.",
      },
      {
        title: "Slot reservation",
        text: "Book a charging window and manage upcoming reservations.",
      },
      {
        title: "Real-time updates",
        text: "Availability reflected as bookings change.",
      },
      {
        title: "OTP authentication",
        text: "Passwordless OTP sign-in for drivers, with secure sessions and booking history.",
      },
    ],
    stack: [
      { group: "Frontend", items: ["React", "Tailwind CSS"] },
      { group: "Backend", items: ["Node.js", "Express.js", "REST APIs"] },
      { group: "Database", items: ["MongoDB"] },
    ],
    gallery: [
      {
        src: "/assets/work/voltreserve-thumb.webp",
        alt: "VoltReserve booking screens on desktop and mobile",
        caption: "Station discovery and booking — desktop and mobile",
      },
    ],
    learnings: [
      "Modelling time slots carefully up front avoids double bookings later.",
      "A clean REST API made it straightforward to build a second client — the Volty admin dashboard — on the same data.",
    ],
    links: {
      live: "https://voltreserve-alpha.vercel.app/login",
      github: "https://github.com/orgs/VoltReserve/repositories",
    },
  },
  {
    slug: "volty",
    title: "Volty",
    tagline: "The control room for EV charging operations.",
    category: "Admin Dashboard · Analytics",
    year: "2025",
    role: "Full Stack Developer",
    timeline: "2025",
    platform: "Web (desktop-first)",
    cover: "/assets/work/volty-thumb.webp",
    preview: "/assets/work/volty-thumb.webp",
    summary:
      "An AI-powered admin dashboard for operations and insights — analytics, admin workflows and a responsive control panel.",
    overview:
      "Volty is the operator side of VoltReserve: an admin dashboard for managing stations, bookings and users, with analytics views that turn day-to-day activity into insight.",
    tags: ["Dashboard", "Analytics", "Admin Workflows"],
    highlights: [],
    challenge:
      "Operators were juggling stations, bookings and users across separate views. They needed one place to see what's happening and act on it quickly.",
    insights: [
      {
        title: "Overview before detail",
        text: "The landing view summarises activity at a glance, with drill-downs only when an operator needs them.",
      },
      {
        title: "Charts must answer a question",
        text: "Every chart maps to an operational decision — utilisation, revenue or demand over time.",
      },
      {
        title: "Fewer clicks for frequent tasks",
        text: "Common admin actions are reachable directly from the tables where problems are spotted.",
      },
    ],
    features: [
      {
        title: "Analytics dashboard",
        text: "Usage, bookings and station performance visualised in one view.",
      },
      {
        title: "Station management",
        text: "Add, update and monitor charging stations and their status.",
      },
      {
        title: "Booking & user admin",
        text: "Review reservations and manage user accounts.",
      },
      {
        title: "AI-assisted insights",
        text: "Intelligent admin workflows that highlight what needs attention.",
      },
    ],
    stack: [
      { group: "Frontend", items: ["React", "Tailwind CSS"] },
      { group: "Backend", items: ["Node.js", "REST APIs"] },
      { group: "Database", items: ["MongoDB"] },
    ],
    gallery: [
      {
        src: "/assets/work/volty-thumb.webp",
        alt: "Volty admin dashboard with charts and tables",
        caption: "Operations dashboard",
      },
    ],
    learnings: [
      "Dashboards are products too — start from the operator's questions, not from the available data.",
      "Sharing an API with the driver app kept both sides consistent.",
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

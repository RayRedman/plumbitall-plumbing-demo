// ==========================================
// SITE CONFIGURATION
// Plumb-it-all LLC — Tallahassee, FL
// ==========================================

const CONFIG = {
  // ================================
  // BRAND IDENTITY
  // ================================
  brand: {
    name: "Plumb-it-all LLC",
    companySlug: "plumbitall-plumbing",
    tagline: "Your Local Family Plumbing Experts",
    phone: "(850) 300-0059",
    phoneRaw: "8503000059",
    email: "info@plumbitallllc.com",
    domain: "plumbitallllc.com",
    trade: "Plumbing",
    tradeType: "Plumbing",
    city: "Tallahassee",
    state: "FL",
    address: "1618 Sharkey St, Tallahassee, FL 32304",
    fullAddress: "1618 Sharkey St, Tallahassee, FL 32304",
    hours: "Open 24 Hours",
    license: "Licensed & Insured",
    logo: "assets/clients/active/logo.svg",
    logoIcon: "wrench",
    favicon: "/favicon.svg",
    yearEstablished: "2021",
    googleBusinessUrl: "",
  },

  // ================================
  // THEME & COLORS
  // ================================
  theme: {
    primaryColor: "#0F2B46",
    primaryDark: "#091D30",
    primaryLight: "#1A3D5C",
    accentColor: "#B87333",
    accentDark: "#9A5F2A",
    accentLight: "#D4945A",
    gold: "#B87333",
    green: "#28A745",
    gradientPrimary: "#0F2B46",
    gradientAccent: "#B87333",
    glassBg: "rgba(255, 255, 255, 1)",
    shadowSoft: "0 4px 20px rgba(0, 0, 0, 0.08)",
    shadowMedium: "0 8px 30px rgba(0, 0, 0, 0.12)",
    shadowStrong: "0 15px 50px rgba(0, 0, 0, 0.15)",
  },

  // ================================
  // NAVIGATION
  // ================================
  nav: [
    { label: "Home", href: "index.html" },
    { label: "Our Work", href: "our-work.html" },
    { label: "Services", type: "servicesDropdown" },
    { label: "Service Areas", type: "serviceAreasDropdown" },
    { label: "About", href: "about.html" },
    { label: "Contact", href: "contact.html" },
  ],

  // ================================
  // TOP BAR
  // ================================
  topBar: {
    emergencyText: "24/7 Emergency Plumbing Available",
    showAddress: true,
    showHours: true,
    phoneLabel: "Call Now - Free Estimate",
  },

  // ==========================================
  // PROMO BANNER
  // ==========================================
  promoBanner: {
    enabled: false,
    text: "",
    linkText: "",
    linkHref: "#quote",
  },

  // ==========================================
  // TRUST LOGOS
  // ==========================================
  trustLogos: {
    enabled: true,
    title: "Trusted & Certified",
    logos: [
      { name: "Google", rating: "5.0" },
      { name: "BBB", rating: null },
      { name: "HomeAdvisor", rating: null },
      { name: "Angi", rating: null },
    ],
  },

  // ==========================================
  // SEO
  // ==========================================
  seo: {
    home: {
      title: "Plumb-it-all LLC | Tallahassee Plumber | Bathroom Renovations & 24/7 Service",
      description: "Family-owned Tallahassee plumber specializing in custom bathroom renovations, new construction plumbing, and 24-hour emergency service. 5-star rated. Call (850) 300-0059.",
    },
    about: {
      title: "About Plumb-it-all LLC | Family-Owned Tallahassee Plumber",
      description: "Learn about Plumb-it-all LLC — a local family-owned plumbing company serving Tallahassee and Leon County with expert bathroom renovations, new construction plumbing, and emergency service.",
    },
    services: {
      title: "Plumbing Services | Plumb-it-all LLC | Tallahassee, FL",
      description: "Full-service plumbing in Tallahassee — bathroom remodeling, new construction, water heaters, fixture installation, pipe repair, and 24/7 emergency plumbing. Call (850) 300-0059.",
    },
    contact: {
      title: "Contact Plumb-it-all LLC | Tallahassee Plumber | (850) 300-0059",
      description: "Contact Plumb-it-all LLC for plumbing services in Tallahassee, FL. Available 24/7 for emergencies. Call (850) 300-0059 or request a free estimate online.",
    },
    serviceArea: {
      title: "Plumbing Services in {{area}} | Plumb-it-all LLC",
      description: "Professional plumbing services in {{area}} from Plumb-it-all LLC. Bathroom renovations, new construction, and 24/7 emergency plumbing. Call (850) 300-0059.",
    },
    ourWork: {
      title: "Our Work | Plumb-it-all LLC | Tallahassee Plumbing Projects",
      description: "Browse our portfolio of completed plumbing projects — custom bathroom renovations, shower installations, new construction plumbing, and more in Tallahassee, FL.",
    },
  },

  // ==========================================
  // IMAGES
  // ==========================================
  images: {
    basePath: "/assets/clients/active/",
    hero: "/assets/clients/active/2022-12-27 (1).webp",
    about: "/assets/clients/active/2023-02-08.webp",
    whyUs: "/assets/clients/active/2023-02-08 (4).webp",
    contact: "/assets/clients/active/2023-02-08 (2).webp",
    og: "/assets/clients/active/2022-12-27 (1).webp",
    favicon: "/favicon.svg",

    services: {
      "bathroom-remodeling": "/assets/clients/active/2022-12-27 (1).webp",
      "new-construction-plumbing": "/assets/clients/active/2023-02-08.webp",
      "shower-installation": "/assets/clients/active/2023-02-08 (2).webp",
      "water-heater-service": "/assets/clients/active/2022-12-27 (3).webp",
      "fixture-installation": "/assets/clients/active/2023-02-08 (1).webp",
      "toilet-installation-repair": "/assets/clients/active/2023-05-19.webp",
      "pipe-repair-repiping": "/assets/clients/active/2022-12-27.webp",
      "emergency-plumbing": "/assets/clients/active/unnamed.webp",
    },

    gallery: {
      enabled: true,
      title: "Recent Work",
      subtitle: "Real plumbing projects completed for Tallahassee homeowners",
      items: [
        { src: "/assets/clients/active/2022-12-27 (1).webp", alt: "Custom white bathroom with freestanding tub and black fixtures" },
        { src: "/assets/clients/active/2022-12-27 (2).webp", alt: "Freestanding bathtub installation" },
        { src: "/assets/clients/active/2023-02-08 (2).webp", alt: "Custom tile shower with mosaic accent and brushed gold fixtures" },
        { src: "/assets/clients/active/2023-02-08 (4).webp", alt: "Marble shower with chrome valve trim and built-in niches" },
        { src: "/assets/clients/active/2023-02-08 (1).webp", alt: "Brushed nickel kitchen faucet on marble countertop" },
        { src: "/assets/clients/active/2022-12-27 (3).webp", alt: "Tankless water heater exterior installation" },
        { src: "/assets/clients/active/2023-02-08.webp", alt: "New construction plumbing rough-in with PVC piping" },
        { src: "/assets/clients/active/2023-05-19.webp", alt: "Modern toilet installation with bidet attachment" },
        { src: "/assets/clients/active/2023-02-24.webp", alt: "Shower pan leveling and prep work" },
        { src: "/assets/clients/active/2023-12-06.webp", alt: "Bathroom waterproofing membrane installation" },
        { src: "/assets/clients/active/IMG_20210726_200824.webp", alt: "New construction foundation plumbing" },
        { src: "/assets/clients/active/2022-12-27.webp", alt: "Underground pipe installation and sewer line work" },
      ],
    },
    fallback: "/assets/clients/active/2022-12-27 (1).webp",
  },

  // ==========================================
  // HERO
  // ==========================================
  hero: {
    label: "Tallahassee's Trusted Family Plumber",
    badge: "Licensed & Insured",
    headline: "Custom Bathroom Renovations &",
    headlineAccent: "24/7 Plumbing You Can Count On",
    subhead: "Family-owned plumbing experts serving Tallahassee and Leon County. From stunning bathroom remodels to emergency repairs — we plumb it all.",
    features: [
      "Free Estimates",
      "Bathroom Renovation Experts",
      "24/7 Emergency Service"
    ],
    trustStrip: {
      enabled: true,
      items: [
        "Licensed & Insured",
        "5.0 ★ Google Rating",
        "19 Google Reviews",
        "Family Owned & Operated",
        "Serving Leon County",
      ],
    },
    guaranteeBadge: {
      enabled: true,
      text: "100% Satisfaction Guaranteed",
      subtext: "",
    },
    ctaPrimary: {
      text: "Get a Free Estimate",
      href: "#quote",
    },
  },

  // ==========================================
  // LEAD CAPTURE FORM
  // ==========================================
  form: {
    title: "Get a Free Plumbing Estimate",
    subtitle: "Tell us about your project and we'll get back to you fast.",
    formTitle: "Get Your Free Estimate",
    formSubtitle: "No spam, no hassle — just honest pricing",
    responseBadge: "Fast Response Time",
    phoneCtaLabel: "Prefer to talk? Call us now:",
    submitText: "Get My Free Estimate",
    privacyText: "Your information is secure and never shared.",
    messagePlaceholder: "What do you need? (bathroom remodel, new construction, water heater, emergency, etc.)",
    consentText: "I agree to receive text messages and calls about my inquiry.",
    ghlWebhook: "",
    successMessage: "Thanks — we got it. We'll be in touch shortly.",
    fields: [
      { name: "name", label: "Full Name", type: "text", placeholder: "Your Name", required: true },
      { name: "phone", label: "Phone Number", type: "tel", placeholder: "(850) 300-0059", required: true },
      { name: "email", label: "Email", type: "email", placeholder: "you@email.com", required: false },
    ],
    showServiceDropdown: true,
    features: [
      "Free Estimates",
      "Same-Day Service Available",
      "Family Owned & Operated",
      "Licensed & Insured",
    ],
  },

  // ==========================================
  // TRUST BADGES
  // ==========================================
  trustBadges: [
    { icon: "star", text: "5.0 Star Rated" },
    { icon: "shield", text: "Licensed & Insured" },
    { icon: "clock", text: "Open 24 Hours" },
    { icon: "home", text: "Family Owned" },
  ],

  // ==========================================
  // SERVICES
  // ==========================================
  services: {
    title: "Our Plumbing Services",
    subtitle: "From custom bathroom renovations to emergency repairs — we plumb it all.",
    viewAllText: "View All Services",
    viewAllLink: "services.html",
    learnMoreText: "Learn More",
    items: [
      {
        id: "bathroom-remodeling",
        title: "Bathroom Remodeling",
        shortDesc: "Custom-designed bathroom renovations — freestanding tubs, walk-in showers, and premium fixtures.",
        fullDesc: "Transform your bathroom with custom-designed renovations. From freestanding tubs to walk-in showers with premium tile and fixtures — we bring your vision to life with expert craftsmanship and attention to detail.",
        icon: "droplet",
        image: "/assets/clients/active/2022-12-27 (1).webp",
        features: [
          "Custom Shower & Tub Installations",
          "Vanity & Countertop Plumbing",
          "Tile-Ready Shower Pan Work",
          "Complete Bathroom Overhauls",
        ],
      },
      {
        id: "new-construction-plumbing",
        title: "New Construction Plumbing",
        shortDesc: "Complete plumbing for new builds — rough-in, underground, and trim-out, all to code.",
        fullDesc: "Complete plumbing solutions for new builds. We handle rough-in, underground piping, fixture connections, and everything in between — built to code from the ground up.",
        icon: "home",
        image: "/assets/clients/active/2023-02-08.webp",
        features: [
          "Rough-In Plumbing",
          "Underground Pipe Installation",
          "Fixture Hookups & Trim-Out",
          "Code-Compliant Installations",
        ],
      },
      {
        id: "shower-installation",
        title: "Shower Installation",
        shortDesc: "Custom showers with premium tile, glass enclosures, and high-end fixtures.",
        fullDesc: "Custom shower installations featuring premium tile work, glass enclosures, and high-end fixtures. We handle everything from the shower pan to the final trim.",
        icon: "droplet",
        image: "/assets/clients/active/2023-02-08 (2).webp",
        features: [
          "Walk-In Shower Builds",
          "Glass Enclosure Installation",
          "Tile & Mosaic Accent Work",
          "Shower Valve & Trim Installation",
        ],
      },
      {
        id: "water-heater-service",
        title: "Water Heater Service",
        shortDesc: "Tank and tankless water heater installation, repair, and replacement.",
        fullDesc: "Professional water heater installation, repair, and replacement. We service both traditional tank and tankless water heaters for maximum efficiency and reliability.",
        icon: "fire",
        image: "/assets/clients/active/2022-12-27 (3).webp",
        features: [
          "Tankless Water Heater Installation",
          "Traditional Tank Replacement",
          "Water Heater Repairs",
          "Energy-Efficient Upgrades",
        ],
      },
      {
        id: "fixture-installation",
        title: "Fixture Installation",
        shortDesc: "Kitchen and bathroom faucets, sinks, and fixture upgrades installed right.",
        fullDesc: "Expert installation of kitchen and bathroom fixtures including faucets, sinks, and garbage disposals. Upgrade your home with quality craftsmanship.",
        icon: "wrench",
        image: "/assets/clients/active/2023-02-08 (1).webp",
        features: [
          "Kitchen Faucet Installation",
          "Bathroom Faucet & Sink Install",
          "Garbage Disposal Installation",
          "Outdoor Faucet & Hose Bibs",
        ],
      },
      {
        id: "toilet-installation-repair",
        title: "Toilet Installation & Repair",
        shortDesc: "Modern toilet installs, repairs, and bidet attachments — fast and reliable.",
        fullDesc: "From modern toilet installations to internal mechanism repairs — we handle all toilet services. Upgrade to a water-efficient model or fix your existing unit fast.",
        icon: "settings",
        image: "/assets/clients/active/2023-05-19.webp",
        features: [
          "New Toilet Installation",
          "Toilet Repair & Rebuild",
          "Bidet Attachment Installation",
          "Running & Leaking Toilet Fixes",
        ],
      },
      {
        id: "pipe-repair-repiping",
        title: "Pipe Repair & Repiping",
        shortDesc: "Leak repair, repiping, and sewer line service for lasting performance.",
        fullDesc: "Professional pipe repair, replacement, and whole-home repiping services. We fix leaks, replace corroded pipes, and upgrade your plumbing system for lasting performance.",
        icon: "tool",
        image: "/assets/clients/active/2022-12-27.webp",
        features: [
          "Leak Detection & Repair",
          "Copper & PEX Repiping",
          "Sewer Line Repair",
          "Underground Pipe Work",
        ],
      },
      {
        id: "emergency-plumbing",
        title: "Emergency Plumbing",
        shortDesc: "24/7 emergency plumbing — burst pipes, leaks, sewer backups, and more.",
        fullDesc: "Plumbing emergencies don't wait — and neither do we. Available 24/7 for burst pipes, major leaks, sewer backups, and any urgent plumbing situation.",
        icon: "zap",
        image: "/assets/clients/active/unnamed.webp",
        features: [
          "Available 24 Hours a Day",
          "Burst Pipe Response",
          "Sewer Backup Service",
          "Emergency Leak Repair",
        ],
      },
    ],
  },

  // ==========================================
  // PROCESS / HOW IT WORKS
  // ==========================================
  process: {
    label: "How It Works",
    title: "Simple & Easy Process",
    steps: [
      {
        number: "1",
        title: "Call Plumb-it-all",
        desc: "Tell us about your plumbing project or problem. We'll ask a few questions and schedule a time that works for you — often the same day.",
      },
      {
        number: "2",
        title: "Free On-Site Estimate",
        desc: "Our plumber arrives on time, assesses the work, and gives you a clear upfront price — no hidden fees, no surprises.",
      },
      {
        number: "3",
        title: "Expert Installation",
        desc: "We complete the work with quality materials and expert craftsmanship. We clean up and make sure you're 100% satisfied.",
      },
    ],
  },

  // ==========================================
  // WHY CHOOSE US
  // ==========================================
  whyUs: {
    title: "Why Tallahassee Chooses Plumb-it-all",
    subtitle: "Family values, expert craftsmanship, and a commitment to doing things right.",
    image: null,
    items: [
      {
        icon: "star",
        title: "5.0-Star Rated",
        description: "19 Google reviews and a perfect 5-star rating. Our customers trust us for expert bathroom renovations, quality work, and honest pricing.",
      },
      {
        icon: "home",
        title: "Family Owned & Operated",
        description: "We're a local family business that treats every customer like a neighbor. Your home gets the same care and attention we'd give our own.",
      },
      {
        icon: "wrench",
        title: "Bathroom Renovation Experts",
        description: "Custom-designed bathrooms are our specialty — freestanding tubs, walk-in showers with premium tile, and high-end fixtures installed with care.",
      },
      {
        icon: "clock",
        title: "24/7 Emergency Service",
        description: "Plumbing emergencies don't follow a schedule. We're available around the clock to handle urgent situations fast.",
      },
    ],
  },

  // ==========================================
  // OUR WORK / GALLERY
  // ==========================================
  ourWork: {
    label: "Our Work",
    title: "Recent Projects",
    subtitle: "See the quality and care we bring to every plumbing job.",
  },

  // ==========================================
  // STATISTICS
  // ==========================================
  stats: [
    { value: "19", label: "5-Star Reviews" },
    { value: "5.0", label: "Google Rating" },
    { value: "24/7", label: "Emergency Service" },
    { value: "100%", label: "Satisfaction Rate" },
  ],

  // ==========================================
  // REVIEWS
  // ==========================================
  reviews: {
    title: "What Our Customers Say",
    subtitle: "Real reviews from real Tallahassee homeowners",
    google: {
      enabled: true,
      rating: 5.0,
      reviewCount: 19,
      url: "",
    },
    items: [
      {
        text: "Incredible work on our bathroom renovation. They took our vision and made it even better. The freestanding tub and custom tile shower turned out absolutely stunning. Highly recommend!",
        author: "Google Reviewer",
        location: "Tallahassee, FL",
        rating: 5,
        avatar: null,
      },
      {
        text: "Called them for an emergency late at night and they came right out. Fixed the issue quickly and professionally. True 24/7 service — not just a claim on a website.",
        author: "Google Reviewer",
        location: "Tallahassee, FL",
        rating: 5,
        avatar: null,
      },
      {
        text: "Used Plumb-it-all for our new construction project. Their rough-in work was clean, organized, and passed inspection with zero issues. Will use them for every build.",
        author: "Google Reviewer",
        location: "Leon County, FL",
        rating: 5,
        avatar: null,
      },
    ],
  },

  // ==========================================
  // CTA SECTION
  // ==========================================
  cta: {
    title: "Ready to Start Your Project?",
    subtitle: "Whether it's a dream bathroom renovation, new construction plumbing, or an emergency repair — we're here to help. Call today for a free estimate.",
    buttonText: "Get a Free Estimate",
    buttonLink: "contact.html",
    showPhone: true,
  },

  // ==========================================
  // FAQ
  // ==========================================
  faq: {
    title: "Frequently Asked Questions",
    subtitle: "Answers to common plumbing questions from Tallahassee homeowners.",
    items: [
      {
        question: "Do you offer free estimates?",
        answer: "Yes! We provide free on-site estimates for all plumbing projects, including bathroom renovations, new construction, and repairs.",
      },
      {
        question: "Are you available for emergencies?",
        answer: "Absolutely. We offer true 24/7 emergency plumbing service. Call (850) 300-0059 anytime — day or night — and we'll respond quickly.",
      },
      {
        question: "How long does a bathroom renovation take?",
        answer: "Most bathroom renovations take 2-4 weeks depending on the scope. We'll provide a detailed timeline during your free estimate so you know exactly what to expect.",
      },
      {
        question: "Do you handle new construction plumbing?",
        answer: "Yes — new construction is one of our specialties. We handle everything from underground piping and rough-in to final fixture installation and trim-out.",
      },
      {
        question: "What areas do you serve?",
        answer: "We serve Tallahassee and the surrounding Leon County area, including Midway, Quincy, Crawfordville, Havana, Monticello, Woodville, and more.",
      },
      {
        question: "Are you licensed and insured?",
        answer: "Yes, Plumb-it-all LLC is fully licensed and insured. We carry full liability coverage for your peace of mind on every project.",
      },
    ],
  },

  // ==========================================
  // FOOTER
  // ==========================================
  footer: {
    description: "Plumb-it-all LLC is a family-owned plumbing company serving Tallahassee and Leon County. We specialize in custom bathroom renovations, new construction plumbing, and 24/7 emergency service.",
    copyrightYear: new Date().getFullYear(),
    quickLinksTitle: "Quick Links",
    quickLinks: [
      { label: "Home", href: "index.html" },
      { label: "Our Work", href: "our-work.html" },
      { label: "About", href: "about.html" },
      { label: "Contact", href: "contact.html" },
    ],
    contactTitle: "Contact Us",
    socialTitle: "Follow Us",
    socialLinks: [
      { platform: "facebook", url: "", icon: "facebook" },
      { platform: "instagram", url: "", icon: "instagram" },
      { platform: "google", url: "", icon: "google" },
    ],
  },

  // ==========================================
  // ABOUT PAGE
  // ==========================================
  about: {
    title: "About Plumb-it-all LLC",
    subtitle: "Family-owned plumbing experts serving Tallahassee",
    story: {
      title: "Our Story",
      image: null,
      paragraphs: [
        "Plumb-it-all LLC was founded with a simple mission: provide Tallahassee families with honest, high-quality plumbing services at fair prices. As a local family-owned business, we understand that your home is your most important investment.",
        "We specialize in custom-designed bathroom renovations that transform ordinary spaces into something extraordinary. From freestanding tubs with premium fixtures to walk-in showers with designer tile — we bring your vision to life with expert craftsmanship.",
        "Beyond renovations, we offer complete new construction plumbing, fixture installation, water heater service, and 24-hour emergency repairs. Whatever the plumbing need, we plumb it all — and we do it right the first time.",
      ],
    },
    values: {
      title: "Why We're Different",
      subtitle: "What sets Plumb-it-all apart",
      items: [
        {
          icon: "home",
          title: "Family Owned & Operated",
          description: "We treat every customer like family and every home like our own. That's not a tagline — it's how we work.",
        },
        {
          icon: "star",
          title: "Quality Craftsmanship",
          description: "We use premium materials and take pride in delivering work that looks great and lasts for years.",
        },
        {
          icon: "shield",
          title: "Licensed & Insured",
          description: "Fully licensed plumbing contractor with comprehensive insurance for your complete peace of mind.",
        },
      ],
    },
    team: {
      title: "Meet Our Team",
      subtitle: "The professionals behind Plumb-it-all LLC",
      showTeam: false,
      members: [],
    },
  },

  // ==========================================
  // CONTACT PAGE
  // ==========================================
  contact: {
    title: "Contact Us",
    subtitle: "Get in touch for a free estimate or emergency service.",
    showMap: true,
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3439.5!2d-84.29!3d30.44!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDI2JzI0LjAiTiA4NMKwMTcnMjQuMCJX!5e0!3m2!1sen!2sus!4v1",
    infoTitle: "Get In Touch",
    infoSubtitle: "Have a plumbing project? We'd love to help.",
    hoursTitle: "Business Hours",
    hours: [
      { days: "Monday - Sunday", time: "Open 24 Hours" },
    ],
    emergencyNote: "Emergency? Call (850) 300-0059 now",
    formTitle: "Request an Estimate",
    formSubtitle: "We'll get back to you as soon as possible",
    formFields: [
      { name: "name", type: "text", placeholder: "Your Name", required: true, halfWidth: true },
      { name: "phone", type: "tel", placeholder: "Phone Number", required: true, halfWidth: true },
      { name: "email", type: "email", placeholder: "Email Address", required: false, halfWidth: false },
      { name: "address", type: "text", placeholder: "Service Address", required: false, halfWidth: false },
      { name: "message", type: "textarea", placeholder: "Tell us about your plumbing project", required: false, halfWidth: false, rows: 4 },
    ],
    formSubmitText: "Request Estimate",
  },

  // ==========================================
  // SERVICE AREA PAGE
  // ==========================================
  serviceArea: {
    title: "Areas We Serve",
    subtitle: "Proudly serving Tallahassee, Leon County, and the surrounding communities",
    description: "Plumb-it-all LLC provides professional plumbing services throughout the Tallahassee metro area. From custom bathroom renovations to 24/7 emergency repairs, our family-owned team is just a phone call away.",
    showMap: true,
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110462.7!2d-84.35!3d30.44!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88ecf4e6c7e681c7%3A0x7d0a67e43b3a5a03!2sTallahassee%2C%20FL!5e0!3m2!1sen!2sus",
    primaryAreas: {
      title: "Primary Service Areas",
      subtitle: "Fast response typically available",
      areas: [
        "Tallahassee",
        "Midway",
        "Quincy",
        "Crawfordville",
      ],
    },
    secondaryAreas: {
      title: "Extended Service Areas",
      subtitle: "Service available throughout the region",
      areas: [
        "Havana",
        "Monticello",
        "Woodville",
        "Centerville",
      ],
    },
    ctaTitle: "Not Sure If We Service Your Area?",
    ctaSubtitle: "Give us a call and we'll let you know!",
  },

  // ==========================================
  // INDIVIDUAL SERVICE AREA PAGES
  // ==========================================
  serviceAreas: [
    {
      id: "tallahassee",
      name: "Tallahassee",
      slug: "tallahassee",
      headline: "Plumber in Tallahassee, FL",
      description: "Plumb-it-all LLC is proud to be Tallahassee's go-to plumbing company. From custom bathroom renovations to emergency repairs, we serve our hometown with expert craftsmanship and 24/7 availability.",
      features: ["Free estimates", "Bathroom renovation experts", "Licensed & insured", "Open 24 hours"],
      neighborhoods: ["Killearn Estates", "Betton Hills", "Southwood", "Midtown", "Bradfordville", "Buck Lake"],
      mapEmbedUrl: "https://www.google.com/maps?q=Tallahassee,+FL&output=embed",
    },
    {
      id: "midway",
      name: "Midway",
      slug: "midway",
      headline: "Plumber in Midway, FL",
      description: "Serving Midway with the same family-focused plumbing services that Tallahassee trusts. Bathroom renovations, new construction plumbing, and 24/7 emergency service.",
      features: ["Free estimates", "Same-day service", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: ["Midway", "Gadsden County"],
      mapEmbedUrl: "https://www.google.com/maps?q=Midway,+FL&output=embed",
    },
    {
      id: "quincy",
      name: "Quincy",
      slug: "quincy",
      headline: "Plumber in Quincy, FL",
      description: "Quincy homeowners trust Plumb-it-all LLC for expert plumbing services. Custom bathroom builds, water heaters, pipe repair, and emergency service.",
      features: ["Free estimates", "Expert craftsmanship", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: ["Quincy", "Gretna", "Gadsden County"],
      mapEmbedUrl: "https://www.google.com/maps?q=Quincy,+FL&output=embed",
    },
    {
      id: "crawfordville",
      name: "Crawfordville",
      slug: "crawfordville",
      headline: "Plumber in Crawfordville, FL",
      description: "Plumb-it-all LLC serves Crawfordville and Wakulla County with expert plumbing. Bathroom renovations, new construction, water heaters, and 24/7 emergency service.",
      features: ["Free estimates", "New construction plumbing", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: ["Crawfordville", "Shell Point", "Panacea", "Wakulla County"],
      mapEmbedUrl: "https://www.google.com/maps?q=Crawfordville,+FL&output=embed",
    },
    {
      id: "havana",
      name: "Havana",
      slug: "havana",
      headline: "Plumber in Havana, FL",
      description: "From bathroom renovations to emergency repairs, Plumb-it-all LLC provides Havana with reliable, family-owned plumbing services you can count on — available 24/7.",
      features: ["Free estimates", "Fast response", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: ["Havana", "Gadsden County"],
      mapEmbedUrl: "https://www.google.com/maps?q=Havana,+FL&output=embed",
    },
    {
      id: "monticello",
      name: "Monticello",
      slug: "monticello",
      headline: "Plumber in Monticello, FL",
      description: "Plumb-it-all LLC brings expert plumbing to Monticello and Jefferson County. Custom bathrooms, water heaters, new construction, and emergency repairs.",
      features: ["Free estimates", "Quality workmanship", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: ["Monticello", "Jefferson County"],
      mapEmbedUrl: "https://www.google.com/maps?q=Monticello,+FL&output=embed",
    },
    {
      id: "woodville",
      name: "Woodville",
      slug: "woodville",
      headline: "Plumber in Woodville, FL",
      description: "Woodville residents trust Plumb-it-all LLC for honest, quality plumbing. Fixture installations, bathroom remodels, and emergency service close to home.",
      features: ["Free estimates", "Fixture installation", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: ["Woodville", "Natural Bridge", "Leon County"],
      mapEmbedUrl: "https://www.google.com/maps?q=Woodville,+FL&output=embed",
    },
    {
      id: "centerville",
      name: "Centerville",
      slug: "centerville",
      headline: "Plumber in Centerville, FL",
      description: "Plumb-it-all LLC provides Centerville with full-service plumbing — bathroom renovations, water heaters, and 24/7 emergency repair from a local family you can trust.",
      features: ["Free estimates", "Bathroom renovations", "Licensed & insured", "Satisfaction guaranteed"],
      neighborhoods: ["Centerville", "Pisgah", "Leon County"],
      mapEmbedUrl: "https://www.google.com/maps?q=Centerville,+FL&output=embed",
    },
  ],

  // ==========================================
  // UI TEXT
  // ==========================================
  ui: {
    callNow: "Call Now",
    callNowShort: "Call Now",
    freeQuoteShort: "Free Estimate",
    phoneLabel: "Call Now - Free Estimate",
    getQuote: "Get Estimate",
    learnMore: "Learn More",
    viewAll: "View All",
    readMore: "Read More",
    submitForm: "Submit",
    loading: "Loading...",
    success: "Success!",
    error: "Something went wrong. Please try again.",
    required: "Required",
    quickLinks: "Quick Links",
    contactUs: "Contact Us",
    followUs: "Follow Us",
    allRightsReserved: "All rights reserved.",
    emergencyService: "24/7 Emergency Plumbing",
    freeEstimate: "Free Estimate",
    satisfactionGuarantee: "Satisfaction Guaranteed",
  },

  // ==========================================
  // TRACKING / ANALYTICS
  // ==========================================
  tracking: {
    gtm: "",
    ga4: "",
    fbPixel: "",
  },
};

// Make CONFIG globally available
if (typeof window !== 'undefined') {
  window.CONFIG = CONFIG;
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}

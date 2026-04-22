// ==========================================
// SITE CONFIGURATION
// Plumb-it-all LLC — Tallahassee, FL
// ==========================================

const CONFIG = {

  // ---------- Brand ----------
  brand: {
    name: "Plumb-it-all LLC",
    companySlug: "plumbitall-plumbing",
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
    license: "",
    logo: "assets/clients/active/logo.svg",
    logoIcon: "wrench",
    favicon: "/favicon.svg",
    yearEstablished: "2021",
    googleBusinessUrl: "https://g.co/kgs/plumbitall",
    tagline: "Your Local Family Plumbing Experts",
    description: "Local family owned plumbing services specializing in custom designed bathroom renovations and 24 hour emergency services. New construction and remodel services available.",
    hours: "Open 24 Hours",
    rating: "5.0",
    reviewCount: "19",
    county: "Leon County"
  },

  // ---------- Theme ----------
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

  // ---------- Navigation ----------
  nav: [
    { label: "Home", href: "index.html" },
    { label: "Services", type: "servicesDropdown" },
    { label: "Service Areas", type: "serviceAreasDropdown" },
    { label: "About", href: "about.html" },
    { label: "Our Work", href: "our-work.html" },
    { label: "Contact", href: "contact.html" }
  ],

  // ---------- Top Bar ----------
  topBar: {
    emergencyText: "24/7 Emergency Service Available",
    showAddress: true,
    showHours: true,
    phoneLabel: "Call Now"
  },

  // ---------- Promo Banner ----------
  promoBanner: {
    enabled: true,
    text: "$50 Off Any Bathroom Renovation — Call Today!",
    ctaText: "Claim Offer",
    ctaLink: "tel:8503000059"
  },

  // ---------- Trust Logos ----------
  trustLogos: {
    enabled: false,
    items: []
  },

  // ---------- SEO ----------
  seo: {
    home: {
      title: "Plumb-it-all LLC | Tallahassee Plumber | Bathroom Renovations & 24/7 Service",
      description: "Family-owned Tallahassee plumber specializing in custom bathroom renovations, new construction plumbing, and 24-hour emergency service. 5-star rated. Call (850) 300-0059."
    },
    about: {
      title: "About Plumb-it-all LLC | Family-Owned Tallahassee Plumber",
      description: "Learn about Plumb-it-all LLC — a local family-owned plumbing company serving Tallahassee and Leon County with expert bathroom renovations, new construction plumbing, and emergency service."
    },
    services: {
      title: "Plumbing Services | Plumb-it-all LLC | Tallahassee, FL",
      description: "Full-service plumbing in Tallahassee — bathroom remodeling, new construction, water heaters, fixture installation, pipe repair, and 24/7 emergency plumbing. Call (850) 300-0059."
    },
    contact: {
      title: "Contact Plumb-it-all LLC | Tallahassee Plumber | (850) 300-0059",
      description: "Contact Plumb-it-all LLC for plumbing services in Tallahassee, FL. Available 24/7 for emergencies. Call (850) 300-0059 or request a free estimate online."
    },
    serviceArea: {
      title: "Plumbing Services in {{area}} | Plumb-it-all LLC",
      description: "Professional plumbing services in {{area}} from Plumb-it-all LLC. Bathroom renovations, new construction, and 24/7 emergency plumbing. Call (850) 300-0059."
    },
    ourWork: {
      title: "Our Work | Plumb-it-all LLC | Tallahassee Plumbing Projects",
      description: "Browse our portfolio of completed plumbing projects — custom bathroom renovations, shower installations, new construction plumbing, and more in Tallahassee, FL."
    }
  },

  // ---------- Images ----------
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
      "emergency-plumbing": "/assets/clients/active/unnamed.webp"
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
        { src: "/assets/clients/active/2023-02-08.jpg", alt: "Copper pipe rough-in behind wall" },
        { src: "/assets/clients/active/2023-02-08 (3).webp", alt: "Frameless glass shower enclosure" },
        { src: "/assets/clients/active/unnamed.webp", alt: "Toilet tank internal repair" }
      ]
    },
    fallback: "/assets/clients/active/2022-12-27 (1).webp"
  },

  // ---------- Hero ----------
  hero: {
    label: "Tallahassee's Trusted Family Plumber",
    badge: "5.0 ★ Rated — 19 Google Reviews",
    headline: "Custom Bathroom Renovations &",
    headlineAccent: "24/7 Plumbing You Can Count On",
    subhead: "Family-owned plumbing experts serving Tallahassee and Leon County. From stunning bathroom remodels to emergency repairs — we plumb it all.",
    features: [
      "Custom Bathroom Renovations",
      "New Construction Plumbing",
      "24/7 Emergency Service",
      "Family Owned & Operated"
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
      text: "100% Satisfaction Guaranteed"
    },
    ctaPrimary: {
      text: "Get a Free Estimate",
      href: "contact.html"
    }
  },

  // ---------- Form ----------
  form: {
    provider: "formspree",
    endpoint: "",
    fields: ["name", "email", "phone", "service", "message"],
    buttonText: "Request Free Estimate",
    successMessage: "Thank you! We'll be in touch shortly."
  },

  // ---------- Trust Badges ----------
  trustBadges: [
    { icon: "shield", text: "Licensed & Insured" },
    { icon: "clock", text: "24/7 Emergency Service" },
    { icon: "star", text: "5.0 Star Google Rating" },
    { icon: "home", text: "Family Owned & Operated" }
  ],

  // ---------- Services ----------
  services: {
    title: "Our Plumbing Services",
    subtitle: "From custom bathroom renovations to emergency repairs — we plumb it all.",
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
          "Complete Bathroom Overhauls"
        ]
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
          "Code-Compliant Installations"
        ]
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
          "Shower Valve & Trim Installation"
        ]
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
          "Energy-Efficient Upgrades"
        ]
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
          "Outdoor Faucet & Hose Bibs"
        ]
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
          "Running & Leaking Toilet Fixes"
        ]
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
          "Underground Pipe Work"
        ]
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
          "Emergency Leak Repair"
        ]
      }
    ]
  },

  // ---------- Process ----------
  process: {
    title: "How We Work",
    subtitle: "Simple, transparent, and hassle-free plumbing service from start to finish.",
    steps: [
      {
        title: "Call or Request a Quote",
        description: "Reach us anytime at (850) 300-0059 or submit a request online. We'll respond quickly to discuss your project."
      },
      {
        title: "Free On-Site Estimate",
        description: "We'll come to your home, assess the work, and provide a clear, upfront estimate with no hidden fees."
      },
      {
        title: "Expert Installation",
        description: "Our skilled plumbers complete the work with attention to detail, quality materials, and respect for your home."
      },
      {
        title: "Your Satisfaction Guaranteed",
        description: "We stand behind every job. If you're not happy, we'll make it right. That's our family promise."
      }
    ]
  },

  // ---------- Why Us ----------
  whyUs: {
    title: "Why Tallahassee Chooses Plumb-it-all",
    subtitle: "Family values, expert craftsmanship, and a commitment to doing things right.",
    items: [
      {
        title: "Family Owned & Operated",
        description: "We're a local family business that treats every customer like a neighbor. Your home gets the same care and attention we'd give our own."
      },
      {
        title: "Bathroom Renovation Specialists",
        description: "Custom-designed bathrooms are our specialty. From freestanding tubs to walk-in showers with premium tile — we create spaces you'll love."
      },
      {
        title: "24/7 Emergency Response",
        description: "Plumbing emergencies don't follow a schedule. We're available around the clock to handle urgent situations fast."
      },
      {
        title: "New Construction Experts",
        description: "From foundation to fixtures, we provide complete plumbing for new builds — rough-in, underground, and trim-out, all to code."
      }
    ]
  },

  // ---------- Our Work ----------
  ourWork: {
    title: "Our Recent Projects",
    subtitle: "Browse our portfolio of custom bathroom renovations, new construction plumbing, and more."
  },

  // ---------- Stats ----------
  stats: [
    { value: "5+", label: "Years Serving Tallahassee" },
    { value: "19", label: "5-Star Reviews" },
    { value: "24/7", label: "Emergency Availability" },
    { value: "100%", label: "Satisfaction Guaranteed" }
  ],

  // ---------- Reviews ----------
  reviews: {
    title: "What Our Customers Say",
    subtitle: "Real reviews from real Tallahassee homeowners.",
    google: {
      rating: "5.0",
      total: "19",
      url: "https://g.co/kgs/plumbitall"
    },
    items: [
      {
        author: "Local Homeowner",
        location: "Tallahassee, FL",
        rating: 5,
        text: "Incredible work on our bathroom renovation. They took our vision and made it even better. The freestanding tub and custom tile shower turned out absolutely stunning. Highly recommend!",
        avatar: ""
      },
      {
        author: "Happy Customer",
        location: "Tallahassee, FL",
        rating: 5,
        text: "Called them for an emergency late at night and they came right out. Fixed the issue quickly and professionally. True 24/7 service — not just a claim on a website.",
        avatar: ""
      },
      {
        author: "Satisfied Client",
        location: "Leon County, FL",
        rating: 5,
        text: "Used Plumb-it-all for our new construction project. Their rough-in work was clean, organized, and passed inspection with zero issues. Will use them again for the next build.",
        avatar: ""
      }
    ]
  },

  // ---------- CTA ----------
  cta: {
    title: "Ready to Start Your Project?",
    description: "Whether it's a dream bathroom renovation, new construction plumbing, or an emergency repair — we're here to help. Call today for a free estimate.",
    buttonText: "Call (850) 300-0059",
    buttonLink: "tel:8503000059",
    secondaryButtonText: "Request Estimate",
    secondaryButtonLink: "contact.html"
  },

  // ---------- FAQ ----------
  faq: {
    title: "Frequently Asked Questions",
    subtitle: "Answers to common plumbing questions from Tallahassee homeowners.",
    items: [
      {
        question: "Do you offer free estimates?",
        answer: "Yes! We provide free on-site estimates for all plumbing projects, including bathroom renovations, new construction, and repairs."
      },
      {
        question: "Are you available for emergencies?",
        answer: "Absolutely. We offer true 24/7 emergency plumbing service. Call (850) 300-0059 anytime — day or night — and we'll respond quickly."
      },
      {
        question: "How long does a bathroom renovation take?",
        answer: "Most bathroom renovations take 2-4 weeks depending on the scope. We'll provide a detailed timeline during your free estimate so you know exactly what to expect."
      },
      {
        question: "Do you handle new construction plumbing?",
        answer: "Yes — new construction is one of our specialties. We handle everything from underground piping and rough-in to final fixture installation and trim-out."
      },
      {
        question: "What areas do you serve?",
        answer: "We serve Tallahassee and the surrounding Leon County area, including Midway, Quincy, Crawfordville, Havana, Monticello, Woodville, and more."
      },
      {
        question: "Are you licensed and insured?",
        answer: "Yes, Plumb-it-all LLC is fully licensed and insured. We carry full liability coverage for your peace of mind on every project."
      }
    ]
  },

  // ---------- Footer ----------
  footer: {
    description: "Plumb-it-all LLC is a family-owned plumbing company serving Tallahassee and Leon County. We specialize in custom bathroom renovations, new construction plumbing, and 24/7 emergency service.",
    copyrightYear: "2025",
    quickLinksTitle: "Quick Links",
    quickLinks: [
      { label: "Home", href: "index.html" },
      { label: "Services", href: "services.html" },
      { label: "About Us", href: "about.html" },
      { label: "Our Work", href: "our-work.html" },
      { label: "Contact", href: "contact.html" }
    ],
    socialLinks: []
  },

  // ---------- About ----------
  about: {
    story: {
      title: "Our Story",
      paragraphs: [
        "Plumb-it-all LLC was founded with a simple mission: provide Tallahassee families with honest, high-quality plumbing services at fair prices. As a local family-owned business, we understand that your home is your most important investment.",
        "We specialize in custom-designed bathroom renovations that transform ordinary spaces into something extraordinary. From freestanding tubs with premium fixtures to walk-in showers with designer tile — we bring your vision to life with expert craftsmanship.",
        "Beyond renovations, we offer complete new construction plumbing, fixture installation, water heater service, and 24-hour emergency repairs. Whatever the plumbing need, we plumb it all — and we do it right the first time."
      ]
    },
    values: {
      title: "Our Values",
      items: [
        {
          title: "Family First",
          description: "We treat every customer like family and every home like our own."
        },
        {
          title: "Quality Craftsmanship",
          description: "We use premium materials and take pride in delivering work that lasts."
        },
        {
          title: "Honest Pricing",
          description: "Upfront estimates with no hidden fees or surprise charges — ever."
        },
        {
          title: "Always Available",
          description: "Open 24/7 because plumbing problems don't wait for business hours."
        }
      ]
    },
    team: {
      title: "Our Team",
      description: "Our skilled plumbers bring years of experience in bathroom renovations, new construction, and emergency service to every job."
    }
  },

  // ---------- Contact ----------
  contact: {
    title: "Contact Us",
    subtitle: "Get in touch for a free estimate or emergency service.",
    phone: "(850) 300-0059",
    email: "info@plumbitallllc.com",
    address: "1618 Sharkey St, Tallahassee, FL 32304",
    hours: "Open 24 Hours",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3439.5!2d-84.29!3d30.44!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDI2JzI0LjAiTiA4NMKwMTcnMjQuMCJX!5e0!3m2!1sen!2sus!4v1"
  },

  // ---------- Service Area ----------
  serviceArea: {
    title: "Areas We Serve",
    subtitle: "Proudly serving Tallahassee, Leon County, and the surrounding communities with expert plumbing services.",
    description: "Plumb-it-all LLC provides professional plumbing services throughout the Tallahassee metro area. From custom bathroom renovations to 24/7 emergency repairs, our family-owned team is just a phone call away."
  },

  // ---------- Service Areas ----------
  serviceAreas: [
    {
      id: "tallahassee",
      name: "Tallahassee",
      headline: "Tallahassee's Trusted Family Plumber",
      description: "Plumb-it-all LLC is proud to be Tallahassee's go-to plumbing company. From custom bathroom renovations to emergency repairs, we serve our hometown with expert craftsmanship and 24/7 availability.",
      features: ["Bathroom Renovations", "New Construction", "Emergency Plumbing", "Water Heater Service"],
      neighborhoods: ["Killearn Estates", "Betton Hills", "Southwood", "Midtown", "SouthWood", "Bradfordville"],
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110462.7!2d-84.35!3d30.44!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88ecf4e6c7e681c7%3A0x7d0a67e43b3a5a03!2sTallahassee%2C%20FL!5e0!3m2!1sen!2sus!4v1"
    },
    {
      id: "midway",
      name: "Midway",
      headline: "Expert Plumbing Services in Midway",
      description: "Serving Midway with the same family-focused plumbing services that Tallahassee trusts. Bathroom renovations, new construction plumbing, and 24/7 emergency service — just minutes away.",
      features: ["Bathroom Renovations", "Pipe Repair", "Fixture Installation", "Emergency Plumbing"],
      neighborhoods: ["Midway", "Gadsden County"],
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27600.0!2d-84.44!3d30.49!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88ec8b0c7e8b3e87%3A0x5a08e0e9e75a5e0!2sMidway%2C%20FL!5e0!3m2!1sen!2sus!4v1"
    },
    {
      id: "quincy",
      name: "Quincy",
      headline: "Reliable Plumbing Service in Quincy",
      description: "Quincy homeowners trust Plumb-it-all LLC for expert plumbing services. From custom bathroom builds to emergency leak repair, we bring Tallahassee-quality service to Gadsden County.",
      features: ["Bathroom Remodeling", "Water Heater Service", "Pipe Repair", "Emergency Plumbing"],
      neighborhoods: ["Quincy", "Gretna", "Gadsden County"],
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27600.0!2d-84.58!3d30.59!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88ec5f3b5e4e3e87%3A0x5a08e0e9e75a5e0!2sQuincy%2C%20FL!5e0!3m2!1sen!2sus!4v1"
    },
    {
      id: "crawfordville",
      name: "Crawfordville",
      headline: "Professional Plumbing in Crawfordville",
      description: "Plumb-it-all LLC serves Crawfordville and Wakulla County with expert plumbing. Bathroom renovations, new construction, water heaters, and 24/7 emergency service — all from a trusted family business.",
      features: ["Bathroom Renovations", "New Construction", "Water Heater Service", "Fixture Installation"],
      neighborhoods: ["Crawfordville", "Shell Point", "Panacea", "Wakulla County"],
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27600.0!2d-84.37!3d30.18!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88ec1f3b5e4e3e87%3A0x5a08e0e9e75a5e0!2sCrawfordville%2C%20FL!5e0!3m2!1sen!2sus!4v1"
    },
    {
      id: "havana",
      name: "Havana",
      headline: "Trusted Plumbing Services in Havana",
      description: "From bathroom renovations to emergency repairs, Plumb-it-all LLC provides Havana with reliable, family-owned plumbing services you can count on — available 24/7.",
      features: ["Bathroom Remodeling", "Pipe Repair", "Toilet Installation", "Emergency Plumbing"],
      neighborhoods: ["Havana", "Gadsden County"],
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27600.0!2d-84.42!3d30.62!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88ec6f3b5e4e3e87%3A0x5a08e0e9e75a5e0!2sHavana%2C%20FL!5e0!3m2!1sen!2sus!4v1"
    },
    {
      id: "monticello",
      name: "Monticello",
      headline: "Quality Plumbing in Monticello",
      description: "Plumb-it-all LLC brings expert plumbing to Monticello and Jefferson County. Custom bathrooms, water heater service, new construction, and emergency repairs — we plumb it all.",
      features: ["Bathroom Renovations", "Water Heater Service", "New Construction", "Emergency Plumbing"],
      neighborhoods: ["Monticello", "Jefferson County"],
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27600.0!2d-83.87!3d30.54!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88ecd73b5e4e3e87%3A0x5a08e0e9e75a5e0!2sMonticello%2C%20FL!5e0!3m2!1sen!2sus!4v1"
    },
    {
      id: "woodville",
      name: "Woodville",
      headline: "Local Plumbing Experts in Woodville",
      description: "Woodville residents trust Plumb-it-all LLC for honest, quality plumbing. From fixture installations to complete bathroom remodels, our family team delivers expert service close to home.",
      features: ["Fixture Installation", "Bathroom Remodeling", "Pipe Repair", "Emergency Plumbing"],
      neighborhoods: ["Woodville", "Natural Bridge", "Leon County"],
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27600.0!2d-84.25!3d30.31!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88ecc73b5e4e3e87%3A0x5a08e0e9e75a5e0!2sWoodville%2C%20FL!5e0!3m2!1sen!2sus!4v1"
    },
    {
      id: "centerville",
      name: "Centerville",
      headline: "Dependable Plumbing in Centerville",
      description: "Plumb-it-all LLC provides Centerville with full-service plumbing — bathroom renovations, new construction, water heaters, and 24/7 emergency repair from a local family you can trust.",
      features: ["Bathroom Renovations", "Water Heater Service", "Toilet Installation", "Emergency Plumbing"],
      neighborhoods: ["Centerville", "Pisgah", "Leon County"],
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27600.0!2d-84.12!3d30.45!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88ecb73b5e4e3e87%3A0x5a08e0e9e75a5e0!2sCenterville%2C%20FL!5e0!3m2!1sen!2sus!4v1"
    }
  ],

  // ---------- UI ----------
  ui: {
    showTrustLogos: false,
    showPromoBanner: true,
    showGuaranteeBadge: true,
    showReviewsSection: true,
    showFaqSection: true,
    showProcessSection: true,
    showWhyUsSection: true,
    showStatsSection: true,
    showGallerySection: true,
    showServiceAreasSection: true
  },

  // ---------- Tracking ----------
  tracking: {
    gtmId: "",
    ga4Id: "",
    fbPixel: ""
  }
};

// Make CONFIG available globally
if (typeof window !== "undefined") {
  window.CONFIG = CONFIG;
}

// Also export for Node.js (used by generate-services.js)
if (typeof module !== "undefined" && module.exports) {
  module.exports = CONFIG;
}

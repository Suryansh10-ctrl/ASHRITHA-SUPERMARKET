export interface DishInspiration {
  id: string;
  title: string;
  note: string;
  image: string;
  imageAlt: string;
}

export interface EditorialPillar {
  title: string;
  body: string;
}

export const homeContent = {
  hero: {
    eyebrow: "Ashritha Group",
    headline: "Fresh everyday essentials, close to home.",
    supportingText:
      "Discover Ashritha Supermarket — welcoming neighbourhood stores, part of Ashritha Group.",
    primaryCta: { label: "Find a Store", href: "/stores/" },
    secondaryCta: { label: "Explore Departments", href: "/departments/" },
    image: "/images/hero-produce.webp",
    imageAlt:
      "Illustrative photograph of fresh leafy greens, tomatoes, and seasonal vegetables displayed in warm natural daylight.",
  },
  brandIntro: {
    label: "A neighbourhood supermarket",
    heading: "Designed around the calm rhythm of everyday shopping.",
    paragraphs: [
      "Ashritha Supermarket is a neighbourhood grocery destination shaped by Ashritha Group. Every aisle focuses on the essentials households come back to again and again — fresh produce, pantry staples, dairy, kitchen basics, snacks, and home care.",
      "Rather than noise and clutter, the experience stays warm, clear, and approachable, making both quick stops and fuller grocery runs feel unhurried.",
    ],
    ctaLabel: "About Ashritha Supermarket",
    ctaHref: "/about/",
    image: "/images/brand-intro.webp",
    imageAlt:
      "Illustrative photograph of a woven basket filled with fresh vegetables resting on a warm wooden surface.",
  },
  experience: {
    label: "In-store experience",
    heading: "A warm, welcoming space built around everyday comfort.",
    intro:
      "Good grocery shopping starts with how a store feels the moment you step inside: clear aisles, natural warmth, calm lighting, and a focus on freshness across every department.",
    ctaLabel: "Explore the experience",
    ctaHref: "/experience/",
    image: "/images/experience-aisle.webp",
    imageAlt:
      "Illustrative photograph of a sunlit grocery interior with natural wooden shelves and neatly arranged baskets.",
    pillars: [
      {
        title: "Store atmosphere",
        body: "Clean sightlines, calm colours, and thoughtful shelf organisation that make browsing feel easy.",
      },
      {
        title: "Welcoming environment",
        body: "A neighbourhood setting where everyday visits feel friendly, unhurried, and familiar.",
      },
      {
        title: "Customer-first approach",
        body: "Simple navigation through essential departments so finding what your home needs takes less effort.",
      },
      {
        title: "Quality and freshness",
        body: "Visual care across produce, chilled shelves, and pantry staples that reflects respect for everyday food.",
      },
    ] satisfies readonly EditorialPillar[],
  },
  editorialFeature: {
    label: "Everyday kitchen inspiration",
    heading: "Simple meals shaped by familiar pantry staples.",
    intro:
      "Comforting home cooking rarely asks for complexity. These timeless everyday dishes celebrate the produce, rice, lentils, and spices found across our departments.",
    dishes: [
      {
        id: "tomato-pappu",
        title: "Tomato Pappu",
        note: "Warm yellow lentils gently simmered with ripe tomatoes, finished with aromatic tempering for an everyday comforting bowl.",
        image: "/images/dish-tomato-pappu.webp",
        imageAlt:
          "Illustrative food photograph of lentil dal served alongside steamed rice and leafy greens in traditional bowls.",
      },
      {
        id: "lemon-rice",
        title: "Lemon Rice",
        note: "Bright turmeric-tinted rice balanced with fresh citrus notes, roasted crunch, and fragrant herbs.",
        image: "/images/dish-lemon-rice.webp",
        imageAlt:
          "Illustrative food photograph of golden spiced rice garnished with cashews and fresh herbs in warm sunlight.",
      },
      {
        id: "vegetable-upma",
        title: "Vegetable Upma",
        note: "A soft, savoury morning staple brought together with chopped vegetables and gentle pantry seasoning.",
        image: "/images/dish-vegetable-upma.webp",
        imageAlt:
          "Illustrative food photograph of a warm ceramic bowl with cooked grains, lentils, and vegetables.",
      },
    ] satisfies readonly DishInspiration[],
  },
  featuredStores: {
    label: "Neighbourhood stores",
    heading: "Sample store directory preview",
    intro:
      "The entries below are sample demo listings demonstrating how Ashritha Supermarket branches appear in the store directory.",
    viewAllLabel: "View all stores",
    viewAllHref: "/stores/",
  },
  assistance: {
    label: "Here to help",
    heading: "Planning your next visit?",
    intro:
      "Browse sample store listings, learn more about our story with Ashritha Group, or view general guidance for reaching our team.",
    links: [
      {
        title: "Stores",
        description: "Search and filter the store directory to preview neighbourhood entries.",
        href: "/stores/",
        cta: "Find a Store",
      },
      {
        title: "Contact",
        description: "Read general assistance guidance and topics for in-store visits.",
        href: "/contact/",
        cta: "Visit Contact",
      },
      {
        title: "About",
        description: "Learn about Ashritha Supermarket and its place in Ashritha Group.",
        href: "/about/",
        cta: "Read About Us",
      },
    ],
  },
} as const;

export const departmentsPageContent = {
  hero: {
    label: "Departments",
    headline: "Everything for your everyday essentials.",
    intro:
      "Six thoughtfully arranged departments covering daily cooking, chilled staples, snacks, and household care — all brought together under one welcoming neighbourhood roof.",
    image: "/images/departments-hero.webp",
    imageAlt:
      "Illustrative flatlay photograph of fresh vegetables, grains, cooking oil, and pantry spices arranged on a warm table.",
  },
  cta: {
    heading: "See these departments in person.",
    body: "Explore the store directory to view current sample listings and plan your visit.",
    buttonLabel: "Find a Store",
    buttonHref: "/stores/",
  },
} as const;

export const experiencePageContent = {
  hero: {
    label: "In-store experience",
    headline: "More than a place to shop. A neighbourhood experience.",
    intro:
      "Every corner of Ashritha Supermarket is imagined around calm navigation, warm natural presentation, and the quiet comfort of a familiar local store.",
    image: "/images/experience-aisle.webp",
    imageAlt:
      "Illustrative photograph of a calm, naturally lit grocery aisle with warm wood shelving.",
  },
  environment: {
    label: "Environment & atmosphere",
    heading: "Light, clarity, and breathing room between aisles.",
    paragraphs: [
      "A grocery trip sets the tone for the week ahead. Open layouts, natural textures, and restful colours reduce visual fatigue so you can notice fresh produce and pantry staples at your own pace.",
      "Thoughtful aisle flow supports both a quick stop for milk and greens and a longer weekend basket across every department.",
    ],
    image: "/images/stores-hero.webp",
    imageAlt:
      "Illustrative photograph of warm minimalist wooden shelves and woven baskets in soft daylight.",
  },
  customerFirst: {
    label: "Customer-first approach",
    heading: "Organised around how real households shop.",
    paragraphs: [
      "Everyday essentials are grouped logically so kitchen staples, chilled items, snacks, and home care supplies remain straightforward to find.",
      "Clear signage concepts and approachable spaces help visitors feel comfortable asking for help or simply taking their time browsing.",
    ],
    image: "/images/experience-care.webp",
    imageAlt:
      "Illustrative photograph of vine-ripened cherry tomatoes nestled inside a kraft paper bag on a rustic wooden table.",
  },
  freshness: {
    label: "Quality & freshness",
    heading: "Care visible in the everyday details.",
    paragraphs: [
      "From crisp greens and seasonal produce to neatly stored grains and chilled dairy, presentation reflects respect for the meals prepared at home.",
      "Keeping departments uncluttered allows freshness, colour, and natural textures to speak for themselves.",
    ],
    image: "/images/experience-freshness.webp",
    imageAlt:
      "Illustrative close-up photograph of fresh herbs, greens, and vegetables with soft daylight.",
  },
  kitchenNote: {
    label: "Everyday kitchen inspiration",
    heading: "Where neighbourhood shopping meets daily meals.",
    body: "Simple dishes like Tomato Pappu, Lemon Rice, and Vegetable Upma start with reliable, familiar essentials gathered without fuss. Our departments are designed to support that daily rhythm.",
  },
  cta: {
    heading: "Ready to explore Ashritha Supermarket?",
    body: "Head to the store directory to preview sample store listings.",
    buttonLabel: "Visit a Store",
    buttonHref: "/stores/",
  },
} as const;

export const storesPageContent = {
  hero: {
    label: "Store directory",
    headline: "Find your neighbourhood Ashritha.",
    intro:
      "Browse the directory below. Verified store addresses, phone numbers, opening hours, and directions will appear here as they are confirmed.",
    image: "/images/stores-hero.webp",
    imageAlt:
      "Illustrative photograph of woven baskets lined with burlap holding fresh vegetables inside a warm wood-shelved market.",
  },
  disclaimer:
    "The listings shown below are sample demo entries provided to demonstrate directory search and filtering. No real branch addresses, hours, or directions are displayed yet.",
  contactPrompt: {
    heading: "Looking for general assistance?",
    body: "Visit our Contact page for help topics and general guidance about in-store visits.",
    linkLabel: "Go to Contact",
    linkHref: "/contact/",
  },
} as const;

export const aboutPageContent = {
  hero: {
    label: "About",
    headline: "Rooted in everyday essentials.",
    intro:
      "Ashritha Supermarket is a neighbourhood grocery brand shaped by Ashritha Group, built around warmth, trust, and simplicity.",
    image: "/images/brand-intro.webp",
    imageAlt:
      "Illustrative photograph of fresh everyday produce in a woven basket on natural wood.",
  },
  story: {
    label: "About Ashritha Supermarket",
    heading: "A calm, approachable take on neighbourhood grocery.",
    paragraphs: [
      "Grocery shopping is one of the most familiar routines of household life. Ashritha Supermarket is designed to honour that routine with welcoming stores, thoughtful department layouts, and a focus on everyday essentials.",
      "This website serves as an informational introduction to the brand, its six core departments, and its in-store experience. It does not offer online shopping, delivery, or accounts.",
    ],
  },
  group: {
    label: "Ashritha Group",
    heading: "Part of Ashritha Group.",
    paragraphs: [
      "Ashritha Supermarket operates as part of Ashritha Group, sharing a commitment to dependable, grounded service built for everyday communities.",
      "Further background on Ashritha Group will be added here once approved by the client.",
    ],
  },
  purpose: {
    label: "Brand purpose",
    heading: "Freshness, trust, convenience, and warmth.",
    pillars: [
      {
        title: "Freshness",
        body: "Putting natural, everyday ingredients front and centre in a calm visual setting.",
      },
      {
        title: "Trust",
        body: "Communicating clearly and honestly without clutter, noise, or overstated claims.",
      },
      {
        title: "Convenience",
        body: "Organising core departments intuitively so routine errands stay simple.",
      },
      {
        title: "Warmth",
        body: "Creating neighbourhood spaces that feel friendly, grounded, and welcoming.",
      },
    ] satisfies readonly EditorialPillar[],
  },
  cta: {
    heading: "Explore our stores or get in touch.",
    body: "Browse sample store listings or review general visit assistance on our Contact page.",
    primaryLabel: "Find a Store",
    primaryHref: "/stores/",
    secondaryLabel: "Contact",
    secondaryHref: "/contact/",
  },
} as const;

export const contactPageContent = {
  hero: {
    label: "Contact",
    headline: "Assistance for your in-store visit.",
    intro:
      "This informational website does not collect messages or use a submission form. Below is general guidance to help visitors navigate store information and in-store visits.",
  },
  helpTopics: [
    {
      title: "Finding a store",
      body: "Use the store directory to search by name or area. Verified addresses, opening hours, and map links will be displayed once provided by the client.",
    },
    {
      title: "Department guidance",
      body: "Preview our six core departments — Produce, Rice and Pulses, Dairy, Cooking Essentials, Snacks, and Home Care — before your visit.",
    },
    {
      title: "In-store assistance",
      body: "For help locating items, checking current availability, or everyday shopping questions, please speak with staff during an in-store visit.",
    },
    {
      title: "About this website",
      body: "This is a static brand website. It has no online ordering, customer accounts, or shopping-list tools.",
    },
  ] satisfies readonly EditorialPillar[],
  directoryCta: {
    heading: "Browse the store directory",
    body: "Preview sample store entries and search by name or neighbourhood area.",
    buttonLabel: "Find a Store",
    buttonHref: "/stores/",
  },
} as const;

export const privacyPageContent = {
  statusBadge: "Draft — pending approval",
  headline: "Privacy Policy",
  intro:
    "This page outlines how information is handled on the Ashritha Supermarket informational website. It is currently a draft awaiting final client review and approval.",
  sections: [
    {
      title: "1. Informational static website",
      body: "This website is an informational static site introducing Ashritha Supermarket, its departments, and its in-store experience. It does not operate as an online store.",
    },
    {
      title: "2. No forms, accounts, or shopping-list storage",
      body: "The site contains no contact submission forms, user accounts, sign-in flows, payment features, carts, or saved shopping-list storage in your browser.",
    },
    {
      title: "3. No analytics, tracking, or advertising cookies",
      body: "This website does not use analytics services, behavioural tracking scripts, advertising pixels, or advertising cookies.",
    },
    {
      title: "4. Personal information and server logs",
      body: "The site itself does not collect personal information. As with standard static hosting, the hosting provider may automatically retain basic server logs — such as IP addresses, request paths, and timestamps — for operational security and reliability.",
    },
    {
      title: "5. Draft status",
      body: "This policy is marked as Draft — pending approval. Final wording, governing jurisdiction, and a verified privacy contact will be updated by the client prior to public release.",
    },
  ],
} as const;

// Content data for the portfolio

export const DESIGNER = {
  name: "Mohammad Gulfam",
  role: "Brand Identity & 3D Retail Display Designer",
  phone: "9648300461",
  phoneIntl: "919648300461",
  email: "mohdtalibrazvi01@gmail.com",
};

export const NAV = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Logo", href: "#logo" },
  { label: "Process", href: "#process" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES = [
  "Logo Design", "Brand Identity", "3D Retail Displays", "Point of Purchase",
  "Packaging Design", "Product Labels", "Kiosk Design", "Standee & Gondola",
  "Social Media Design", "Instagram Posts", "YouTube Thumbnails", "Banner Design",
  "Business Cards", "Letterhead", "Stationery", "Brochure Design",
  "Flyer Design", "Poster Design", "Catalogue Design", "Company Profile",
  "Presentation Design", "Billboards & Hoardings", "Rollup Banners", "Book Cover",
  "T-Shirt & Merch", "Mockup Design", "Photo Manipulation", "AI Generated Designs",
  "Creative Advertising", "Marketing Campaigns", "Interior Renders", "Brand Activation",
];

export const HIGHLIGHTS = [
  { n: "01", title: "Brand Identity", desc: "Complete visual systems that make brands unforgettable." },
  { n: "02", title: "3D Retail Displays", desc: "Point-of-purchase units that convert shelves into stories." },
  { n: "03", title: "Packaging Design", desc: "Structural + graphic packaging that sells on sight." },
  { n: "04", title: "Brand Activation", desc: "In-store kiosks & experiential retail environments." },
  { n: "05", title: "Print & Advertising", desc: "Billboards, hoardings and campaign creatives at scale." },
  { n: "06", title: "Creative Direction", desc: "End-to-end art direction for launches and rebrands." },
];

export const PROCESS = [
  { n: "01", title: "Research", desc: "Deep dive into the brand, market, competitors and audience to find the whitespace." },
  { n: "02", title: "Strategy", desc: "Positioning, moodboards and a creative direction locked before a single pixel." },
  { n: "03", title: "Design", desc: "Crafting identity, 3D displays and assets with obsessive attention to detail." },
  { n: "04", title: "Revisions", desc: "Collaborative refinement rounds until every element feels inevitable." },
  { n: "05", title: "Final Delivery", desc: "Print-ready files, 3D renders, mockups and brand guidelines handed over." },
];

export const SKILLS = [
  "Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign", "Adobe XD",
  "Figma", "CorelDRAW", "After Effects", "3D Studio Max",
  "Canva Pro", "AI Tools", "Brand Strategy", "Typography",
  "Color Theory", "Print Production", "Packaging Design", "Creative Direction",
];

export const WHY = [
  "Creative Thinking", "Unique Concepts", "Fast Delivery", "Unlimited Creativity",
  "Professional Communication", "Premium Quality", "Modern Designs", "100% Client Satisfaction",
];

export const STATS = [
  { value: 200, suffix: "+", label: "Projects Delivered" },
  { value: 100, suffix: "+", label: "Happy Clients" },
  { value: 5, suffix: "+", label: "Years Experience" },
  { value: 25, suffix: "+", label: "Brand Identities" },
];

export const TESTIMONIALS = [
  { quote: "Amazing designer with outstanding creativity. Our retail displays lifted footfall instantly.", author: "Retail Brand Manager", role: "FMCG Client" },
  { quote: "Delivered beyond expectations. The 3D mockups looked exactly like the final production units.", author: "Marketing Head", role: "Cosmetics Brand" },
  { quote: "Highly recommended for branding. Professional, fast and endlessly creative.", author: "Startup Founder", role: "Consumer Brand" },
  { quote: "Turned our vague brief into a bold identity system we're proud to show off everywhere.", author: "Creative Lead", role: "Agency Partner" },
];

const asset = (p) => `${process.env.PUBLIC_URL || ""}${p}`;

const w = (n) => asset(`/works/w${n}.jpg`);

export const LOGO_CASES = [
  {
    brand: "AI News",
    tagline: "Smart News. Real Impact.",
    industry: "News / Media / Technology",
    featured: asset("/works/logo1.jpg"),
    blurb: "A bold red-and-black identity system — primary logo, monochrome, icon-only & white versions built for a modern news platform.",
    tools: ["Illustrator", "Photoshop", "InDesign"],
    items: [
      { img: asset("/works/logo3.jpg"), title: "3D Logo Mockup", tag: "Signage" },
      { img: asset("/works/logo2.jpg"), title: "Brand Identity", tag: "System" },
      { img: asset("/works/logo6.jpg"), title: "Social Media Kit", tag: "Templates" },
      { img: asset("/works/logo5.jpg"), title: "Palette & Type", tag: "Brand Kit" },
    ],
  },
  {
    brand: "Wander Beyond Travel",
    tagline: "Explore. Discover. Remember Forever.",
    industry: "Travel & Tourism",
    featured: asset("/works/wlogo1.jpg"),
    blurb: "A calm teal-and-navy travel identity — logo variations, 3D signage, social kit and full stationery for an adventure brand.",
    tools: ["Illustrator", "Photoshop", "InDesign"],
    items: [
      { img: asset("/works/wlogo3.jpg"), title: "3D Logo Mockup", tag: "Signage" },
      { img: asset("/works/wlogo4.jpg"), title: "Hero Key Visual", tag: "Campaign" },
      { img: asset("/works/wlogo6.jpg"), title: "Social Media Kit", tag: "Templates" },
      { img: asset("/works/wlogo7.jpg"), title: "Stationery", tag: "Print" },
    ],
  },
];

export const CATEGORIES = [
  "All", "Logo Design", "Retail Displays", "Packaging", "Kiosks & Standees",
  "Brand Activation", "3D Mockups",
];

export const PORTFOLIO = [
  { img: asset("/works/logo1.jpg"), title: "AI News — Logo System", cat: "Logo Design" },
  { img: asset("/works/logo3.jpg"), title: "AI News — 3D Logo Mockup", cat: "Logo Design" },
  { img: asset("/works/logo2.jpg"), title: "AI News — Brand Identity", cat: "Logo Design" },
  { img: asset("/works/wlogo1.jpg"), title: "Wander Beyond — Logo System", cat: "Logo Design" },
  { img: asset("/works/wlogo3.jpg"), title: "Wander Beyond — 3D Logo Mockup", cat: "Logo Design" },
  { img: asset("/works/wlogo4.jpg"), title: "Wander Beyond — Key Visual", cat: "Logo Design" },
  { img: w(1), title: "L'Oréal Beauty Counter", cat: "Retail Displays" },
  { img: w(2), title: "L'Oréal Retail Island", cat: "Retail Displays" },
  { img: w(3), title: "Cosmetics Brand Kiosk", cat: "Retail Displays" },
  { img: w(9), title: "Makeup Counter System", cat: "Retail Displays" },
  { img: w(10), title: "In-Store Beauty Bay", cat: "Retail Displays" },
  { img: w(42), title: "Huawei Experience Wall", cat: "Retail Displays" },
  { img: w(43), title: "Huawei Display Unit", cat: "Retail Displays" },
  { img: w(44), title: "Huawei Retail Counter", cat: "Retail Displays" },
  { img: w(46), title: "Telecom Retail Desk", cat: "Retail Displays" },
  { img: w(47), title: "Huawei Sonic Rack", cat: "Retail Displays" },

  { img: w(101), title: "Premium Gift Packaging", cat: "Packaging" },
  { img: w(102), title: "Lakmé Product Box", cat: "Packaging" },
  { img: w(105), title: "Cosmetic Product Set", cat: "Packaging" },
  { img: w(109), title: "Luxury Sweet Box", cat: "Packaging" },
  { img: w(110), title: "Fragrance Gift Pack", cat: "Packaging" },

  { img: w(13), title: "PS4 Gaming Kiosk", cat: "Kiosks & Standees" },
  { img: w(73), title: "Kissan Play Kiosk", cat: "Kiosks & Standees" },
  { img: w(74), title: "Kissan Brand Arch", cat: "Kiosks & Standees" },
  { img: w(75), title: "Kissan Activation Booth", cat: "Kiosks & Standees" },
  { img: w(123), title: "Product Totem Standee", cat: "Kiosks & Standees" },
  { img: w(124), title: "Illuminated Standee", cat: "Kiosks & Standees" },

  { img: w(21), title: "Gala Festive Display", cat: "Brand Activation" },
  { img: w(22), title: "Gala Promo Tower", cat: "Brand Activation" },
  { img: w(23), title: "Festival Brand Stall", cat: "Brand Activation" },
  { img: w(48), title: "Award Trophy Concept", cat: "Brand Activation" },
  { img: w(49), title: "Premium Trophy Design", cat: "Brand Activation" },
  { img: w(106), title: "Green Tea Promo Stand", cat: "Brand Activation" },
  { img: w(108), title: "Retail Promo Unit", cat: "Brand Activation" },

  { img: w(18), title: "FMCG Display Stand", cat: "3D Mockups" },
  { img: w(19), title: "Maybelline Tower", cat: "3D Mockups" },
  { img: w(20), title: "Whey Protein Rack", cat: "3D Mockups" },
  { img: w(24), title: "Counter Display Unit", cat: "3D Mockups" },
  { img: w(25), title: "Retail Shelf Render", cat: "3D Mockups" },
  { img: w(88), title: "RIO Counter Display", cat: "3D Mockups" },
  { img: w(89), title: "RIO Product Stand", cat: "3D Mockups" },
  { img: w(93), title: "Pepsodent Floor Stand", cat: "3D Mockups" },
  { img: w(94), title: "Oral Care Display", cat: "3D Mockups" },
  { img: w(95), title: "Product Rack Render", cat: "3D Mockups" },

  { img: w(128), title: "Retail Interior Render", cat: "Interiors" },
  { img: w(129), title: "Lounge Interior Design", cat: "Interiors" },
  { img: w(130), title: "Office Interior Render", cat: "Interiors" },
];


// These portfolio studies reuse existing artwork. They are clearly labelled as
// concepts until real client involvement and outcomes can be verified.
export const FEATURED_CASE_STUDIES = [
  {
    id: "ai-news",
    title: "AI News",
    discipline: "Brand identity",
    status: "Portfolio concept",
    image: asset("/works/logo1.jpg"),
    alt: "AI News identity artwork",
    question: "How do you make news branding feel current without turning it into visual noise?",
    approach: "A focused red-and-black identity with adaptable logo variations and social-media applications.",
    details: ["Identity direction", "Logo variations", "Social applications"],
  },
  {
    id: "wander-beyond",
    title: "Wander Beyond",
    discipline: "Travel branding",
    status: "Portfolio concept",
    image: asset("/works/wlogo1.jpg"),
    alt: "Wander Beyond travel identity artwork",
    question: "Can travel branding suggest discovery without another predictable compass?",
    approach: "A calmer teal-and-navy direction developed across brand artwork, signage mockups and social applications.",
    details: ["Brand direction", "Identity applications", "Mockups"],
  },
  {
    id: "gift-packaging",
    title: "Gift packaging",
    discipline: "Packaging exploration",
    status: "Portfolio concept",
    image: asset("/works/w101.jpg"),
    alt: "Premium gift packaging artwork",
    question: "What makes packaging worth keeping after the product is opened?",
    approach: "An exploration of hierarchy, surface design and presentation built from existing packaging artwork.",
    details: ["Packaging visual", "Art direction", "Presentation"],
  },
];

export const EVENT_CONFIG = {
  name: "Bhagavadgita Vishwa Mahotsav",
  year: "2027",
  fullName: "Bhagavadgita Vishwa Mahotsav - 2027",
  tagline: "One Journey - Recitation to Realization",
  globalConcept: "18 Countries • 18 Languages • 18 Chapters",
  mantra: "ॐ नमो भगवते वासुदेवाय",

  curtainRaiser: {
    date: "2026-12-20",
    displayDate: "20 December 2026",
    label: "Global Curtain Raiser",
  },

  mainEvent: {
    date: "2027-02-06",
    displayDate: "06 February 2027",
    label: "Main Global Event",
    location: "Hyderabad, Telangana, India",
    locationShort: "Hyderabad • Telangana • India",
    venueNote: "The final venue will be officially announced following confirmation.",
  },

  contact: {
    email: "[CONTACT_EMAIL_PLACEHOLDER]",
    phone: "[CONTACT_PHONE_PLACEHOLDER]",
    address: "Hyderabad, Telangana, India",
    social: { facebook: null, instagram: null, twitter: null, youtube: null, linkedin: null },
  },

  organiser: {
    name: "Propel Forge",
    tagline: "Building Ideas and Shaping the Future",
    motto: "Innovate • Integrate • Impact",
    description:
      "Propel Forge brings together strategy, business development, innovation, technology and large-scale event execution to conceptualise and deliver initiatives designed to create meaningful impact.",
  },

  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  disclaimer: {
    main: "Bhagavadgita Vishwa Mahotsav - 2027 is under development and coordination.",
    participation:
      "Countries, international delegations, dignitaries, spiritual leaders, Peethams, Mathas, institutions, performers, venues, sponsors, patrons, media partners and programme elements shall be considered confirmed only after formal acceptance, applicable permissions and official announcement.",
    financial:
      "Any donation, sponsorship, CSR contribution, international contribution or institutional partnership will be accepted and administered subject to applicable laws, regulations, statutory permissions, tax requirements and financial compliance.",
    dignitaries:
      "Invitations are proposed to be extended, subject to protocol, availability and confirmation. No dignitary should be considered confirmed unless officially announced by the organisers.",
    countries:
      "The final country, language and chapter allocations will be announced following confirmation of international delegations and institutional participation.",
  },
};

export const NAVIGATION = [
  { label: "Home", href: "/" },
  { label: "Vision", href: "/vision" },
  { label: "18 Countries", href: "/countries" },
  { label: "Global Journey", href: "/journey" },
  { label: "Programme", href: "/programme" },
  { label: "Patrons", href: "/patrons" },
  { label: "Partners", href: "/partners" },
  { label: "Participate", href: "/participate" },
  { label: "Media", href: "/media" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

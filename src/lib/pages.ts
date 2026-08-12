export const pages = {
  home: {
    file: "index.html",
    path: "/",
    title: "Revera Ceylon Journeys — Luxury Sri Lanka Travel",
    description: "Premium curated journeys through Sri Lanka, from ancient cities and tea country to wildlife parks and pristine coastlines.",
  },
  tours: {
    file: "tours.html",
    path: "/tours",
    title: "Luxury Sri Lanka Tours | Revera Ceylon Journeys",
    description: "Explore carefully curated luxury Sri Lanka tour packages from Revera Ceylon Journeys.",
  },
  destinations: {
    file: "destinations.html",
    path: "/destinations",
    title: "Sri Lanka Destinations | Revera Ceylon Journeys",
    description: "Discover Sri Lanka's cultural landmarks, tea highlands, wildlife parks and tropical coastline.",
  },
  about: {
    file: "about.html",
    path: "/about",
    title: "About Revera Ceylon Journeys",
    description: "Meet the Sri Lankan travel specialists behind Revera Ceylon Journeys and our approach to bespoke hospitality.",
  },
  contact: {
    file: "contact.html",
    path: "/contact",
    title: "Plan Your Sri Lanka Journey | Revera Ceylon Journeys",
    description: "Contact Revera Ceylon Journeys to begin planning a tailored Sri Lanka travel experience.",
  },
} as const;

export type PageKey = keyof typeof pages;

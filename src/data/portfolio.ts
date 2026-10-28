
export type PortfolioCategory =
  | "Event Management"
  | "KOL & Influencer"
  | "Talent & Model"
  | "Event Crew"
  | "Creative Agency"
  | "Wedding Organizer";

export type PortfolioProject = {
  id: number;
  title: string;
  slug: string;
  category: PortfolioCategory;
  image: string;
  description: string;
  year?: string;
  client?: string;
};

export const portfolioCategories = [
  "All Projects",
  "Event Management",
  "KOL & Influencer",
  "Talent & Model",
  "Event Crew",
  "Creative Agency",
  "Wedding Organizer",
] as const;

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 1,
    title: "Corporate Event Experience",
    slug: "corporate-event-experience",
    category: "Event Management",
    image: "/images/service-1.png",
    description:
      "A memorable corporate event brought to life through creative planning and seamless execution.",
  },
  {
    id: 2,
    title: "Brand Campaign",
    slug: "brand-campaign",
    category: "KOL & Influencer",
    image: "/images/service-2.png",
    description:
      "Connecting brands and audiences through meaningful collaborations.",
  },
  {
    id: 3,
    title: "Talent Production",
    slug: "talent-production",
    category: "Talent & Model",
    image: "/images/service-3.png",
    description:
      "Professional talent and model collaboration for creative productions.",
  },
  {
    id: 4,
    title: "Event Production Team",
    slug: "event-production-team",
    category: "Event Crew",
    image: "/images/service-4.png",
    description:
      "Reliable event teams supporting every stage of production.",
  },
  {
    id: 5,
    title: "Creative Campaign",
    slug: "creative-campaign",
    category: "Creative Agency",
    image: "/images/service-5.png",
    description:
      "Creative ideas transformed into impactful visual experiences.",
  },
  {
    id: 6,
    title: "Wedding Celebration",
    slug: "wedding-celebration",
    category: "Wedding Organizer",
    image: "/images/service-6.png",
    description:
      "Thoughtfully curated celebrations and memorable moments.",
  },
];

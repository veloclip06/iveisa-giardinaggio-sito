export type Service = {
  id: string;
  title: string;
  description: string;
  icon: string;
  badge?: string;
  visible: boolean;
};

export type GalleryItem = {
  id: string;
  serviceId: string;
  comune: string;
  label: string;
  before: string;
  after: string;
  visible: boolean;
};

export type Review = {
  id: string;
  author: string;
  comune: string;
  text: string;
  rating: 1 | 2 | 3 | 4 | 5;
  source: "google" | "diretta";
  visible: boolean;
};

export type FaqItem = {
  q: string;
  a: string;
};

export type SiteConfig = {
  name: string;
  tagline: string;
  legalName: string;
  piva: string;
  city: string;
  phone: string;
  whatsapp: string;
  email: string;
  waMessages: {
    generico: string;
    manutenzione: string;
    secondeCase: string;
  };
  flags: {
    showGallery: boolean;
    showReviews: boolean;
  };
  socials: string[];
};
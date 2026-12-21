import type { Locale } from "./site-config";

export const education: Record<Locale, { title: string; school: string; note: string }[]> = {
  en: [
    {
      title: "Bachelor's Degree in Software Engineering — Data Analysis specialisation",
      school: "Institute of Management and Entrepreneurship",
      note: "2024",
    },
    {
      title: "Higher National Diploma (HND) — Information Technology",
      school: "Institute of Management and Entrepreneurship",
      note: "2021",
    },
    {
      title: "Accounting and Finance — one-year programme",
      school: "Coursera",
      note: "Certificate obtained in 2025",
    },
    {
      title: "Microsoft Office Certification — Level 3",
      school: "CORE",
      note: "Office productivity tools",
    },
    {
      title: "GCE Advanced Level — Science",
      school: "GBHS Emana",
      note: "Chemistry · Mathematics · ICT",
    },
  ],
  fr: [
    {
      title: "Licence en génie logiciel — spécialisation en analyse de données",
      school: "Institute of Management and Entrepreneurship",
      note: "2024",
    },
    {
      title: "Higher National Diploma (HND) — Informatique / Technologies de l'information",
      school: "Institute of Management and Entrepreneurship",
      note: "2021",
    },
    {
      title: "Comptabilité et finance — programme d'un an",
      school: "Coursera",
      note: "Certificat obtenu en 2025",
    },
    {
      title: "Certification Microsoft Office — niveau 3",
      school: "CORE",
      note: "Outils bureautiques",
    },
    {
      title: "GCE Advanced Level — série scientifique",
      school: "GBHS Emana",
      note: "Chimie · Mathématiques · ICT",
    },
  ],
};

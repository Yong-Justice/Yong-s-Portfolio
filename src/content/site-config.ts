export const siteConfig = {
  name: "Yong Justice Animbom Numfor",
  professionalName: "Yong Justice Animbom Numfor",
  title: "IT & Digital Solutions Specialist",
  expandedTitle: "IT & Digital Solutions Specialist | Web & Android Applications, Technical Support, Data & Customer Operations",
  email: "yongjusticeanimbomnumfor@gmail.com",
  phone: "+237 659 15 47 37",
  secondaryPhone: "+237 675 15 02 37",
  whatsapp: "https://wa.me/237659154737",
  linkedin: "https://www.linkedin.com/in/yongjusticenumfor",
  github: "https://github.com/Yong-Justice",
  location: "Bafoussam, Cameroon",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://yong-justice.vercel.app",
  cv: {
    en: "/en/cv",
    fr: "/fr/cv",
  },
} as const;

export type Locale = "en" | "fr";
export const locales: Locale[] = ["en", "fr"];
export const isLocale = (value: string): value is Locale => locales.includes(value as Locale);

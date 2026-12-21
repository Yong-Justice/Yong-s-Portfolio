import type { Locale } from "./site-config";

export const profileCopy: Record<Locale, { intro: string; summary: string; principles: { title: string; text: string }[] }> = {
  en: {
    intro: "I work where technology, people and operations meet: building web and Android application foundations, supporting users, organising information, analysing data and improving practical workflows.",
    summary: "Yong Justice Animbom Numfor is an IT & Digital Solutions Specialist with experience across web application development, Android application foundations, technical support, bilingual customer service, KYC operations, data analysis and digitalisation. He develops practical digital products, translates operational needs into clear user journeys, helps users resolve technical and service problems, and documents limitations honestly. His customer-facing background brings a strong understanding of communication, follow-up, accuracy, confidentiality and service quality.",
    principles: [
      { title: "Understand", text: "Clarify the real workflow and user need before designing the screen." },
      { title: "Simplify", text: "Prefer clear information architecture and maintainable components." },
      { title: "Protect", text: "Treat confidentiality, permissions and traceability as product requirements." },
      { title: "Verify", text: "Separate live functionality from prototypes, simulated data and untested code." },
      { title: "Deliver", text: "Test across devices, document decisions and improve from feedback." },
    ],
  },
  fr: {
    intro: "Je travaille à la rencontre de la technologie, des utilisateurs et des opérations : développement de bases d'applications web et Android, assistance, organisation de l'information, analyse de données et amélioration des workflows.",
    summary: "Yong Justice Animbom Numfor est spécialiste IT & solutions numériques, avec une expérience en développement d'applications web, bases d'applications Android, support technique, service client bilingue, opérations KYC, analyse de données et digitalisation. Il conçoit des produits numériques pratiques, transforme les besoins opérationnels en parcours utilisateurs clairs, accompagne les utilisateurs dans la résolution des problèmes techniques et de service, et documente honnêtement les limites des projets. Son expérience client renforce sa maîtrise de la communication, du suivi, de la précision, de la confidentialité et de la qualité de service.",
    principles: [
      { title: "Comprendre", text: "Clarifier le workflow réel et le besoin avant de concevoir l'écran." },
      { title: "Simplifier", text: "Privilégier une architecture claire et des composants maintenables." },
      { title: "Protéger", text: "Traiter confidentialité, permissions et traçabilité comme exigences produit." },
      { title: "Vérifier", text: "Distinguer les fonctions disponibles des prototypes, données simulées et codes non testés." },
      { title: "Livrer", text: "Tester, documenter les décisions et améliorer grâce aux retours." },
    ],
  },
};

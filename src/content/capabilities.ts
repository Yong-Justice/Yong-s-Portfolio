import type { Locale } from "./site-config";

export const capabilities: Record<Locale, { index: string; name: string; description: string; evidence: string }[]> = {
  en: [
    { index: "01", name: "Web & Android application development", description: "Responsive web interfaces and application foundations using React, Next.js, TypeScript, Kotlin, Jetpack Compose, Tailwind CSS, and component-driven UI patterns.", evidence: "NexaCase · Arkiva · Formalio · DocuSafe · Areniq Gateway" },
    { index: "02", name: "IT & technical support", description: "User assistance, issue diagnosis, software and account support, installation guidance, incident follow-up, troubleshooting, and clear technical communication.", evidence: "First-line IT knowledge · User guidance" },
    { index: "03", name: "Customer service & KYC operations", description: "Bilingual customer support, onboarding follow-up, identity-document checks, PEP/sanctions/adverse-media screening, alert escalation, and transfer operations.", evidence: "One Transfer / TransferGratis · KYC and operations" },
    { index: "04", name: "Workflow & document management", description: "Case management, digital archiving, document classification, metadata, permissions, deadlines, traceability, and practical process improvement.", evidence: "NexaCase · Arkiva · DocuSafe" },
    { index: "05", name: "Data & reporting", description: "Excel, Python, Jupyter Notebook, data preparation, structured collection, dashboard design, cohort and retention analysis using synthetic datasets.", evidence: "FinFlow Insights · Orange Summer Challenge · Census" },
    { index: "06", name: "Digital product design & delivery", description: "Turning real workflows into clear user journeys, accessible interfaces, bilingual experiences, and maintainable product foundations.", evidence: "Formalio · KELENDO · MboaFix" },
    { index: "07", name: "Motion design", description: "Animated visual storytelling and short promotional content for digital services and products.", evidence: "Six motion-design videos" },
  ],
  fr: [
    { index: "01", name: "Développement d'applications web & Android", description: "Interfaces web responsives et bases applicatives avec React, Next.js, TypeScript, Kotlin, Jetpack Compose, Tailwind CSS et composants réutilisables.", evidence: "NexaCase · Arkiva · Formalio · DocuSafe · Areniq Gateway" },
    { index: "02", name: "IT & support technique", description: "Assistance utilisateur, diagnostic, support logiciel et comptes, aide à l'installation, suivi d'incidents, dépannage et communication technique claire.", evidence: "Connaissances IT de premier niveau · Accompagnement" },
    { index: "03", name: "Service client & opérations KYC", description: "Support client bilingue, suivi de l'onboarding, contrôle documentaire, filtrage PEP/sanctions/médias défavorables, escalade d'alertes et opérations de transfert.", evidence: "One Transfer / TransferGratis · KYC et opérations" },
    { index: "04", name: "Workflows & gestion documentaire", description: "Gestion de dossiers, archivage numérique, classement documentaire, métadonnées, permissions, échéances, traçabilité et amélioration des processus.", evidence: "NexaCase · Arkiva · DocuSafe" },
    { index: "05", name: "Données & reporting", description: "Excel, Python, Jupyter Notebook, préparation de données, collecte structurée, conception de tableaux de bord et analyse de cohortes/rétention sur données synthétiques.", evidence: "FinFlow Insights · Orange Summer Challenge · Recensement" },
    { index: "06", name: "Conception & réalisation de produits numériques", description: "Transformation des workflows en parcours clairs, interfaces accessibles, expériences bilingues et bases produit maintenables.", evidence: "Formalio · KELENDO · MboaFix" },
    { index: "07", name: "Motion design", description: "Narration visuelle animée et contenus promotionnels courts pour des services et produits numériques.", evidence: "Six vidéos motion design" },
  ],
};

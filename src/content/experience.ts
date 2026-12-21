import type { Locale } from "./site-config";

export type Experience = { period: string; role: string; organisation: string; location: string; points: string[] };

export const experience: Record<Locale, Experience[]> = {
  en: [
    {
      period: "May — Jun 2026",
      role: "Census Enumerator",
      organisation: "RGPH/RGAE — National Operations",
      location: "Bafoussam & West Region",
      points: [
        "Collected structured household data digitally, checked completeness and consistency, reported anomalies, and protected confidential information.",
        "Completed up to 17 household interviews in one day while working independently and maintaining data quality.",
      ],
    },
    {
      period: "Dec 2024 — May 2026",
      role: "Customer Service & Operations Officer — KYC / Compliance Scope",
      organisation: "TransferGratis",
      location: "Cameroon",
      points: [
        "Reviewed identity documents and supporting evidence, reconciled declared information with submitted records, and documented inconsistencies.",
        "Performed customer due-diligence checks, including PEP, sanctions and adverse-media screening; reviewed alerts and escalated cases requiring specialist assessment.",
        "Reviewed source-of-funds documents for higher-value transfers, followed beneficiary details and supporting documents, and requested additional information where necessary.",
        "Contributed to quality checks and operational reporting while handling approximately 50 files or customer requests per day, depending on activity.",
      ],
    },
    {
      period: "Oct 2024",
      role: "Volunteer Secretary",
      organisation: "Cameroon International Tech Summit",
      location: "Palais des Congrès, Yaoundé",
      points: [
        "Supported event administration and communication during a technology summit attended by more than 10,000 participants.",
        "Worked in an event environment involving technology and financial-service partners, including MTN, Ecobank, Ejara and PaySika.",
      ],
    },
    {
      period: "Aug 2022 — Feb 2024",
      role: "Customer Service Agent",
      organisation: "One Transfer / TransferGratis",
      location: "Yaoundé & remote",
      points: [
        "Supported customers in French and English by phone and messaging, answering account, KYC and money-transfer questions.",
        "Followed up with users who had difficulty completing registration or identity verification, explained the next steps and routed cases needing additional review.",
        "Maintained clear customer communication and followed service procedures through resolution.",
      ],
    },
    {
      period: "Oct 2021 — Jul 2022",
      role: "Administrative Secretary",
      organisation: "Private Organisation",
      location: "Yaoundé",
      points: [
        "Created, classified, updated and retrieved records, correspondence, registers and tracking sheets.",
        "Checked information accuracy and shared documents only with authorised recipients.",
      ],
    },
    {
      period: "Sep 2019 — Jun 2021",
      role: "Primary School Teacher",
      organisation: "GBPS Bamenjou",
      location: "Bamenjou",
      points: [
        "Planned lessons, managed groups, created learning materials, maintained records and explained information in an accessible way.",
      ],
    },
  ],
  fr: [
    {
      period: "mai — juin 2026",
      role: "Agent recenseur",
      organisation: "RGPH/RGAE — Opérations nationales",
      location: "Bafoussam et région de l'Ouest",
      points: [
        "Collecte numérique structurée des données des ménages, contrôle de cohérence, signalement d'anomalies et protection des informations confidentielles.",
        "Réalisation autonome de jusqu'à 17 entretiens ménages par jour, avec attention portée à la qualité des données.",
      ],
    },
    {
      period: "déc. 2024 — mai 2026",
      role: "Chargé de service client et opérations — périmètre KYC / conformité",
      organisation: "TransferGratis",
      location: "Cameroun",
      points: [
        "Vérification des pièces d'identité et justificatifs, rapprochement des informations déclarées et des documents fournis, et documentation des incohérences.",
        "Contrôles de vigilance client, notamment filtrage PEP, sanctions et médias défavorables ; examen des alertes et escalade des cas nécessitant une analyse spécialisée.",
        "Examen des justificatifs d'origine des fonds pour les transferts de montant élevé, suivi des bénéficiaires et autres pièces ; demandes d'informations complémentaires lorsque nécessaire.",
        "Participation aux contrôles qualité et au reporting opérationnel, avec environ 50 dossiers ou demandes clients traités par jour selon l'activité.",
      ],
    },
    {
      period: "oct. 2024",
      role: "Secrétaire bénévole",
      organisation: "Cameroon International Tech Summit",
      location: "Palais des Congrès, Yaoundé",
      points: [
        "Appui administratif et communication lors d'un sommet technologique ayant accueilli plus de 10 000 participants.",
        "Participation dans un environnement réunissant des partenaires technologiques et financiers, dont MTN, Ecobank, Ejara et PaySika.",
      ],
    },
    {
      period: "août 2022 — févr. 2024",
      role: "Agent de service client",
      organisation: "One Transfer / TransferGratis",
      location: "Yaoundé et à distance",
      points: [
        "Assistance des clients en français et en anglais par téléphone et messagerie pour les questions de compte, de KYC et de transfert d'argent.",
        "Suivi des utilisateurs rencontrant des difficultés d'inscription ou de vérification d'identité, explication des étapes suivantes et orientation des cas nécessitant un examen complémentaire.",
        "Communication claire avec les clients et respect des procédures de service jusqu'à la résolution.",
      ],
    },
    {
      period: "oct. 2021 — juil. 2022",
      role: "Secrétaire administratif",
      organisation: "Organisation privée",
      location: "Yaoundé",
      points: [
        "Création, classement, mise à jour et recherche de dossiers, correspondances, registres et tableaux de suivi.",
        "Contrôle de l'exactitude des informations et diffusion des documents aux seuls destinataires autorisés.",
      ],
    },
    {
      period: "sept. 2019 — juin 2021",
      role: "Enseignant du primaire",
      organisation: "GBPS Bamenjou",
      location: "Bamenjou",
      points: [
        "Planification des cours, gestion de groupes, création de supports, tenue de dossiers et explication accessible des informations.",
      ],
    },
  ],
};

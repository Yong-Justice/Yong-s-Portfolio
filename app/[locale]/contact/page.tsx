import type { Metadata } from "next";
import { ArrowUpRight, Github, Mail, MapPin, MessageCircle } from "lucide-react";
import { ContactWhatsAppForm } from "@/components/sections/contact-whatsapp-form";
import { isLocale, siteConfig } from "@/src/content/site-config";

export const metadata: Metadata = {
  title: "Contact — IT & Digital Solutions",
  description: "Contact Yong Justice Animbom Numfor about IT support, web and Android applications, customer support, operations, digitalisation, motion design or data opportunities.",
};

export default async function Contact({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "en";
  const fr = locale === "fr";

  return (
    <main id="main" className="page-shell page-top contact-page">
      <p className="eyebrow">{fr ? "CONTACT / SOLUTIONS NUMÉRIQUES" : "CONTACT / DIGITAL SOLUTIONS"}</p>
      <h1>{fr ? "Résolvons un problème utile ensemble." : "Let’s solve something useful together."}</h1>
      <p className="page-intro">{fr ? "Disponible pour des opportunités en support IT, applications web et Android, solutions numériques, assistance client, opérations, digitalisation et données." : "Available for IT support, web and Android applications, digital solutions, customer support, operations, digitalisation and data-focused opportunities."}</p>

      <div className="contact-grid">
        <a href={`mailto:${siteConfig.email}`}>
          <span><Mail /></span><small>Email</small><strong>{siteConfig.email}</strong><ArrowUpRight />
        </a>
        <a href={siteConfig.whatsapp} target="_blank" rel="noreferrer">
          <span><MessageCircle /></span><small>WhatsApp</small><strong>{siteConfig.phone}</strong><ArrowUpRight />
        </a>
        <a href={`tel:${siteConfig.secondaryPhone.replaceAll(" ","")}`}>
          <span><MessageCircle /></span><small>{fr ? "Téléphone secondaire" : "Additional phone"}</small><strong>{siteConfig.secondaryPhone}</strong><ArrowUpRight />
        </a>
        <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">
          <span>in</span><small>LinkedIn</small><strong>yongjusticenumfor</strong><ArrowUpRight />
        </a>
        <a href={siteConfig.github} target="_blank" rel="noreferrer">
          <span><Github /></span><small>GitHub</small><strong>github.com/Yong-Justice</strong><ArrowUpRight />
        </a>
        <div>
          <span><MapPin /></span><small>{fr ? "Localisation & mobilité" : "Location & mobility"}</small>
          <strong>{siteConfig.location}<br />{fr ? "À distance · Sur site · Mobilité" : "Remote · On-site · Relocation"}</strong>
        </div>
      </div>

      <aside className="contact-note">
        <span className="index">{fr ? "DOMAINES / 01" : "AREAS / 01"}</span>
        <p>{fr ? "Support IT, applications web et Android, solutions numériques, service client, opérations KYC, motion design, digitalisation, gestion documentaire, données et reporting." : "IT support, web and Android applications, digital solutions, customer service, KYC operations, motion design, digitalisation, document management, data and reporting."}</p>
      </aside>

      <ContactWhatsAppForm locale={locale} />
    </main>
  );
}

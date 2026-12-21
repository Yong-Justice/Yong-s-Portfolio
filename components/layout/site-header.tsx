"use client";

import { Ellipsis, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig, type Locale } from "@/src/content/site-config";

const anchors = {
  en: [{ id: "home", label: "Home" }, { id: "about", label: "About" }, { id: "skills", label: "Skills" }, { id: "experience", label: "Experience" }, { id: "work", label: "Work" }, { id: "motion", label: "Motion design" }, { id: "contact", label: "Contact" }],
  fr: [{ id: "home", label: "Accueil" }, { id: "about", label: "Profil" }, { id: "skills", label: "Compétences" }, { id: "experience", label: "Expérience" }, { id: "work", label: "Projets" }, { id: "motion", label: "Motion design" }, { id: "contact", label: "Contact" }],
};

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => setDark(document.documentElement.dataset.theme === "dark"), []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (pathname !== `/${locale}`) return;
    const sections = anchors[locale].map((item) => document.getElementById(item.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: "-25% 0px -65%" });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [locale, pathname]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  const otherLocale = locale === "en" ? "fr" : "en";
  const translatedPath = pathname.replace(/^\/(en|fr)/, `/${otherLocale}`);
  const pageActive = pathname.includes("/work") ? "work" : pathname.includes("/profile") || pathname.includes("/cv") ? "about" : pathname.includes("/contact") ? "contact" : active;
  const sectionHref = (id: string) => id === "work" ? `/${locale}/work` : `/${locale}#${id}`;
  const toggleTheme = () => { const next = !dark; setDark(next); document.documentElement.dataset.theme = next ? "dark" : "light"; localStorage.setItem("theme", next ? "dark" : "light"); };
  return (
    <header className="site-header">
      <a className="skip-link" href="#main">{locale === "fr" ? "Aller au contenu" : "Skip to content"}</a>
      <div className="header-inner">
        <Link className="wordmark editorial-wordmark" href={`/${locale}#home`} aria-label="Yong Justice Numfor home"><span>YJ</span><i />PORTFOLIO</Link>
        <nav className="desktop-nav editorial-nav" aria-label={locale === "fr" ? "Navigation principale" : "Primary navigation"}>{anchors[locale].map((item) => <Link data-active={pageActive === item.id} key={item.id} href={sectionHref(item.id)}>{item.label}</Link>)}</nav>
        <div className="header-actions">
          <Link className="cv-nav-link" href={`/${locale}/cv`}>{locale === "fr" ? "CV" : "CV"}</Link>
          <Link className="locale-link" href={translatedPath} hrefLang={otherLocale} aria-label={locale === "fr" ? "Passer en anglais / Switch to English" : "Switch to French / Passer en français"} title={locale === "fr" ? "Changer la langue / Change language" : "Change language / Changer la langue"}><span className={locale === "en" ? "is-current" : ""}>EN</span><span className="locale-divider">/</span><span className={locale === "fr" ? "is-current" : ""}>FR</span><span className="locale-hint">{locale === "fr" ? "LANGUE" : "LANGUAGE"}</span></Link>
          <button className="icon-button" onClick={toggleTheme} aria-label={dark ? (locale === "fr" ? "Utiliser le thème clair" : "Use light theme") : (locale === "fr" ? "Utiliser le thème sombre" : "Use dark theme")}>{dark ? <Sun size={17} /> : <Moon size={17} />}</button>
          <button className="icon-button menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? (locale === "fr" ? "Fermer le menu" : "Close menu") : (locale === "fr" ? "Ouvrir le menu" : "Open menu")} title={open ? (locale === "fr" ? "Fermer le menu" : "Close menu") : (locale === "fr" ? "Ouvrir le menu" : "Open menu")}>{open ? <X /> : <Ellipsis />}</button>
        </div>
      </div>
      {open && <div id="mobile-menu" className="mobile-sheet editorial-menu" role="dialog" aria-modal="true" aria-label={locale === "fr" ? "Navigation principale" : "Primary navigation"}><span className="index">NAV / {locale.toUpperCase()}</span><nav>{anchors[locale].map((item, i) => <Link key={item.id} href={sectionHref(item.id)} onClick={() => setOpen(false)}><span>0{i + 1}</span>{item.label}</Link>)}</nav><div className="mobile-menu-contact"><Link href={`/${locale}/cv`} onClick={() => setOpen(false)}>CV</Link><a href={`mailto:${siteConfig.email}`}>Email</a><a href={siteConfig.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a></div><p>{locale === "en" ? "Useful systems, clearly explained." : "Des systèmes utiles, clairement expliqués."}</p></div>}
    </header>
  );
}

import Link from "next/link";
import { siteConfig, type Locale } from "@/src/content/site-config";

export function SiteFooter({ locale }: { locale: Locale }) {
  return (
    <footer className="site-footer">
      <div>
        <span className="wordmark"><span>YJ</span><i />SYSTEMS</span>
        <p>{locale === "en" ? "IT support · Web & Android applications · Data · Motion design · Customer operations" : "Support IT · Applications web & Android · Données · Motion design · Opérations clients"}</p>
      </div>
      <div className="footer-links">
        <a href={`mailto:${siteConfig.email}`}>Email</a>
        <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={siteConfig.github} target="_blank" rel="noreferrer">GitHub</a>
        <Link href={`/${locale}/cv`}>CV</Link>
      </div>
      <p className="copyright">© {new Date().getFullYear()} Yong Justice Animbom Numfor</p>
    </footer>
  );
}

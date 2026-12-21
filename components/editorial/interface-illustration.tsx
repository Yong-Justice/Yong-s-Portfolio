import {
  BarChart3, CheckCircle2, Clock3, FileText, Gamepad2, MapPin,
  Search, ShieldCheck, Smartphone, Volume2, Wallet,
} from "lucide-react";

export type IllustrationType = "case" | "archive" | "exam" | "map" | "data" | "wallet" | "mobile" | "games";

export function InterfaceIllustration({ type, compact = false }: { type: IllustrationType; compact?: boolean }) {
  if (type === "case") return <div className={`interface-art case-art ${compact ? "compact" : ""}`} aria-label="Illustrative NexaCase dashboard using fictional data"><div className="mock-sidebar"><b>NC</b><i/><i/><i/><i/></div><div className="mock-main"><div className="mock-top"><span>NexaCase / dashboard</span><Search size={14}/></div><div className="metric-row"><div><small>Open cases</small><strong>24</strong></div><div><small>Due this week</small><strong>06</strong></div><div><small>Priority</small><strong>03</strong></div></div><div className="mock-list"><p><span>CASE—024</span> Contract review <b>Today</b></p><p><span>CASE—019</span> Client follow-up <b>Wed</b></p><p><span>CASE—016</span> Document check <b>Fri</b></p></div></div></div>;

  if (type === "archive") return <div className={`interface-art archive-art ${compact ? "compact" : ""}`} aria-label="Illustrative Arkiva document retrieval interface using fictional data"><div className="archive-head"><b>ARKIVA</b><span><Search size={13}/> Search records</span></div><div className="folder-tree"><small>LIBRARY</small><p>▾ Client files</p><p>　▸ 2026 records</p><p>　▸ Contracts</p><p>▸ Archive</p></div><div className="document-panel"><div className="doc-preview"><FileText/><span>PDF / 12 pages</span></div><div className="doc-meta"><small>RECORD—082</small><strong>Service agreement</strong><span>contract · verified</span><span>Retention / active</span></div></div></div>;

  if (type === "map") return <div className={`interface-art mboafix-art ${compact ? "compact" : ""}`} aria-label="Illustrative MboaFix community environmental-action map"><div className="mboafix-head"><b>MBOAFIX</b><span>Green map</span></div><div className="mboafix-map"><span className="map-route route-one"/><span className="map-route route-two"/><span className="map-pin pin-one"><MapPin size={20}/></span><span className="map-pin pin-two"><MapPin size={20}/></span><span className="map-pin pin-three"><MapPin size={20}/></span><div className="map-legend"><b>Community action</b><span><i/>Reported</span><span><i/>In progress</span><span><i/>Verified</span></div></div></div>;

  if (type === "data") return <div className={`interface-art data-art ${compact ? "compact" : ""}`} aria-label="Illustrative FinFlow Insights analytics dashboard using synthetic data">
    <div className="data-head"><div><small>FINFLOW / INSIGHTS</small><b>Activation overview</b></div><BarChart3 size={20}/></div>
    <div className="data-kpis"><div><small>First payment</small><strong>68.4%</strong><span>synthetic</span></div><div><small>D30 retention</small><strong>42.1%</strong><span>synthetic</span></div><div><small>Payment success</small><strong>94.8%</strong><span>synthetic</span></div></div>
    <div className="data-chart"><div className="chart-labels"><span>Activation</span><span>Illustrative trend</span></div><div className="data-bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="chart-axis"><span>W1</span><span>W2</span><span>W3</span><span>W4</span></div></div>
    <span className="data-foot">DEMO DATA / NOT REAL CUSTOMER METRICS</span>
  </div>;

  if (type === "wallet") return <div className={`interface-art wallet-art ${compact ? "compact" : ""}`} aria-label="Illustrative personal finance and business finance interface">
    <div className="wallet-head"><span><Wallet size={17}/> FINANCE / WORKSPACE</span><i>OVERVIEW</i></div>
    <div className="wallet-balance"><small>AVAILABLE BALANCE</small><strong>••••••</strong><span>Illustrative account</span></div>
    <div className="wallet-actions"><span><b>+</b> Income</span><span><b>−</b> Expense</span><span><b>↗</b> Report</span></div>
    <div className="wallet-records"><p><span>Income</span><b>Recorded</b></p><p><span>Expense</span><b>Reviewed</b></p><p><span>Reconciliation</span><b>Pending</b></p></div>
  </div>;

  if (type === "mobile") return <div className={`interface-art mobile-art ${compact ? "compact" : ""}`} aria-label="Illustrative Android application interface">
    <div className="phone-shell"><div className="phone-camera"/><div className="phone-screen">
      <div className="phone-status"><span>9:41</span><span>••• ▴ ▰</span></div>
      <div className="phone-brand"><span>YJ / APP</span><ShieldCheck size={17}/></div>
      <div className="phone-greeting"><small>GOOD MORNING</small><strong>Your workspace</strong></div>
      <div className="phone-card"><small>DOCUMENT VAULT</small><div><FileText/><span>My documents</span><b>08</b></div><div><ShieldCheck/><span>Security status</span><b>On</b></div></div>
      <div className="phone-list"><span>Recent activity</span><i/><i/><i/></div>
      <div className="phone-nav"><span>Home</span><span>Files</span><span>Profile</span></div>
    </div></div><div className="mobile-caption"><Smartphone size={16}/><span>ANDROID / MOBILE FIRST</span></div>
  </div>;

  if (type === "games") return <div className={`interface-art games-art ${compact ? "compact" : ""}`} aria-label="Illustrative online board game platform">
    <div className="games-head"><div><small>KING&apos;S LAND</small><b>Choose your table</b></div><Gamepad2 size={22}/></div>
    <div className="games-grid">
      <div className="game-tile"><span>♟</span><b>Chess</b><small>LIVE</small></div>
      <div className="game-tile"><span>◈</span><b>Check</b><small>LIVE</small></div>
      <div className="game-tile"><span>●</span><b>Pool</b><small>LIVE</small></div>
      <div className="game-tile"><span>▦</span><b>Draughts</b><small>LIVE</small></div>
    </div>
    <div className="games-footer"><CheckCircle2 size={14}/> Free play available</div>
  </div>;

  if (type === "exam") return <div className={`interface-art exam-art ${compact ? "compact" : ""}`} aria-label="Sanitized illustration of the private German examination preparation workflow"><div className="exam-head"><b>Deutsch practice</b><span><Clock3 size={13}/> 18:42</span></div><div className="exam-steps"><span className="active">Lesen</span><span>Hören</span><span>Schreiben</span><span>Sprechen</span></div><div className="exam-body"><small>MODULE / 02</small><h4>Information verstehen</h4><p>Choose the response that best matches the passage.</p><button><CheckCircle2 size={14}/> Antwort A</button><button><Volume2 size={14}/> Audio sequence</button></div></div>;

  return null;
}

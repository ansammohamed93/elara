import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/pages.css";

export default function Treatments() {
  const { t } = useLang();
  const tr = t.treatments;

  return (
    <div className="container page">
      <div className="pagehead">
        <p className="eyebrow">{tr.eyebrow}</p>
        <h1>{tr.title}</h1>
        <p>{tr.subtitle}</p>
      </div>

      <div style={{ marginBlockStart: "clamp(18px, 2.6vw, 30px)" }}>
        {tr.items.map((item, i) => (
          <Link key={item.slug} className="trow" to={"/treatments/" + item.slug}>
            <span className="trow__idx">{String(i + 1).padStart(2, "0")}</span>
            <span className="trow__name">{item.title}</span>
            <span className="trow__meta trow__meta--dur">{item.duration}</span>
            <span className="trow__meta">{item.price}</span>
            <span className="trow__go" aria-hidden="true">
              ←
            </span>
          </Link>
        ))}
      </div>

      <p style={{ marginBlockStart: 16, fontSize: "0.78rem", color: "var(--ink-faint)" }}>{tr.priceNote}</p>
    </div>
  );
}

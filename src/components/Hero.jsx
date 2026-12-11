import { Link } from "react-router-dom";
import ScrollStage from "../motion/ScrollStage.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { useCatalogue } from "../hooks/useTreatments.js";
import { site } from "../content/site.js";
import "../styles/hero.css";

const SHOTS = ["hero-1.jpg", "hero-2.jpg", "hero-3.jpg"];

export default function Hero() {
  const { t } = useLang();
  const h = t.hero;
  const items = useCatalogue(t);
  const ticker = [...items, ...items];

  return (
    <ScrollStage className="eh" height={320} label={h.title}>
      <div className="eh__grid">
        <div className="eh__panel">
          {SHOTS.map((src, i) => (
            <figure className={`eh__frame eh__frame--${i}`} key={src}>
              <img
                src={`${import.meta.env.BASE_URL}img/${src}`}
                alt=""
                fetchPriority={i === 0 ? "high" : "low"}
                decoding="async"
              />
              <figcaption>{h.shots[i]}</figcaption>
            </figure>
          ))}
        </div>

        <div className="eh__copy">
          <p className="eyebrow">{h.kicker}</p>
          <h1 className="eh__title">{h.title}</h1>
          <p className="eh__line">{h.line}</p>
          <div className="eh__actions">
            <Link className="btn btn--solid" to="/treatments">
              {h.cta}
            </Link>
            <a className="btn btn--ghost" href={site.whatsapp} target="_blank" rel="noreferrer">
              {h.cta2}
            </a>
          </div>
          <div className="eh__cue" aria-hidden="true">
            <i />
          </div>
        </div>
      </div>

      <div className="eh__ticker" aria-hidden="true">
        <div className="eh__ticker-run">
          {ticker.map((item, i) => (
            <span key={item.slug + i}>{item.name}</span>
          ))}
        </div>
      </div>
    </ScrollStage>
  );
}

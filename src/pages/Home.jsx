import { useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/home.css";

export default function Home() {
  const { t } = useLang();
  const h = t.hero;
  const items = t.treatments.items;
  const picks = items.slice(0, 5);
  const [slug, setSlug] = useState(picks[0].slug);
  const picked = picks.find((p) => p.slug === slug) || picks[0];

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">{h.badge}</p>
            <h1 className="hero__title">
              {h.title}
              <em>{h.titleAccent}</em>
            </h1>
            <p className="hero__text">{h.text}</p>

            <p className="visually-hidden" id="pick-label">
              {h.pickLabel}
            </p>
            <div className="hero__pick" role="group" aria-labelledby="pick-label">
              {picks.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  className="hero__pick-btn"
                  aria-pressed={item.slug === slug}
                  onClick={() => setSlug(item.slug)}
                >
                  {item.title}
                </button>
              ))}
            </div>

            <div className="hero__actions">
              <Link className="btn btn--solid" to="/contact">
                {h.primaryCta}
              </Link>
              <a className="link" href={t.site.whatsapp} target="_blank" rel="noopener noreferrer">
                {h.secondaryCta}
              </a>
            </div>
          </div>

          <div className="plan" key={picked.slug}>
            <p className="plan__title">{h.panelTitle}</p>
            <h2 className="plan__name">{picked.title}</h2>
            <ol className="plan__rows">
              <li>
                <span className="plan__num">1</span>
                <div>
                  <p className="plan__label">{h.rowSession}</p>
                  <p className="plan__text">{picked.text}</p>
                </div>
              </li>
              <li>
                <span className="plan__num">2</span>
                <div>
                  <p className="plan__label">{h.rowFacts}</p>
                  <p className="plan__text">{t.treatments.durationLabel} {picked.duration}</p>
                  <p className="plan__text">{t.treatments.priceLabel} {picked.price}</p>
                </div>
              </li>
              <li>
                <span className="plan__num">3</span>
                <div>
                  <p className="plan__label">{h.rowNext}</p>
                  <p className="plan__text">{h.nextLine}</p>
                </div>
              </li>
            </ol>
            <p className="plan__note">{h.planNote}</p>
          </div>
        </div>
      </section>

      <section className="container tindex">
        <div className="tindex__head">
          <h2 className="tindex__title">{t.treatments.eyebrow}</h2>
          <Link className="link" to="/treatments">
            {t.treatments.all}
          </Link>
        </div>
        {items.map((item, i) => (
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
      </section>
    </>
  );
}

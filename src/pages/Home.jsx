import { useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import Hero from "../components/Hero.jsx";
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
      <Hero picks={picks} slug={slug} setSlug={setSlug} />

      <section className="container lh-plan">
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

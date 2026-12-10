import { Link } from "react-router-dom";
import { useRef } from "react";
import { useLang } from "../hooks/useLang.jsx";
import { useTheme } from "../hooks/useTheme.jsx";
import HeroStage from "./HeroStage.jsx";
import "../styles/lh-hero.css";

// The home hero: skin is drawn in light on the stage as the page scrolls. The copy
// column keeps elara's own words, its treatment picker and its two actions.
export default function Hero({ picks, slug, setSlug }) {
  const { t, lang } = useLang();
  const { isDark } = useTheme();
  const h = t.hero;
  const sectionRef = useRef(null);

  return (
    <section className="lh-hero" ref={sectionRef}>
      <div className="lh-hero__sticky">
        <HeroStage sectionRef={sectionRef} dark={isDark} mirror={lang === "ar"} />

        <div className="lh-hero__copy">
          <div className="container lh-hero__copy-in">
            <p className="eyebrow">{h.badge}</p>

            <h1 className="lh-hero__title">
              {h.title}
              <em className="lh-hero__accent">{h.titleAccent}</em>
            </h1>

            <p className="lh-hero__text">{h.text}</p>

            <p className="visually-hidden" id="pick-label">
              {h.pickLabel}
            </p>
            <div className="lh-hero__pick" role="group" aria-labelledby="pick-label">
              {picks.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  className="lh-hero__pick-btn"
                  aria-pressed={item.slug === slug}
                  onClick={() => setSlug(item.slug)}
                >
                  {item.title}
                </button>
              ))}
            </div>

            <div className="lh-hero__actions">
              <Link className="btn btn--solid" to="/contact">
                {h.primaryCta}
              </Link>
              <a className="link" href={t.site.whatsapp} target="_blank" rel="noopener noreferrer">
                {h.secondaryCta}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

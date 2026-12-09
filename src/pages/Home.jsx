import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import Reveal from "../components/Reveal.jsx";
import DrawLine from "../components/DrawLine.jsx";
import SkinProfile from "../components/SkinProfile.jsx";
import { site } from "../content/site.js";
import "../styles/home.css";

export default function Home() {
  const { t } = useLang();
  const h = t.hero;
  const s = t.services;
  const a = t.about;
  const d = t.doctors;
  const r = t.testimonials;
  const b = t.booking;

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
            <span className="eyebrow">{h.badge}</span>
            <h1>
              {h.title}
              <span className="hero__accent">{h.titleAccent}</span>
            </h1>
            <p className="hero__text">{h.text}</p>
            <div className="hero__actions">
              <Link className="btn btn--primary" to="/booking">{h.primaryCta}</Link>
              <a className="btn btn--ghost" href={site.whatsapp} target="_blank" rel="noopener noreferrer">{h.secondaryCta}</a>
            </div>
          </div>

          <div className="hero__side">
            <div className="hero__card">
              <span className="hero__card-kicker">{h.cardTitle}</span>
              <p>{h.cardText}</p>
              <Link className="link-arrow" to="/booking">{t.common.book} <span aria-hidden="true">←</span></Link>
            </div>
            <dl className="hero__stats">
              {h.stats.map((st) => (
                <div key={st.label}>
                  <dt>{st.value}</dt>
                  <dd>{st.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section section--tint" id="lab">
        <div className="container">
          <Reveal className="page__head">
            <span className="eyebrow">{t.skinLab.eyebrow}</span>
            <h2>{t.skinLab.title}</h2>
            <p>{t.skinLab.subtitle}</p>
          </Reveal>
          <SkinProfile compact />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="page__head">
            <span className="eyebrow">{s.eyebrow}</span>
            <h2>{s.title}</h2>
            <p>{s.subtitle}</p>
            <DrawLine className="section__rule" />
          </Reveal>
          <ul className="svc-grid">
            {s.items.map((item) => (
              <li key={item.slug}>
                <Link className="svc-card" to={"/services/" + item.slug}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <div className="svc-card__meta">
                    <span>{s.durationLabel}: {item.duration}</span>
                    <strong>{s.priceLabel} {item.price}</strong>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container about">
          <Reveal className="about__copy">
            <span className="eyebrow">{a.eyebrow}</span>
            <h2>{a.title}</h2>
            <p>{a.text}</p>
          </Reveal>
          <ul className="about__features">
            {a.features.map((f) => (
              <li key={f.title}>
                <strong>{f.title}</strong>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="container">
          <dl className="statband">
            {a.stats.map((st) => (
              <div key={st.label}>
                <dt>{st.value}</dt>
                <dd>{st.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="page__head">
            <span className="eyebrow">{d.eyebrow}</span>
            <h2>{d.title}</h2>
            <p>{d.subtitle}</p>
          </Reveal>
          <ul className="docs">
            {d.items.map((doc) => (
              <li key={doc.name} className="doc">
                <span className="doc__initials" aria-hidden="true">{doc.initials}</span>
                <div>
                  <strong>{doc.name}</strong>
                  <span className="doc__role">{doc.role}</span>
                  <p>{doc.bio}</p>
                  <span className="doc__years">{d.yearsLabel}: {doc.years}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <Reveal className="page__head">
            <span className="eyebrow">{r.eyebrow}</span>
            <h2>{r.title}</h2>
            <p>{r.subtitle}</p>
            <span className="rating-note">{r.ratingText}</span>
          </Reveal>
          <ul className="quotes">
            {r.items.map((q) => (
              <li key={q.name} className="quote">
                <p>{q.quote}</p>
                <div className="quote__by">
                  <span className="quote__initials" aria-hidden="true">{q.initials}</span>
                  <span>{q.name}</span>
                  <em>{q.tag}</em>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="container band__inner">
          <div>
            <h2>{b.title}</h2>
            <p>{b.subtitle}</p>
          </div>
          <Link className="btn btn--onband" to="/booking">{b.form.submit}</Link>
        </div>
      </section>
    </>
  );
}

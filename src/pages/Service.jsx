import { Link, Navigate, useParams } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import Reveal from "../components/Reveal.jsx";
import DrawLine from "../components/DrawLine.jsx";
import { site } from "../content/site.js";
import "../styles/pages.css";

export default function Service() {
  const { slug } = useParams();
  const { t } = useLang();
  const s = t.services;
  const item = s.items.find((x) => x.slug === slug);

  usePageTitle(item ? item.title + " | " + t.common.name : null);
  if (!item) return <Navigate to="/services" replace />;

  const others = s.items.filter((x) => x.slug !== slug).slice(0, 3);
  const waHref = site.whatsapp + "?text=" + encodeURIComponent(t.booking.form.whatsappIntro + "\n- " + item.title);

  return (
    <section className="page">
      <div className="container">
        <Link to="/services" className="back">
          <span aria-hidden="true">→</span>
          {s.eyebrow}
        </Link>

        <Reveal className="page__head">
          <span className="eyebrow">{s.eyebrow}</span>
          <h1>{item.title}</h1>
          <p>{item.text}</p>
          <DrawLine className="section__rule" />
        </Reveal>

        <Reveal className="facts">
          <dl>
            <div>
              <dt>{s.durationLabel}</dt>
              <dd>{item.duration}</dd>
            </div>
            <div>
              <dt>{s.priceLabel}</dt>
              <dd dir="auto">{item.price}</dd>
            </div>
          </dl>
          <div className="facts__actions">
            <Link className="btn btn--primary" to="/booking">{t.common.book}</Link>
            <a className="btn btn--ghost" href={waHref} target="_blank" rel="noopener noreferrer">{t.common.whatsapp}</a>
          </div>
        </Reveal>

        <Reveal className="page__body">
          <h2>{s.title}</h2>
          <p>{s.subtitle}</p>
        </Reveal>

        <Reveal className="page__foot">
          <h2>{t.nav.services}</h2>
          <ul className="linklist">
            {others.map((o) => (
              <li key={o.slug}>
                <Link to={"/services/" + o.slug}>
                  <span>{o.title}</span>
                  <strong dir="auto">{o.price}</strong>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

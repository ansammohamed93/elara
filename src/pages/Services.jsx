import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import Reveal from "../components/Reveal.jsx";
import DrawLine from "../components/DrawLine.jsx";
import "../styles/pages.css";

export default function Services() {
  const { t } = useLang();
  const s = t.services;

  return (
    <section className="page">
      <div className="container">
        <Reveal className="page__head">
          <span className="eyebrow">{s.eyebrow}</span>
          <h1>{s.title}</h1>
          <p>{s.subtitle}</p>
          <DrawLine className="section__rule" />
        </Reveal>

        <ul className="svc-list">
          {s.items.map((item) => (
            <li key={item.slug}>
              <Link className="svc-row" to={"/services/" + item.slug}>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
                <div className="svc-row__meta">
                  <span>{s.durationLabel}: {item.duration}</span>
                  <strong>{s.priceLabel} {item.price}</strong>
                  <span className="svc-row__more" aria-hidden="true">←</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <Reveal className="page__foot">
          <p>{t.skinLab.note}</p>
          <Link className="btn btn--primary" to="/skin-lab">{t.skinLab.eyebrow}</Link>
        </Reveal>
      </div>
    </section>
  );
}

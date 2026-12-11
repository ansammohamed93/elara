import { Link, useParams } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { useCatalogue, money } from "../hooks/useTreatments.js";
import { usePageTitle } from "../hooks/usePageTitle.js";
import Photo from "../components/Photo.jsx";
import { site } from "../content/site.js";
import "../styles/pages.css";

export default function Treatment() {
  const { slug } = useParams();
  const { t } = useLang();
  const items = useCatalogue(t);
  const item = items.find((i) => i.slug === slug);
  const p = t.pages.treatment;
  usePageTitle(item ? item.name : p.title);

  if (!item) {
    return (
      <div className="page">
        <div className="container">
          <header className="pagehead">
            <h1 className="h2">{p.title}</h1>
            <Link className="back" to="/treatments">{t.common.back}</Link>
          </header>
        </div>
      </div>
    );
  }

  const others = items.filter((i) => i.slug !== item.slug).slice(0, 3);

  return (
    <div className="page tdetail">
      <div className="tdetail__hero">
        <Photo name={item.img} eager />
      </div>

      <div className="container tdetail__grid">
        <div className="tdetail__lead">
          <p className="eyebrow">{item.type}</p>
          <h1 className="h2">{item.name}</h1>
          <p className="lead">{item.text}</p>
          <div className="tdetail__actions">
            <a className="btn btn--solid" href={site.whatsapp} target="_blank" rel="noreferrer">{p.cta}</a>
            <Link className="link" to="/treatments">{t.treatments.all}</Link>
          </div>
        </div>

        <dl className="tdetail__facts">
          <div>
            <dt>{p.price}</dt>
            <dd>{money(item.price, t.common.currency)}</dd>
          </div>
          <div>
            <dt>{p.minutes}</dt>
            <dd>{item.minutes} {t.common.minutes}</dd>
          </div>
          <div>
            <dt>{p.sessions}</dt>
            <dd>{item.sessions}</dd>
          </div>
        </dl>
      </div>

      <section className="section section--tight">
        <div className="container">
          <h2 className="h2">{t.session.title}</h2>
          <ol className="steps">
            {t.session.steps.map((step, i) => (
              <li className="step" key={step.title}>
                <span className="step__num">{String(i + 1).padStart(2, "0")}</span>
                <p className="step__title">{step.title}</p>
                <p className="step__text">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <h2 className="h2">{t.aftercare.title}</h2>
          <ol className="steps steps--after">
            {t.aftercare.items.map((a, i) => (
              <li className="step" key={a.title}>
                <span className="step__num">{String(i + 1).padStart(2, "0")}</span>
                <p className="step__title">{a.title}</p>
                <p className="step__text">{a.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <h2 className="h2">{p.others}</h2>
          <div className="others">
            {others.map((o) => (
              <Link className="other" key={o.slug} to={`/treatments/${o.slug}`}>
                <Photo name={o.img} />
                <span className="other__name">{o.name}</span>
                <span className="other__meta">{money(o.price, t.common.currency)}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

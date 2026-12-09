import { useLang } from "../hooks/useLang.jsx";
import Reveal from "../components/Reveal.jsx";
import DrawLine from "../components/DrawLine.jsx";
import { site } from "../content/site.js";
import "../styles/pages.css";

export default function Contact() {
  const { t } = useLang();
  const c = t.contact;

  return (
    <section className="page">
      <div className="container">
        <Reveal className="page__head">
          <span className="eyebrow">{c.eyebrow}</span>
          <h1>{c.title}</h1>
          <DrawLine className="section__rule" />
        </Reveal>

        <div className="contact">
          <dl className="contact__list">
            <div>
              <dt>{c.addressTitle}</dt>
              <dd>{site.address}</dd>
            </div>
            <div>
              <dt>{c.phoneTitle}</dt>
              <dd><a href={site.phoneHref} dir="ltr">{site.phone}</a></dd>
            </div>
            <div>
              <dt>{c.whatsappTitle}</dt>
              <dd><a href={site.whatsapp} target="_blank" rel="noopener noreferrer">{c.whatsappText}</a></dd>
            </div>
            <div>
              <dt>{c.hoursTitle}</dt>
              <dd>
                <ul className="hours">
                  {c.hours.map((h) => (
                    <li key={h.days}><span>{h.days}</span><strong dir="auto">{h.time}</strong></li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>

          <div className="contact__map">
            <a className="btn btn--primary" href={site.map} target="_blank" rel="noopener noreferrer">{c.mapCta}</a>
            <p>{c.mapLabel}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

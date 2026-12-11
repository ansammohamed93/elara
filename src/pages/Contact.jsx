import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import Contacts from "../components/Contacts.jsx";
import { site } from "../content/site.js";
import "../styles/pages.css";

export default function Contact() {
  const { t } = useLang();
  const c = t.pages.contact;
  usePageTitle(c.title);

  return (
    <div className="page">
      <header className="pagehead container">
        <p className="eyebrow">{t.booking.eyebrow}</p>
        <h1 className="h2">{c.title}</h1>
        <p className="lead">{c.lead}</p>
      </header>

      <section className="section section--tight">
        <div className="container contact__grid">
          <div className="contact__block">
            <p className="hours__title">{t.contact.hoursTitle}</p>
            {t.contact.hours.map((h) => (
              <p className="hours__row" key={h.days}>
                <span>{h.days}</span>
                <span>{h.time}</span>
              </p>
            ))}
          </div>
          <div className="contact__block">
            <p className="hours__title">{t.common.whatsapp}</p>
            <div className="contact__actions">
              <Contacts />
            </div>
            <p className="doctor__text">{site.address}</p>
            <a className="link" href={`https://maps.google.com/?q=${encodeURIComponent(site.mapQuery)}`} target="_blank" rel="noreferrer">
              {c.map}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

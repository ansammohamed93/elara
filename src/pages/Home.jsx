import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { useCatalogue, money } from "../hooks/useTreatments.js";
import Hero from "../components/Hero.jsx";
import SkinLab from "../components/SkinLab.jsx";
import Photo from "../components/Photo.jsx";
import Reveal from "../components/Reveal.jsx";
import { site } from "../content/site.js";
import "../styles/home.css";

export default function Home() {
  const { t } = useLang();
  const items = useCatalogue(t);

  return (
    <>
      <Hero />

      <section className="section lab-sec">
        <div className="container">
          <Reveal className="sec-head">
            <p className="eyebrow">{t.skinlab.eyebrow}</p>
            <h2 className="h2">{t.skinlab.title}</h2>
          </Reveal>
          <SkinLab />
        </div>
      </section>

      <section className="section tindex">
        <div className="container">
          <div className="tindex__head">
            <h2 className="tindex__title">{t.treatments.eyebrow}</h2>
            <Link className="link" to="/treatments">{t.treatments.all}</Link>
          </div>
          {items.map((item, i) => (
            <Link key={item.slug} className="trow" to={`/treatments/${item.slug}`}>
              <span className="trow__idx">{String(i + 1).padStart(2, "0")}</span>
              <span className="trow__name">{item.name}</span>
              <span className="trow__meta trow__meta--dur">{item.minutes} {t.common.minutes}</span>
              <span className="trow__meta">{money(item.price, t.common.currency)}</span>
              <span className="trow__go" aria-hidden="true">←</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="sec-head">
            <p className="eyebrow">{t.concerns.eyebrow}</p>
            <h2 className="h2">{t.concerns.title}</h2>
          </Reveal>
          <div className="concerns">
            {t.concerns.items.map((c, i) => (
              <Reveal className="concern" key={c.key} delay={i * 80}>
                <Photo name={c.img} />
                <p className="concern__name">{c.name}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="sec-head">
            <p className="eyebrow">{t.session.eyebrow}</p>
            <h2 className="h2">{t.session.title}</h2>
          </Reveal>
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

      <section className="section space">
        <div className="container">
          <Reveal className="sec-head">
            <p className="eyebrow">{t.space.eyebrow}</p>
            <h2 className="h2">{t.space.title}</h2>
          </Reveal>
          <div className="space__grid">
            {t.space.items.map((name, i) => (
              <Reveal className={`space__item space__item--${i}`} key={name} delay={i * 90}>
                <Photo name={name} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="statement">
        <div className="container">
          <p className="statement__text">{t.statement.text}</p>
          <p className="statement__sub">{t.statement.sub}</p>
        </div>
      </section>

      <section className="section doctor-sec">
        <div className="container doctor">
          <Reveal className="doctor__photo">
            <Photo name="doctor.jpg" />
          </Reveal>
          <Reveal className="doctor__body" delay={90}>
            <p className="eyebrow">{t.doctor.eyebrow}</p>
            <h2 className="h2">{t.doctor.name}</h2>
            <p className="doctor__role">{t.doctor.role}</p>
            <p className="doctor__text">{t.doctor.text}</p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="sec-head">
            <p className="eyebrow">{t.aftercare.eyebrow}</p>
            <h2 className="h2">{t.aftercare.title}</h2>
          </Reveal>
          <ol className="steps steps--after">
            {t.aftercare.items.map((item, i) => (
              <li className="step" key={item.title}>
                <span className="step__num">{String(i + 1).padStart(2, "0")}</span>
                <p className="step__title">{item.title}</p>
                <p className="step__text">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section voices">
        <div className="container">
          <Reveal className="sec-head">
            <p className="eyebrow">{t.voices.eyebrow}</p>
            <h2 className="h2">{t.voices.title}</h2>
          </Reveal>
          <div className="voices__grid">
            {t.voices.items.map((v, i) => (
              <Reveal className="voice" key={v.name} delay={i * 80}>
                <p className="voice__quote">{v.quote}</p>
                <div className="voice__who">
                  <Photo name={v.img} />
                  <div>
                    <p className="voice__name">{v.name}</p>
                    <p className="voice__role">{v.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section booking">
        <div className="container booking__inner">
          <div>
            <p className="eyebrow">{t.booking.eyebrow}</p>
            <h2 className="h2">{t.booking.title}</h2>
            <p className="booking__text">{t.booking.text}</p>
            <div className="booking__actions">
              <a className="btn btn--solid" href={site.whatsapp} target="_blank" rel="noreferrer">{t.booking.cta}</a>
              <a className="btn btn--ghost" href={site.phoneHref}>{t.common.call}</a>
            </div>
          </div>
          <div className="hours">
            <p className="hours__title">{t.contact.hoursTitle}</p>
            {t.contact.hours.map((h) => (
              <p className="hours__row" key={h.days}>
                <span>{h.days}</span>
                <span>{h.time}</span>
              </p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

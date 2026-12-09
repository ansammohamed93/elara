import { useLang } from "../hooks/useLang.jsx";
import "../styles/pages.css";

export default function About() {
  const { t } = useLang();
  const a = t.about;
  const d = t.doctors;

  return (
    <div className="container page">
      <div className="pagehead">
        <p className="eyebrow">{a.eyebrow}</p>
        <h1>{a.title}</h1>
      </div>

      <div className="about__grid">
        <p className="about__text">{a.text}</p>
        <ul className="features">
          {a.features.map((f) => (
            <li key={f.title}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <section className="section">
        <div className="section__head">
          <div>
            <p className="eyebrow">{d.eyebrow}</p>
            <h2 style={{ marginBlockStart: 8 }}>{d.title}</h2>
          </div>
          <p style={{ fontSize: "0.84rem", color: "var(--ink-soft)", maxWidth: "22rem" }}>{d.subtitle}</p>
        </div>

        <div className="doctors">
          {d.items.map((doc) => (
            <article key={doc.name} className="doctor">
              <div className="doctor__top">
                <span className="doctor__initials" aria-hidden="true">
                  {doc.initials}
                </span>
                <div>
                  <h3>{doc.name}</h3>
                  <p className="doctor__role">{doc.role}</p>
                </div>
              </div>
              <p className="doctor__bio">{doc.bio}</p>
              <p className="doctor__years">
                {d.yearsLabel}: {doc.years}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

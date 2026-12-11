import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import Photo from "../components/Photo.jsx";
import "../styles/pages.css";

export default function About() {
  const { t } = useLang();
  const a = t.pages.about;
  usePageTitle(a.title);

  return (
    <div className="page">
      <header className="pagehead container">
        <p className="eyebrow">{t.doctor.eyebrow}</p>
        <h1 className="h2">{a.title}</h1>
        <p className="lead">{a.lead}</p>
      </header>

      <section className="section section--tight">
        <div className="container doctor">
          <div className="doctor__photo">
            <Photo name="doctor.jpg" eager />
          </div>
          <div className="doctor__body">
            <h2 className="h2">{t.doctor.name}</h2>
            <p className="doctor__role">{t.doctor.role}</p>
            <p className="doctor__text">{t.doctor.text}</p>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container about__grid">
          <div className="about__text">
            <p>{a.p1}</p>
            <p>{a.p2}</p>
          </div>
          <ul className="features">
            {a.principles.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

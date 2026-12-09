import { useLang } from "../hooks/useLang.jsx";
import Reveal from "../components/Reveal.jsx";
import DrawLine from "../components/DrawLine.jsx";
import SkinProfile from "../components/SkinProfile.jsx";
import "../styles/pages.css";

export default function SkinLab() {
  const { t } = useLang();
  const lab = t.skinLab;

  return (
    <section className="page">
      <div className="container">
        <Reveal className="page__head">
          <span className="eyebrow">{lab.eyebrow}</span>
          <h1>{lab.title}</h1>
          <p>{lab.subtitle}</p>
          <DrawLine className="section__rule" />
          <span className="page__hint">{lab.hint}</span>
        </Reveal>
        <SkinProfile />
      </div>
    </section>
  );
}

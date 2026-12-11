import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import SkinLabPanel from "../components/SkinLab.jsx";
import "../styles/pages.css";

export default function SkinLab() {
  const { t } = useLang();
  usePageTitle(t.pages.skinlab.title);
  return (
    <div className="page">
      <div className="container">
        <header className="pagehead">
          <p className="eyebrow">{t.skinlab.eyebrow}</p>
          <h1 className="h2">{t.pages.skinlab.title}</h1>
          <p className="lead">{t.pages.skinlab.lead}</p>
        </header>
      </div>
      <section className="section section--tight">
        <div className="container">
          <SkinLabPanel />
        </div>
      </section>
    </div>
  );
}

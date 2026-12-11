import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { useCatalogue, money } from "../hooks/useTreatments.js";
import { usePageTitle } from "../hooks/usePageTitle.js";
import Photo from "../components/Photo.jsx";
import "../styles/pages.css";

export default function Treatments() {
  const { t } = useLang();
  const items = useCatalogue(t);
  usePageTitle(t.pages.treatments.title);

  return (
    <div className="page">
      <header className="pagehead container">
        <p className="eyebrow">{t.treatments.eyebrow}</p>
        <h1 className="h2">{t.pages.treatments.title}</h1>
        <p className="lead">{t.pages.treatments.lead}</p>
      </header>

      <section className="section section--tight">
        <div className="container">
          {items.map((item, i) => (
            <Link key={item.slug} className="trow" to={"/treatments/" + item.slug}>
              <span className="trow__idx">{String(i + 1).padStart(2, "0")}</span>
              <span className="trow__name">{item.name}</span>
              <span className="trow__meta trow__meta--dur">{item.minutes} {t.common.minutes}</span>
              <span className="trow__meta">{money(item.price, t.common.currency)}</span>
              <span className="trow__go" aria-hidden="true">←</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="others">
            {items.slice(0, 3).map((item) => (
              <Link className="other" key={item.slug} to={`/treatments/${item.slug}`}>
                <Photo name={item.img} />
                <span className="other__name">{item.name}</span>
                <span className="other__meta">{item.type}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

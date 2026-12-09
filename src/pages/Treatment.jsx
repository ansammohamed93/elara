import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import Contacts from "../components/Contacts.jsx";
import "../styles/pages.css";

export default function Treatment() {
  const { slug } = useParams();
  const { t, setPageTitle } = useLang();
  const tr = t.treatments;
  const item = tr.items.find((x) => x.slug === slug);
  const title = item ? item.title : tr.eyebrow;

  useEffect(() => {
    setPageTitle(item ? item.title + " | " + t.common.clinicName : null);
    return () => setPageTitle(null);
  }, [item, setPageTitle, t.common.clinicName]);

  if (!item) {
    return (
      <div className="container page">
        <div className="pagehead">
          <h1>{tr.eyebrow}</h1>
        </div>
        <p style={{ marginBlockStart: 18 }}>
          <Link className="back" to="/treatments">
            {tr.backTo}
          </Link>
        </p>
      </div>
    );
  }

  const others = tr.items.filter((x) => x.slug !== item.slug).slice(0, 4);

  return (
    <div className="container page">
      <Link className="back" to="/treatments">
        {tr.backTo}
      </Link>

      <div className="pagehead" style={{ borderBlockEnd: 0, paddingBlockEnd: 0 }}>
        <h1>{title}</h1>
      </div>

      <div className="tdetail__grid">
        <div>
          <p className="tdetail__lead">{item.text}</p>
          <div className="tdetail__next">
            <p className="eyebrow">{t.hero.rowNext}</p>
            <p style={{ marginBlockStart: 10 }}>{t.hero.nextLine}</p>
            <div className="tdetail__actions">
              <Link className="btn btn--solid" to="/contact">
                {t.common.book}
              </Link>
              <Contacts />
            </div>
          </div>
        </div>

        <dl className="tdetail__facts">
          <div>
            <dt>{tr.durationLabel}</dt>
            <dd>{item.duration}</dd>
          </div>
          <div>
            <dt>{tr.priceLabel}</dt>
            <dd>{item.price}</dd>
          </div>
          <div>
            <dt>{t.hero.rowNext}</dt>
            <dd>{t.common.book}</dd>
          </div>
        </dl>
      </div>

      <section className="section">
        <div className="section__head">
          <h2>{tr.otherTitle}</h2>
          <Link className="link" to="/treatments">
            {tr.all}
          </Link>
        </div>
        {others.map((other, i) => (
          <Link key={other.slug} className="trow" to={"/treatments/" + other.slug}>
            <span className="trow__idx">{String(i + 1).padStart(2, "0")}</span>
            <span className="trow__name">{other.title}</span>
            <span className="trow__meta trow__meta--dur">{other.duration}</span>
            <span className="trow__meta">{other.price}</span>
            <span className="trow__go" aria-hidden="true">
              ←
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}

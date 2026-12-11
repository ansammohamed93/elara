import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import Photo from "../components/Photo.jsx";
import "../styles/pages.css";

export default function Reviews() {
  const { t } = useLang();
  usePageTitle(t.voices.title);

  return (
    <div className="page">
      <header className="pagehead container">
        <p className="eyebrow">{t.voices.eyebrow}</p>
        <h1 className="h2">{t.voices.title}</h1>
      </header>

      <section className="section section--tight">
        <div className="container voices__grid">
          {t.voices.items.map((v) => (
            <article className="voice" key={v.name}>
              <p className="voice__quote">{v.quote}</p>
              <div className="voice__who">
                <Photo name={v.img} />
                <div>
                  <p className="voice__name">{v.name}</p>
                  <p className="voice__role">{v.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import DemoNotice from "./DemoNotice.jsx";
import "../styles/footer.css";

export default function Footer() {
  const { t, isAr } = useLang();
  const f = t.footer;
  const site = t.site;
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__col footer__col--brand">
            <span className="footer__brand">{isAr ? t.common.name : t.common.nameEn}</span>
            <p>{f.about}</p>
          </div>

          <div className="footer__col">
            <h3>{f.linksTitle}</h3>
            <ul>
              <li><Link to="/services">{t.nav.services}</Link></li>
              <li><Link to="/skin-lab">{t.nav.skinLab}</Link></li>
              <li><Link to="/booking">{t.nav.booking}</Link></li>
              <li><Link to="/contact">{t.nav.contact}</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h3>{f.contactTitle}</h3>
            <ul>
              <li><span>{site.address}</span></li>
              <li><a href={site.phoneHref} dir="ltr">{site.phone}</a></li>
              <li><a href={"mailto:" + site.email}>{site.email}</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h3>{f.hoursTitle}</h3>
            <ul>
              {t.contact.hours.map((h) => (
                <li key={h.days}>
                  <span>{h.days}</span>
                  <strong dir="auto">{h.time}</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} {isAr ? t.common.name : t.common.nameEn}. {f.rights}</span>
          <span>{f.credit.replace("{name}", site.credit)}</span>
        </div>
      </div>
      <DemoNotice />
    </footer>
  );
}

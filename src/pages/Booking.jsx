import { useMemo, useState } from "react";
import { useLang } from "../hooks/useLang.jsx";
import Reveal from "../components/Reveal.jsx";
import DrawLine from "../components/DrawLine.jsx";
import { site } from "../content/site.js";
import "../styles/pages.css";

// الحجز بيتبعت على واتساب، مفيش سيرفر ومفيش API.
export default function Booking() {
  const { t } = useLang();
  const b = t.booking;
  const f = b.form;
  const [form, setForm] = useState({ name: "", phone: "", service: "", date: "", time: "", notes: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => setForm((v) => ({ ...v, [k]: e.target.value }));

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 3) next.name = f.nameShort;
    if (!/^01[0-9]{9}$/.test(form.phone.trim())) next.phone = f.phoneInvalid;
    if (!form.service) next.service = f.required;
    if (form.date) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (new Date(form.date) < today) next.date = f.datePast;
    }
    return next;
  };

  const summary = useMemo(
    () =>
      [
        `${f.summaryName}: ${form.name}`,
        `${f.summaryPhone}: ${form.phone}`,
        `${f.summaryService}: ${form.service}`,
        form.date ? `${f.summaryDate}: ${form.date}` : null,
        form.time ? `${f.summaryTime}: ${form.time}` : null,
        form.notes ? `${f.summaryNotes}: ${form.notes}` : null,
      ].filter(Boolean).join("\n"),
    [form, f]
  );

  const waHref = site.whatsapp + "?text=" + encodeURIComponent(f.whatsappIntro + "\n" + summary);

  const submit = (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) return;
    setSent(true);
  };

  return (
    <section className="page">
      <div className="container">
        <Reveal className="page__head">
          <span className="eyebrow">{b.eyebrow}</span>
          <h1>{b.title}</h1>
          <p>{b.subtitle}</p>
          <DrawLine className="section__rule" />
        </Reveal>

        <div className="booking">
          <div className="booking__form">
            {sent ? (
              <div className="booking__done" role="status">
                <h2>{f.successTitle}</h2>
                <p>{f.successText}</p>
                <pre dir="auto">{summary}</pre>
                <div className="booking__done-actions">
                  <a className="btn btn--primary" href={waHref} target="_blank" rel="noopener noreferrer">{f.successWhatsapp}</a>
                  <button type="button" className="btn btn--ghost" onClick={() => { setSent(false); setForm({ name: "", phone: "", service: "", date: "", time: "", notes: "" }); }}>
                    {f.successReset}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="field">
                  <label htmlFor="bk-name">{f.name}</label>
                  <input id="bk-name" value={form.name} onChange={set("name")} placeholder={f.namePlaceholder} aria-invalid={!!errors.name} />
                  {errors.name ? <span className="field__error">{errors.name}</span> : null}
                </div>
                <div className="field">
                  <label htmlFor="bk-phone">{f.phone}</label>
                  <input id="bk-phone" value={form.phone} onChange={set("phone")} placeholder={f.phonePlaceholder} inputMode="tel" dir="ltr" aria-invalid={!!errors.phone} />
                  {errors.phone ? <span className="field__error">{errors.phone}</span> : null}
                </div>
                <div className="field">
                  <label htmlFor="bk-service">{f.service}</label>
                  <select id="bk-service" value={form.service} onChange={set("service")} aria-invalid={!!errors.service}>
                    <option value="">{f.servicePlaceholder}</option>
                    {t.services.items.map((s) => (
                      <option key={s.slug} value={s.title}>{s.title}</option>
                    ))}
                  </select>
                  {errors.service ? <span className="field__error">{errors.service}</span> : null}
                </div>
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="bk-date">{f.date}</label>
                    <input id="bk-date" type="date" value={form.date} onChange={set("date")} aria-invalid={!!errors.date} />
                    {errors.date ? <span className="field__error">{errors.date}</span> : null}
                  </div>
                  <div className="field">
                    <label htmlFor="bk-time">{f.time}</label>
                    <select id="bk-time" value={form.time} onChange={set("time")}>
                      <option value="">{f.timePlaceholder}</option>
                      {f.times.map((tm) => (
                        <option key={tm} value={tm}>{tm}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="bk-notes">{f.notes}</label>
                  <textarea id="bk-notes" rows="3" value={form.notes} onChange={set("notes")} placeholder={f.notesPlaceholder} />
                </div>
                <button className="btn btn--primary" type="submit">{f.submit}</button>
              </form>
            )}
          </div>

          <aside className="booking__aside">
            <h2>{b.asideTitle}</h2>
            <p>{b.asideText}</p>
            <a className="btn btn--ghost" href={site.whatsapp} target="_blank" rel="noopener noreferrer">{t.common.whatsapp}</a>
            <ol className="booking__steps">
              {b.steps.map((step, i) => (
                <li key={i}><span>{String(i + 1).padStart(2, "0")}</span><p>{typeof step === "string" ? step : step.text || step.title}</p></li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}

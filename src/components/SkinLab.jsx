import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { useCatalogue, money } from "../hooks/useTreatments.js";

// Three dials, one answer. The site's own idea: a skin clinic's front door is a
// question about your skin, not a price list.
export default function SkinLab({ compact = false }) {
  const { t } = useLang();
  const s = t.skinlab;
  const items = useCatalogue(t);
  const [dryness, setDryness] = useState(45);
  const [sensitivity, setSensitivity] = useState(35);
  const [concern, setConcern] = useState("acne");

  const pick = useMemo(() => {
    const score = {
      laser: (concern === "hair" ? 60 : 0) - sensitivity * 0.2,
      hydrafacial: dryness * 0.8 + 10,
      microneedling: (concern === "aging" ? 55 : 10) - sensitivity * 0.3,
      peel: (concern === "pigment" ? 55 : concern === "acne" ? 30 : 5) - sensitivity * 0.25 - dryness * 0.15,
      cleanse: (concern === "acne" ? 50 : 0) + dryness * 0.1,
      consult: sensitivity * 0.7 + (dryness > 70 ? 20 : 0),
    };
    const slug = Object.entries(score).sort((a, b) => b[1] - a[1])[0][0];
    return items.find((i) => i.slug === slug) || items[0];
  }, [dryness, sensitivity, concern, items]);

  return (
    <div className={`lab ${compact ? "lab--compact" : ""}`}>
      <div className="lab__dials">
        <label className="lab__dial">
          <span className="lab__name">{s.dryness}</span>
          <input
            type="range"
            min="0"
            max="100"
            value={dryness}
            onChange={(e) => setDryness(Number(e.target.value))}
            aria-label={s.dryness}
          />
          <span className="lab__val">{dryness}</span>
        </label>
        <label className="lab__dial">
          <span className="lab__name">{s.sensitivity}</span>
          <input
            type="range"
            min="0"
            max="100"
            value={sensitivity}
            onChange={(e) => setSensitivity(Number(e.target.value))}
            aria-label={s.sensitivity}
          />
          <span className="lab__val">{sensitivity}</span>
        </label>
        <div className="lab__dial lab__dial--pick">
          <span className="lab__name">{s.concern}</span>
          <div className="lab__chips" role="group" aria-label={s.concern}>
            {Object.entries(s.concerns).map(([key, label]) => (
              <button
                key={key}
                type="button"
                className="lab__chip"
                aria-pressed={concern === key}
                onClick={() => setConcern(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="lab__out">
        <p className="lab__label">{s.pick}</p>
        <p className="lab__title">{pick.name}</p>
        <p className="lab__why">{s.why}</p>
        <p className="lab__facts">
          {pick.minutes} {t.common.minutes} · {money(pick.price, t.common.currency)} · {pick.sessions} {t.common.sessions}
        </p>
        <Link className="btn btn--solid" to={`/treatments/${pick.slug}`}>
          {s.cta}
        </Link>
      </div>
    </div>
  );
}

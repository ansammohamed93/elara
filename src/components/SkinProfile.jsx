import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { profileType, planFor, clamp } from "../lib/skinLab.js";

// الكائن التفاعلي في الموقع: ثلاث مؤشرات بتتسحب بالإيد أو بالكيبورد،
// وكل حركة بتغيّر نوع البشرة والخطة المقترحة تحتها.
export default function SkinProfile({ compact = false }) {
  const { t } = useLang();
  const lab = t.skinLab;
  const [values, setValues] = useState({ oil: 48, sensitivity: 34, pigment: 30 });
  const [preset, setPreset] = useState(null);

  const type = useMemo(() => profileType(values, lab.types), [values, lab.types]);
  const plan = useMemo(() => planFor(values, lab), [values, lab]);

  const set = (id, raw) => {
    setPreset(null);
    setValues((v) => ({ ...v, [id]: clamp(Number(raw)) }));
  };

  const applyPreset = (p) => {
    setValues({ ...p.values });
    setPreset(p.id);
  };

  return (
    <div className={"lab" + (compact ? " lab--compact" : "")}>
      <div className="lab__controls">
        {lab.metrics.map((m) => (
          <div className="meter" key={m.id}>
            <div className="meter__head">
              <span className="meter__label">{m.label}</span>
              <strong className="meter__value" dir="ltr">{values[m.id]}</strong>
            </div>
            <input
              className="meter__range"
              type="range"
              min="0"
              max="100"
              step="1"
              value={values[m.id]}
              onChange={(e) => set(m.id, e.target.value)}
              aria-label={m.label}
              aria-valuetext={`${values[m.id]} ${m.high}`}
              style={{ "--fill": values[m.id] + "%" }}
            />
            <div className="meter__ends">
              <span>{m.low}</span>
              <span>{m.high}</span>
            </div>
          </div>
        ))}

        <div className="lab__presets">
          <span className="lab__presets-title">{lab.presetsTitle}</span>
          <div className="lab__preset-row">
            {lab.presets.map((p) => (
              <button
                key={p.id}
                type="button"
                className={"lab__preset" + (preset === p.id ? " is-on" : "")}
                onClick={() => applyPreset(p)}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="lab__result">
        <div className="lab__type">
          <span className="lab__type-label">{lab.typeLabel}</span>
          <strong>{type.label}</strong>
        </div>

        <div className="lab__metrics" aria-hidden="true">
          {lab.metrics.map((m) => (
            <span className="lab__bar" key={m.id}>
              <i style={{ width: values[m.id] + "%" }} />
            </span>
          ))}
        </div>

        <div className="lab__plan">
          <span className="lab__plan-title">{lab.planTitle}</span>
          <ol>
            {plan.map((item) => (
              <li key={item.key}>
                <strong>{item.name}</strong>
                <span className="lab__plan-meta">
                  <span>{lab.sessionsLabel}: {item.sessions}</span>
                  <span>{lab.downtimeLabel}: {item.downtime}</span>
                </span>
                <p>{item.why}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="lab__actions">
          <Link className="btn btn--primary" to="/booking">{lab.cta.replace("{service}", plan[0].name)}</Link>
          {compact ? <Link className="btn btn--ghost" to="/skin-lab">{lab.eyebrow}</Link> : null}
        </div>

        <p className="lab__note">{lab.note}</p>
      </div>
    </div>
  );
}

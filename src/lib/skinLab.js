// منطق تحليل البشرة في ملف واحد: الأرقام اللي المستخدمة بتحرّكها بتتحوّل لنوع
// بشرة ولخطة. القواعد مكتوبة هنا صريحة، فمفيش نتيجة بتحصل من غير سبب.
//
// oil: 0 جافة → 100 دهنية
// sensitivity: 0 هادية → 100 متحسسة
// pigment: 0 موحّدة → 100 متصبغة

export const METRICS = ["oil", "sensitivity", "pigment"];

export function profileType(v, types) {
  const { oil, sensitivity, pigment } = v;
  if (sensitivity >= 65 && oil >= 55) return { key: "oilySensitive", label: types.oilySensitive };
  if (pigment >= 65) return { key: "pigmented", label: types.pigmented };
  if (sensitivity >= 65) return { key: "sensitive", label: types.sensitive };
  if (oil >= 62) return { key: "oily", label: types.oily };
  if (oil <= 34) return { key: "dry", label: types.dry };
  return { key: "balanced", label: types.balanced };
}

// الخطة: علاج أساسي دايمًا، وعلاج مساند لو المؤشر التاني عالي.
export function planFor(v, lab) {
  const { oil, sensitivity, pigment } = v;
  const keys = [];
  if (pigment >= 55) keys.push("laser");
  if (sensitivity >= 55) keys.push("barrier");
  if (oil >= 62) keys.push("peel");
  if (!keys.length) keys.push(oil <= 40 ? "meso" : "hydrafacial");
  if (keys.length > 1) keys.push("led");
  const unique = [...new Set(keys)].slice(0, 3);
  return unique.map((key) => ({ key, ...lab.treatments[key] }));
}

export const clamp = (n) => Math.max(0, Math.min(100, Math.round(n)));

export function profileSummary(v) {
  return METRICS.map((m) => `${m}: ${v[m]}`).join(" · ");
}

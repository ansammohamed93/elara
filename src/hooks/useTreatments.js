import { useEffect, useState } from "react";
import { treatments as bundled } from "../data/treatments.js";

// Starts from the copy that ships with the app, then swaps in the JSON if it
// arrives. The page never waits on the network and never renders empty.
export function useTreatments() {
  const [rows, setRows] = useState(bundled);

  useEffect(() => {
    const ctrl = new AbortController();
    const stop = setTimeout(() => ctrl.abort(), 6000);
    let alive = true;

    fetch(`${import.meta.env.BASE_URL}data/treatments.json`, { signal: ctrl.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("bad status"))))
      .then((data) => {
        if (!alive || !Array.isArray(data) || data.length < 4) return;
        setRows(data);
      })
      .catch(() => {})
      .finally(() => clearTimeout(stop));

    return () => {
      alive = false;
      clearTimeout(stop);
      ctrl.abort();
    };
  }, []);

  return rows;
}

// The copy and the price list, joined by slug.
export function useCatalogue(t) {
  const rows = useTreatments();
  return Object.entries(t.treatments.items).map(([slug, item]) => {
    const row = rows.find((r) => r.id === slug) || {};
    return { slug, ...item, ...row };
  });
}

export const money = (value, currency) => `${Number(value).toLocaleString("en-US")} ${currency}`;

/** Persisted map style ids (Trimble Maps SDK `TrimbleMaps.Common.Style.*`). */
export const MAP_STYLE_IDS = [
  "TRANSPORTATION",
  "TRANSPORTATION_DARK",
  "DATALIGHT",
  "DATADARK",
];

export const DEFAULT_MAP_STYLE = "TRANSPORTATION";

/** Normalize a stored style id; unknown values fall back to default. */
export function resolveMapStyleId(id) {
  const key = String(id || DEFAULT_MAP_STYLE).toUpperCase();
  return MAP_STYLE_IDS.includes(key) ? key : DEFAULT_MAP_STYLE;
}
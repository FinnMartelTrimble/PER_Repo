/**
 * Format normalized review trip origin/destination for table cells.
 * @typedef {{ label?: string|null, address?: string|null, lat?: number|null, lon?: number|null }} ReviewPlace
 */

const US_STATE = new Set([
  "AL",
  "AK",
  "AZ",
  "AR",
  "CA",
  "CO",
  "CT",
  "DE",
  "FL",
  "GA",
  "HI",
  "ID",
  "IL",
  "IN",
  "IA",
  "KS",
  "KY",
  "LA",
  "ME",
  "MD",
  "MA",
  "MI",
  "MN",
  "MS",
  "MO",
  "MT",
  "NE",
  "NV",
  "NH",
  "NJ",
  "NM",
  "NY",
  "NC",
  "ND",
  "OH",
  "OK",
  "OR",
  "PA",
  "RI",
  "SC",
  "SD",
  "TN",
  "TX",
  "UT",
  "VT",
  "VA",
  "WA",
  "WV",
  "WI",
  "WY",
  "DC",
]);

const COORD_CHUNK_RE = /(\d+(?:\.\d+)?)\s*([NS])\s*,\s*(\d+(?:\.\d+)?)\s*([EW])/gi;

/** @param {string|null|undefined} address */
export function parseEmbeddedCoords(address) {
  if (!address) return null;
  const m = String(address).match(
    /(\d+(?:\.\d+)?)\s*([NS])\s*,\s*(\d+(?:\.\d+)?)\s*([EW])/i
  );
  if (!m) return null;
  let lat = Number(m[1]);
  let lon = Number(m[3]);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  if (m[2].toUpperCase() === "S") lat = -lat;
  if (m[4].toUpperCase() === "W") lon = -lon;
  return { lat, lon };
}

function stripEmbeddedCoords(text) {
  if (!text) return "";
  return String(text)
    .replace(COORD_CHUNK_RE, " ")
    .replace(/\s*,\s*(,\s*)+/g, ", ")
    .replace(/,{2,}/g, ",")
    .replace(/^[\s,]+|[\s,]+$/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function splitCommaParts(text) {
  return String(text || "")
    .split(",")
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
}

function normalizeCompare(s) {
  return stripEmbeddedCoords(s).replace(/\s+/g, " ").trim().toLowerCase();
}

function isCoordOnlyString(s) {
  if (!s) return false;
  const stripped = stripEmbeddedCoords(s).replace(/,/g, "").trim();
  return stripped.length === 0 && parseEmbeddedCoords(s) != null;
}

function looksLikeStreet(part) {
  if (!part) return false;
  if (/^(US|U\.S\.|I-|IH-|SR|State Route|Route)\b/i.test(part)) return true;
  if (/^\d+\s/.test(part)) return true;
  if (/\b(street|st|road|rd|avenue|ave|highway|hwy|market|court|ct|drive|dr|lane|ln|boulevard|blvd)\b/i.test(part)) {
    return true;
  }
  return false;
}

function extractZip(parts) {
  for (let i = parts.length - 1; i >= 0; i--) {
    const m = parts[i].match(/^(\d{5})(?:-\d{4})?$/);
    if (m) return { zip: m[1], index: i };
    const inline = parts[i].match(/\b(\d{5})(?:-\d{4})?\b/);
    if (inline) {
      return {
        zip: inline[1],
        index: i,
        remainder: parts[i].replace(inline[0], "").replace(/,\s*$/, "").trim(),
      };
    }
  }
  return null;
}

function extractState(parts) {
  for (let i = parts.length - 1; i >= 0; i--) {
    const token = String(parts[i] ?? "").trim();
    if (!token) {
      parts.splice(i, 1);
      continue;
    }
    if (US_STATE.has(token.toUpperCase())) {
      return { state: token.toUpperCase(), index: i, exact: true };
    }
    const m = token.match(/\b([A-Z]{2})\b/);
    if (m && US_STATE.has(m[1])) {
      return {
        state: m[1],
        index: i,
        exact: false,
        remainder: token.replace(m[1], "").replace(/,\s*$/, "").trim(),
      };
    }
  }
  return null;
}

function extractCounty(parts) {
  for (let i = parts.length - 1; i >= 0; i--) {
    if (!/county\b/i.test(parts[i])) continue;
    const county = parts[i].replace(/\s+/g, " ").trim();
    parts.splice(i, 1);
    return county;
  }
  return null;
}

function placeCoordTitle(place) {
  const chunks = [];
  if (place?.address) chunks.push(String(place.address));
  else if (place?.label) chunks.push(String(place.label));
  const lat = Number(place?.lat);
  const lon = Number(place?.lon);
  if (Number.isFinite(lat) && Number.isFinite(lon)) {
    chunks.push(`${lat.toFixed(6)}°, ${lon.toFixed(6)}°`);
  } else {
    const embedded = parseEmbeddedCoords(place?.address || place?.label);
    if (embedded) {
      chunks.push(`${embedded.lat.toFixed(6)}°, ${embedded.lon.toFixed(6)}°`);
    }
  }
  return chunks.filter(Boolean).join(" · ") || "";
}

/**
 * @param {ReviewPlace|null|undefined} place
 * @returns {{ primary: string, secondary: string, title: string }}
 */
export function formatReviewPlaceDisplay(place) {
  if (!place) return { primary: "—", secondary: "", title: "" };

  const address = place.address || "";
  const label = place.label || "";
  const cleanedAddress = stripEmbeddedCoords(address);
  const cleanedLabel = stripEmbeddedCoords(label);

  const labelIsSiteName =
    Boolean(label) &&
    normalizeCompare(label) !== normalizeCompare(address) &&
    !isCoordOnlyString(label) &&
    splitCommaParts(cleanedLabel).length <= 2;

  const parseSource = cleanedAddress || cleanedLabel;
  const parts = splitCommaParts(parseSource);

  let zip = null;
  const zipHit = extractZip(parts);
  if (zipHit) {
    zip = zipHit.zip;
    if (zipHit.remainder === "") parts.splice(zipHit.index, 1);
    else parts[zipHit.index] = zipHit.remainder;
  }

  let state = null;
  const stateHit = extractState(parts);
  if (stateHit) {
    state = stateHit.state;
    if (stateHit.exact) parts.splice(stateHit.index, 1);
    else if (stateHit.remainder === "") parts.splice(stateHit.index, 1);
    else parts[stateHit.index] = stateHit.remainder;
  }

  const county = extractCounty(parts);

  const secondaryBits = [];
  if (county) secondaryBits.push(county);
  else if (zip && state) secondaryBits.push(state);
  if (zip) secondaryBits.push(zip);
  const secondary = secondaryBits.join(" • ");

  let primary = "—";
  if (labelIsSiteName) {
    primary = cleanedLabel || label;
  } else if (parts.length) {
    const street = parts[0];
    if (looksLikeStreet(street)) {
      primary = street;
    } else if (parts.length === 1 && state) {
      primary = `${parts[0]}, ${state}`;
    } else if (parts.length >= 2 && state) {
      const city = parts[parts.length - 1];
      primary = `${city}, ${state}`;
    } else {
      primary = parts.join(", ");
    }
  } else if (cleanedLabel && !isCoordOnlyString(label)) {
    primary = cleanedLabel;
  }

  if ((primary === "—" || !primary) && isCoordOnlyString(address || label)) {
    primary = "—";
  }

  const title = placeCoordTitle(place);

  return {
    primary: primary || "—",
    secondary,
    title,
  };
}
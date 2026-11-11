/**
 * Live read-only Route Reporter smoke (token + search). Never prints secrets.
 * Usage: TRIMBLE_API_KEY must be set.
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { config as loadEnv } from "dotenv";

loadEnv({
  path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", ".env"),
});

import * as trimble from "../server/trimble.js";

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

async function main() {
  assert(trimble.hasApiKey(), "TRIMBLE_API_KEY is not set");
  console.log("TRIMBLE_API_KEY: set");

  const end = new Date();
  const start = new Date(end.getTime() - 7 * 24 * 60 * 60 * 1000);
  const window = {
    startDate: start.toISOString().slice(0, 10),
    endDate: end.toISOString().slice(0, 10),
  };
  console.log("rr search window", window);

  function tripList(resp) {
    if (Array.isArray(resp)) return resp;
    if (Array.isArray(resp?.results)) return resp.results;
    return [];
  }

  // Live account: page 0 has trips; page 1 often empty (KnownIssues #8 / #14).
  const page0 = await trimble.rrSearch({ ...window, pageNumber: 0 });
  const page1 = await trimble.rrSearch({ ...window, pageNumber: 1 });
  const trips0 = tripList(page0);
  const trips1 = tripList(page1);
  const msg0 = String(page0?.responseMessage || "");
  const msg1 = String(page1?.responseMessage || "");
  console.log(
    "search page0 message=",
    msg0 || "(empty)",
    "count=",
    trips0.length,
    "totalPages=",
    page0?.totalPages,
    "totalTrips=",
    page0?.totalTrips
  );
  console.log(
    "search page1 message=",
    msg1 || "(empty)",
    "count=",
    trips1.length,
    "totalPages=",
    page1?.totalPages,
    "totalTrips=",
    page1?.totalTrips
  );
  if (/error fetching trips from database/i.test(msg0)) {
    console.log("search page0 soft-error — callers should fall back to page 1");
  }

  const trips = trips0.length ? trips0 : trips1;
  assert(
    trips0.length > 0 || trips1.length > 0 || /no trips found/i.test(msg0 + msg1),
    "search returned neither trips nor a no-trips message"
  );
  if (trips[0]) {
    const t = trips[0];
    console.log("sample trip keys=", Object.keys(t));
    console.log(
      "sample status=",
      t.status,
      "externalTripID=",
      t.externalTripID || t.externalTripId,
      "tripID=",
      t.tripID || t.tripId,
      "startTime=",
      t.startTime
    );
  }

  // If we have a trip with external id, try gpspings page probing
  const withExt = trips.find((t) => t.externalTripID || t.externalTripId);
  if (withExt) {
    const externalTripId = withExt.externalTripID || withExt.externalTripId;
    const copilotTripId = withExt.tripID || withExt.tripId;
    console.log("probing gpspings for externalTripId=", externalTripId);

    for (const pageNumber of [0, 1]) {
      try {
        const pings = await trimble.rrGpsPings({
          externalTripId: String(externalTripId),
          pageNumber,
        });
        const results = Array.isArray(pings?.results)
          ? pings.results
          : Array.isArray(pings)
            ? pings
            : [];
        const first = results[0];
        const gps = first?.gpsPings || first?.GpsPings || [];
        console.log(
          `gpspings page${pageNumber} ok results=`,
          results.length,
          "pings=",
          gps.length,
          "sampleKeys=",
          gps[0] ? Object.keys(gps[0]) : null
        );
        if (gps[0]) {
          console.log("sample ping=", JSON.stringify(gps[0]).slice(0, 240));
        }
      } catch (err) {
        console.log(`gpspings page${pageNumber} failed status=`, err.status, err.message);
      }
    }

    if (copilotTripId) {
      try {
        const detail = await trimble.rrGetTrip(copilotTripId);
        console.log(
          "getTrip ok status=",
          detail?.status,
          "keys=",
          detail ? Object.keys(detail).slice(0, 12) : null
        );
      } catch (err) {
        console.log("getTrip failed status=", err.status, err.message);
      }
    }
  } else {
    console.log("no RR trips with externalTripId in window — gpspings probe skipped");
  }

  console.log("RR SMOKE PASS");
}

main().catch((err) => {
  console.error("RR SMOKE FAIL", err.message);
  if (err.body) console.error("detail status=", err.status);
  process.exit(1);
});

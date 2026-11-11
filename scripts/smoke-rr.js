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
  const body = {
    startDate: start.toISOString().slice(0, 10),
    endDate: end.toISOString().slice(0, 10),
    pageNumber: 1,
  };
  console.log("rr search window", body);

  const page1 = await trimble.rrSearch(body);
  // Response may be array or { results, responseMessage }
  const trips = Array.isArray(page1)
    ? page1
    : Array.isArray(page1?.results)
      ? page1.results
      : [];
  console.log(
    "search page1 ok type=",
    Array.isArray(page1) ? "array" : typeof page1,
    "keys=",
    page1 && !Array.isArray(page1) ? Object.keys(page1) : null,
    "count=",
    trips.length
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

  // Confirm KnownIssues #8: page 0 soft-errors for search (HTTP 200 + error message)
  try {
    const p0 = await trimble.rrSearch({ ...body, pageNumber: 0 });
    const msg = String(p0?.responseMessage || "");
    if (/error fetching trips from database/i.test(msg)) {
      console.log("search page0 soft-error as expected message=", msg);
    } else {
      console.log("search page0 http ok message=", msg || "(empty)", "count=", p0?.results?.length);
    }
  } catch (err) {
    console.log("search page0 http failed status=", err.status);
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

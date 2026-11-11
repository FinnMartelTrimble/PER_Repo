/**
 * Live Review API smoke: RR search + optional lazy route.
 * Never prints secrets. Usage: TRIMBLE_API_KEY must be set.
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { config as loadEnv } from "dotenv";

loadEnv({
  path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", ".env"),
});

import * as review from "../server/review.js";

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

async function main() {
  assert(process.env.TRIMBLE_API_KEY, "TRIMBLE_API_KEY is not set");
  console.log("TRIMBLE_API_KEY: set");

  const end = new Date();
  const start = new Date(end.getTime() - 7 * 24 * 60 * 60_000);
  const startDate = start.toISOString().slice(0, 10);
  const endDate = end.toISOString().slice(0, 10);
  console.log("review search window", { startDate, endDate });

  const result = await review.searchReviewTrips({ startDate, endDate });
  console.log("search ok count=", result.total, "windows=", result.windows?.length);
  if (result.windows?.[0]?.softError) {
    console.log("window softError=", result.windows[0].softError);
  }

  if (!result.trips.length) {
    console.log("RR data empty in window — route probe skipped");
    console.log("REVIEW SMOKE PASS (empty)");
    return;
  }

  const trip = result.trips[0];
  console.log(
    "sample",
    trip.id,
    trip.status,
    trip.vehicleName,
    "placeholder=",
    Boolean(trip.placeholderPath),
    "originLat=",
    trip.origin?.lat
  );

  const route = await review.loadReviewRoute({
    copilotTripId: trip.id,
    externalTripId: trip.externalTripId,
  });
  console.log(
    "route ok pingCount=",
    route.pingCount,
    "features=",
    route.geojson?.features?.length ?? 0,
    "error=",
    route.error || null
  );

  const events = await review.loadReviewEvents({
    copilotTripId: trip.id,
    externalTripId: trip.externalTripId,
  });
  console.log("events ok count=", events.events.length, "offRoute=", events.offRoute);

  console.log("REVIEW SMOKE PASS");
}

main().catch((err) => {
  console.error("REVIEW SMOKE FAIL", err.message);
  if (err.body) console.error("detail status=", err.status);
  process.exit(1);
});

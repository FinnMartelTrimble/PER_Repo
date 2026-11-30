/**
 * Live plan → dispatch smoke: confirm TM trip stops omit the planned Origin (D15).
 * Usage: TRIMBLE_API_KEY must be set. Does not print the key.
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { config as loadEnv } from "dotenv";

loadEnv({
  path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", ".env"),
});

import * as trimble from "../server/trimble.js";
import * as store from "../server/store.js";
import { stopsForCopilotDispatch, runTwoStepCopilotDispatchModifies } from "../server/dispatch.js";

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

function stopSummary(stops) {
  return (stops || []).map((s) => ({
    type: s.stopType || s.StopType,
    label: s.location?.label || s.Location?.Label || null,
    lat: s.location?.coords?.lat ?? s.Location?.Coords?.Lat ?? null,
    lon: s.location?.coords?.lon ?? s.Location?.Coords?.Lon ?? null,
  }));
}

async function main() {
  assert(trimble.hasApiKey(), "TRIMBLE_API_KEY is not set");
  console.log("TRIMBLE_API_KEY: set");

  const stamp = new Date().toISOString().replace(/[-:TZ.]/g, "").slice(0, 14);
  const name = `PER-DROP-${stamp}`;
  console.log("plan:", name);

  const planned = await trimble.planTrip({
    storeTrip: true,
    name,
    tmsTripId: name,
    region: "NA",
    plannedStartTime: new Date().toISOString(),
    stops: [
      {
        stopType: "Origin",
        location: {
          coords: { lat: "39.321212", lon: "-76.6244" },
          label: "Baltimore origin",
        },
      },
      {
        stopType: "Destination",
        location: {
          coords: { lat: "39.405432", lon: "-76.716794" },
          label: "Pikesville dest",
        },
      },
    ],
  });
  assert(planned?.alkTripId, "plan missing alkTripId");
  const before = stopSummary(planned.stops);
  console.log("planned stops:", JSON.stringify(before));
  assert(before.length === 2, "expected Origin+Destination on plan");
  assert(before[0].type === "Origin", "first stop should be Origin before dispatch");

  const shaped = stopsForCopilotDispatch(planned.stops);
  assert(!shaped.error, shaped.error || "shape failed");
  assert(shaped.stops.length === 1, "shaped dispatch should be destination only");
  assert(shaped.stops[0].stopType === "Destination", "sole stop must be Destination");

  await runTwoStepCopilotDispatchModifies({
    tripId: planned.alkTripId,
    assetId: "Test_PRE",
    stops: shaped.stops,
    tmTrip: planned,
    localTrip: { name, tmsTripId: name },
    modifyTrip: (body) => trimble.modifyTrip(body),
  });

  const afterTrip = await trimble.getTrip(planned.alkTripId);
  const after = stopSummary(afterTrip.stops);
  console.log("dispatched stops:", JSON.stringify(after));
  console.log("tspDriverId:", afterTrip.tspDriverId);

  assert(afterTrip.tspDriverId === "Test_PRE", "asset not set");
  assert(after.length === 1, `expected 1 stop after dispatch, got ${after.length}`);
  assert(after[0].type === "Destination", `expected Destination, got ${after[0].type}`);
  assert(
    !after.some((s) => String(s.type).toLowerCase() === "origin"),
    "Origin must not remain after dispatch"
  );
  assert(
    String(after[0].lat).startsWith("39.405"),
    "remaining stop should be destination coords"
  );

  store.upsertTrip({
    alkTripId: planned.alkTripId,
    tmsTripId: planned.tmsTripId || name,
    name: planned.name || name,
    assetId: "Test_PRE",
    createdAt: new Date().toISOString(),
    dispatchedAt: new Date().toISOString(),
    perCreated: true,
  });
  store.appendChange({
    tripId: planned.alkTripId,
    action: "dispatch",
    source: "smoke",
    detail: { droppedOrigin: true, stopCount: after.length, assetId: "Test_PRE" },
  });

  await trimble.deleteTrip(planned.alkTripId);
  store.removeTrip(planned.alkTripId);
  console.log("deleted", planned.alkTripId);
  console.log("SMOKE PASS: dispatch omitted Origin; Destination only on TM trip");
}

main().catch((err) => {
  console.error("SMOKE FAIL", err.message);
  if (err.body) console.error("detail status=", err.status);
  process.exit(1);
});

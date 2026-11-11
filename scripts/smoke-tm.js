/**
 * Live TM plan → get → list → delete smoke (no secrets printed).
 * Usage: TRIMBLE_API_KEY must be set. Start is not required — hits Trimble via server client.
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { config as loadEnv } from "dotenv";

loadEnv({
  path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", ".env"),
});

import * as trimble from "../server/trimble.js";
import * as store from "../server/store.js";

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

async function main() {
  assert(trimble.hasApiKey(), "TRIMBLE_API_KEY is not set");
  console.log("TRIMBLE_API_KEY: set");

  const stamp = new Date().toISOString().replace(/[-:TZ.]/g, "").slice(0, 14);
  const name = `PER-SMOKE-${stamp}`;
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
          coords: { lat: "39.739236", lon: "-104.990251" },
          address: { city: "Denver", state: "CO", zip: "80202" },
        },
      },
      {
        stopType: "Destination",
        location: {
          coords: { lat: "39.836500", lon: "-105.134700" },
          address: { city: "Arvada", state: "CO", zip: "80005" },
        },
      },
    ],
  });

  assert(planned?.alkTripId, "plan did not return alkTripId");
  console.log("plan ok alkTripId=", planned.alkTripId, "distance=", planned.tripDistance);

  store.upsertTrip({
    alkTripId: planned.alkTripId,
    tmsTripId: planned.tmsTripId || name,
    name: planned.name || name,
    createdAt: new Date().toISOString(),
    perCreated: true,
  });
  store.appendChange({
    tripId: planned.alkTripId,
    action: "plan",
    source: "smoke",
    detail: { name },
  });

  const got = await trimble.getTrip(planned.alkTripId);
  assert(String(got.alkTripId) === String(planned.alkTripId), "get mismatch");
  console.log("get ok name=", got.name);

  const end = new Date();
  const start = new Date(end.getTime() - 2 * 24 * 60 * 60 * 1000);
  const listed = await trimble.listCompanyTrips({
    startDate: start.toISOString(),
    endDate: end.toISOString(),
    pageNumber: 1,
    pageSize: 50,
  });
  assert(Array.isArray(listed), "list did not return array");
  const found = listed.some((t) => String(t.alkTripId) === String(planned.alkTripId));
  console.log("list ok count=", listed.length, "foundSmoke=", found);

  const rev = await trimble.reverseGeocode(39.8365, -105.1347);
  const label = trimble.formatReverseLabel(rev?.Locations?.[0]);
  assert(label, "reverse geocode returned no label");
  console.log("reverse ok label=", label);

  const del = await trimble.deleteTrip(planned.alkTripId);
  store.removeTrip(planned.alkTripId);
  store.appendChange({
    tripId: planned.alkTripId,
    action: "delete",
    source: "smoke",
    detail: { name },
  });
  console.log("delete ok", del);

  console.log("SMOKE PASS");
}

main().catch((err) => {
  console.error("SMOKE FAIL", err.message);
  if (err.body) console.error("detail status=", err.status);
  process.exit(1);
});

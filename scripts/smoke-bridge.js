/**
 * Live poller/bridge smoke (read + poll cycle). Never prints secrets.
 * Forwards only when an InProgress RR trip matches a TM name — needs user GPS data.
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { config as loadEnv } from "dotenv";

loadEnv({
  path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", ".env"),
});

import * as trimble from "../server/trimble.js";
import * as poller from "../server/poller.js";
import * as store from "../server/store.js";
import { combineRrTimestamp, convertRrPingToTmLocation } from "../server/join.js";

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

async function main() {
  assert(trimble.hasApiKey(), "TRIMBLE_API_KEY is not set");
  console.log("TRIMBLE_API_KEY: set");

  // Conversion sanity (no network).
  const loc = convertRrPingToTmLocation({
    PingNumber: 1,
    Latitude: 39.739236,
    Longitude: -104.990251,
    Timestamp: "2026-11-11T12:00:00",
    utcOffset: "-0700",
    Direction: "SE",
    Speed: 30,
  });
  assert(loc.deviceDT === "2026-11-11T12:00:00-07:00", "deviceDT mismatch");
  assert(loc.heading === 135, "heading mismatch");
  console.log("convert ok", loc.coords.lat, loc.coords.lon, loc.deviceDT);

  // Direct search (same path poller uses) — page 0 first per KnownIssues #14.
  const searched = await poller.searchAllRrTrips();
  console.log(
    "poller search startPage=",
    searched.startPage,
    "count=",
    searched.trips.length,
    "window=",
    searched.window,
    "softError=",
    searched.softError || "(none)"
  );

  const result = await poller.runPoll({ reason: "smoke" });
  console.log("poll ok=", result.ok, "summary=", JSON.stringify(result.summary));
  assert(result.ok !== false || result.error, "poll returned unexpected shape");
  assert(
    result.summary?.rrStartPage === 0 || result.summary?.rrStartPage === 1,
    "poll summary missing rrStartPage"
  );
  if (searched.trips.length > 0) {
    assert(
      (result.summary?.rrTrips || 0) >= searched.trips.length ||
        result.summary?.rrTrips === searched.trips.length,
      "poll rrTrips should match searchAllRrTrips"
    );
  }

  // Concurrent refresh must wait/queue — never return deferred without trips (KnownIssues #17).
  const started = poller.runPoll({ reason: "smoke_overlap" });
  const refreshed = await poller.refreshNow();
  assert(refreshed.deferred !== true, "refreshNow must not return deferred no-op");
  assert(Array.isArray(refreshed.trips), "refreshNow must return trips[]");
  assert(refreshed.ok === true || refreshed.ok === false, "refreshNow must return ok");
  console.log(
    "coalesced refresh ok=",
    refreshed.ok,
    "trips=",
    refreshed.trips?.length,
    "inProgress=",
    refreshed.summary?.inProgress
  );
  await started.catch(() => {});

  const health = poller.getPollHealth();
  console.log(
    "health finished=",
    health.lastFinishedAt,
    "durationMs=",
    health.lastDurationMs,
    "error=",
    health.lastError
  );

  const changes = store.getChangelog({ limit: 5 });
  console.log(
    "changelog tail=",
    changes.map((c) => `${c.action}@${c.at}`).join(", ")
  );

  // Note for operator: without RR InProgress trips joined to TM names, forwarded=0.
  if ((result.summary?.pingsForwarded || 0) === 0) {
    console.log(
      "NOTE: no pings forwarded — need GPS simulator data on an InProgress RR trip whose externalTripId matches a TM trip name (e.g. Test_PRE / PER-*)."
    );
  }

  // Soft-check KnownIssues #8 shape without failing the smoke.
  const msg = combineRrTimestamp("2020-01-01T00:00:00", "-0400");
  assert(msg.endsWith("-04:00"), "offset helper");

  if (result.ok === false) {
    console.error("BRIDGE SMOKE FAIL", result.error);
    process.exit(1);
  }
  console.log("BRIDGE SMOKE PASS");
}

main().catch((err) => {
  console.error("BRIDGE SMOKE FAIL", err.message);
  if (err.body) console.error("detail status=", err.status);
  process.exit(1);
});

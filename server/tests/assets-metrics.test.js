import test from "node:test";
import assert from "node:assert/strict";
import {
  buildAssetRows,
  localDateYmd,
  normalizeAssets,
} from "../../public/js/assets-metrics.js";

test("normalizeAssets uses assignment externalId", () => {
  const assets = normalizeAssets({
    users: [
      {
        userName: "Demo",
        assignments: [{ externalId: "Test_PRE" }, { externalId: "Tablet" }],
      },
      { externalId: "CPIK_Asset" },
    ],
  });
  assert.deepEqual(
    assets.map((a) => a.id),
    ["Test_PRE", "Tablet", "CPIK_Asset"]
  );
});

test("buildAssetRows counts planned, active, and executed today", () => {
  const today = localDateYmd();
  const rows = buildAssetRows({
    assets: [{ id: "Test_PRE", label: "Test_PRE" }, { id: "Tablet", label: "Tablet" }],
    localTrips: [{ alkTripId: "1", name: "PER-A", assetId: "Test_PRE" }],
    executeTrips: [
      { id: "1", name: "PER-A", assetId: "Test_PRE", status: "Awaiting CoPilot" },
      { id: "2", name: "PER-B", assetId: "Test_PRE", status: "InProgress" },
      { id: "3", name: "PER-C", assetId: "Tablet", status: "Completed" },
    ],
    reviewTrips: [
      {
        copilotTripId: "rr-1",
        vehicleName: "Test_PRE",
        status: "Completed",
        startTime: `${today}T08:00:00Z`,
        endTime: `${today}T10:00:00Z`,
      },
      {
        copilotTripId: "rr-2",
        vehicleName: "Test_PRE",
        status: "Completed",
        startTime: "2020-01-01T08:00:00Z",
        endTime: "2020-01-01T10:00:00Z",
      },
      {
        copilotTripId: "rr-3",
        vehicleName: "Tablet",
        status: "InProgress",
        startTime: `${today}T09:00:00Z`,
      },
    ],
    todayYmd: today,
  });

  const pre = rows.find((r) => r.id === "Test_PRE");
  const tab = rows.find((r) => r.id === "Tablet");
  assert.equal(pre.plannedRoutes, 2);
  assert.equal(pre.hasActiveDispatch, true);
  assert.equal(pre.executedToday, 1);
  assert.equal(tab.plannedRoutes, 0);
  assert.equal(tab.hasActiveDispatch, false);
  assert.equal(tab.executedToday, 0);
});

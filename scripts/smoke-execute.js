/**
 * Live Execute API smoke (read-only where possible). Never prints secrets.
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

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

async function main() {
  assert(trimble.hasApiKey(), "TRIMBLE_API_KEY is not set");
  console.log("TRIMBLE_API_KEY: set");

  const result = await poller.runPoll({ reason: "smoke-execute" });
  assert(result.ok !== false || result.error, "poll shape");
  console.log(
    "poll ok=",
    result.ok,
    "joined=",
    result.summary?.joined ?? 0,
    "rr=",
    result.summary?.rrTrips ?? 0,
    "tm=",
    result.summary?.tmTrips ?? 0,
    "forwarded=",
    result.summary?.pingsForwarded ?? 0
  );

  const cached = poller.getLastJoinedTrips();
  assert(Array.isArray(cached), "cached joined trips");
  console.log("cached trips=", cached.length);
  if (cached[0]) {
    console.log(
      "sample status=",
      cached[0].status,
      "name=",
      cached[0].name,
      "id=",
      cached[0].id
    );
    assert(
      cached[0].status === "Awaiting CoPilot" ||
        ["Planned", "InProgress", "Completed", "Canceled", "Modified"].includes(
          cached[0].status
        ),
      "status should be RR-shaped or Awaiting CoPilot"
    );
  }

  // Company trips import candidates (read-only).
  const end = new Date();
  const start = new Date(end.getTime() - 7 * 24 * 60 * 60 * 1000);
  const company = await trimble.listCompanyTrips({
    startDate: start.toISOString(),
    endDate: end.toISOString(),
    pageNumber: 1,
    pageSize: 50,
  });
  const list = Array.isArray(company) ? company : [];
  const localIds = new Set(store.listTrips().map((t) => String(t.alkTripId)));
  const candidates = list.filter(
    (t) => t?.alkTripId != null && !localIds.has(String(t.alkTripId))
  );
  console.log("company=", list.length, "import-candidates=", candidates.length);

  // Clear guard logic (no deletes in smoke).
  const local = store.listTrips();
  const perOnly = local.filter((t) => {
    const tms = t?.tmsTripId || "";
    const name = t?.name || "";
    return (
      t?.perCreated === true ||
      String(tms).startsWith("PER-") ||
      String(name).startsWith("PER-")
    );
  });
  console.log("local=", local.length, "per-clearable=", perOnly.length);

  if ((result.summary?.rrTrips || 0) === 0) {
    console.log(
      "NOTE: no RR trips in window — Execute breadcrumb/ETA live path needs GPS simulator (KnownIssues #12/#13)."
    );
  }

  if (result.ok === false) {
    console.error("EXECUTE SMOKE FAIL", result.error);
    process.exit(1);
  }
  console.log("EXECUTE SMOKE PASS");
}

main().catch((err) => {
  console.error("EXECUTE SMOKE FAIL", err.message);
  if (err.body) console.error("detail status=", err.status);
  process.exit(1);
});

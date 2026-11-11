import { api, connectSse } from "./api.js";

const out = document.getElementById("out");
const sseEl = document.getElementById("sse");
const keyStatus = document.getElementById("key-status");
const btnDelete = document.getElementById("btn-delete");

let lastAlkTripId = null;

function log(value) {
  out.textContent = typeof value === "string" ? value : JSON.stringify(value, null, 2);
}

async function refreshConfig() {
  const cfg = await api("/api/config");
  keyStatus.textContent = cfg.hasApiKey ? "API key: set" : "API key: missing";
  // Intentionally do not display mapsApiKey.
}

document.getElementById("btn-plan").addEventListener("click", async () => {
  try {
    log("Planning…");
    const stamp = new Date().toISOString().replace(/[-:TZ.]/g, "").slice(0, 14);
    const data = await api("/api/trips/plan", {
      method: "POST",
      body: {
        name: `PER-UI-${stamp}`,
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
      },
    });
    lastAlkTripId = data.trip?.alkTripId || null;
    btnDelete.disabled = !lastAlkTripId;
    log(data);
  } catch (err) {
    log({ error: err.message, detail: err.data });
  }
});

document.getElementById("btn-list").addEventListener("click", async () => {
  try {
    log("Listing…");
    const data = await api("/api/trips?pageSize=10");
    log({
      window: data.window,
      remoteCount: Array.isArray(data.trips) ? data.trips.length : null,
      localCount: Array.isArray(data.local) ? data.local.length : null,
      sample: Array.isArray(data.trips) ? data.trips.slice(0, 3) : data.trips,
      local: data.local,
    });
  } catch (err) {
    log({ error: err.message, detail: err.data });
  }
});

document.getElementById("btn-reverse").addEventListener("click", async () => {
  try {
    log("Reverse geocoding…");
    const data = await api("/api/reverse?lat=39.8365&lon=-105.1347");
    log({ label: data.label, location: data.location });
  } catch (err) {
    log({ error: err.message, detail: err.data });
  }
});

btnDelete.addEventListener("click", async () => {
  if (!lastAlkTripId) return;
  try {
    log(`Deleting ${lastAlkTripId}…`);
    const data = await api(`/api/trips/${lastAlkTripId}`, { method: "DELETE" });
    lastAlkTripId = null;
    btnDelete.disabled = true;
    log(data);
  } catch (err) {
    log({ error: err.message, detail: err.data });
  }
});

connectSse((type, data) => {
  const line = `${new Date().toISOString()} ${type} ${JSON.stringify(data)}\n`;
  sseEl.textContent = (line + sseEl.textContent).slice(0, 4000);
});

refreshConfig().catch((err) => {
  keyStatus.textContent = "API key: error";
  log({ error: err.message, detail: err.data });
});

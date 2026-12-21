/**
 * Maps-demos Plan parameter model → Trip Management ProposedTrip / routingProfile.
 * Field names follow trip-management-openapi-spec.json.
 */

export const ROUTING_TYPES = [
  { label: "Practical", value: "Practical" },
  { label: "Shortest", value: "Shortest" },
  { label: "Fastest", value: "Fastest" },
];

export const VEHICLE_TYPE_OPTIONS = [
  { label: "Heavy Duty", value: "Truck" },
  { label: "Light Duty", value: "LightTruck" },
  { label: "Midsize Truck", value: "MidsizeTruck" },
  { label: "Auto", value: "Auto" },
  { label: "Bus", value: "Bus" },
];

export const TRUCK_PRESETS = [
  { label: "53' Truck", value: "TrailerOrTwins53" },
  { label: "48' Semi Trailer", value: "SemiTrailer48" },
  { label: "40' Straight Truck", value: "StraightTruck40" },
  { label: "Custom dimensions", value: "Custom" },
];

export const TOLL_ROAD_OPTIONS = [
  { label: "Use", value: "use" },
  { label: "Avoid", value: "avoid" },
];

export const FERRY_OPTIONS = [
  { label: "Use", value: "use" },
  { label: "Avoid", value: "avoid" },
];

export const SIDE_OF_STREET_OPTIONS = [
  { label: "Off", value: "Off" },
  { label: "Minimal", value: "Minimal" },
  { label: "Moderate", value: "Moderate" },
  { label: "Average", value: "Average" },
  { label: "Strict", value: "Strict" },
  { label: "Adhere", value: "Adhere" },
  { label: "Strongly adhere", value: "StronglyAdhere" },
];

export const HAZMAT_OPTIONS = [
  { label: "None", value: "None" },
  { label: "General", value: "General" },
  { label: "Explosives", value: "Explosives" },
  { label: "Inhalants", value: "Inhalants" },
  { label: "Radioactive", value: "Radioactive" },
  { label: "Caustic", value: "Caustic" },
  { label: "Flammable", value: "Flammable" },
  { label: "Harmful to Water", value: "Harmful to Water" },
];

export const STOP_OPTIONS_MODE = [
  { label: "Standard stops", value: "work" },
  { label: "Via waypoints", value: "waypoint" },
];

export const TIME_MODES = [
  { label: "None", value: "none" },
  { label: "Depart now", value: "departNow" },
  { label: "Departure time", value: "departure" },
  { label: "Arrival time", value: "arrival" },
];

/** Demo-aligned defaults (screenshots 2026-12-21). */
export function defaultPlanOptions() {
  return {
    routingType: "Practical",
    vehicleType: "Truck",
    truckPreset: "TrailerOrTwins53",
    unitsOfMeasure: "English",
    totalWeightLbs: 80000,
    trailerCount: 0,
    maxWidthIn: 102,
    truckAxles: 3,
    trailerAxles: 0,
    maxHeightFt: 13,
    maxHeightIn: 6,
    legacyLengthFt: 53,
    legacyLengthIn: 0,
    maxStraightLengthFt: 53,
    maxStraightLengthIn: 0,
    bumperToBumperFt: 53,
    bumperToBumperIn: 0,
    multiTrailer: false,
    stateNationalNetwork: true,
    tollRoads: "use",
    ferries: "use",
    sideOfStreetAdherence: "Off",
    bordersOpen: false,
    hubRouting: false,
    useSites: false,
    highwayOnly: false,
    useAvoidFavors: false,
    governorSpeedEnabled: false,
    governorSpeedMph: 55,
    elevationLimitEnabled: false,
    elevationLimitFt: 7500,
    hazmatType: "None",
    overrideRestrictions: false,
    useTraffic: false,
    timeMode: "none",
    timeDate: "",
    timeClock: "",
    stopOptionsMode: "work",
    autoCalculate: false,
    routeOptionsOpen: false,
    saveAsCustomProfile: false,
    customProfileName: "",
    savedRoutingProfileId: "",
  };
}

function inchesFromFtIn(ft, inch) {
  const f = Number(ft) || 0;
  const i = Number(inch) || 0;
  return f * 12 + i;
}

function numOrUndef(n) {
  if (n === "" || n == null) return undefined;
  const v = Number(n);
  return Number.isFinite(v) ? v : undefined;
}

function ftInToLengthString(ft, inch) {
  const totalIn = inchesFromFtIn(ft, inch);
  if (totalIn <= 0) return undefined;
  return String(totalIn);
}

/**
 * @param {ReturnType<defaultPlanOptions>} opts
 * @param {{ savedProfileId?: string }} [meta]
 */
export function buildRoutingProfile(opts, meta = {}) {
  const profileId = meta.savedProfileId || opts.savedRoutingProfileId;
  const base = profileId
    ? { routingProfileId: Number(profileId) || profileId }
    : {};

  const routingType = opts.routingType || "Practical";
  const vehicleType = opts.vehicleType || "Truck";
  let truckDimensions = opts.truckPreset || "TrailerOrTwins53";
  if (truckDimensions !== "Custom" && opts.truckPreset !== "Custom") {
    truckDimensions = opts.truckPreset;
  } else {
    truckDimensions = "Custom";
  }

  const out = {
    ...base,
    routingType,
    vehicleType,
    truckDimensions,
    unitsOfMeasure: opts.unitsOfMeasure || "English",
    tollDiscouraged: opts.tollRoads === "avoid",
    isFerryDiscouraged: opts.ferries === "avoid",
    useTraffic: Boolean(opts.useTraffic),
    bordersOpen: Boolean(opts.bordersOpen),
    sideOfStreetAdherence: opts.sideOfStreetAdherence || "Off",
    hubRouting: Boolean(opts.hubRouting),
    useSites: Boolean(opts.useSites),
    highwayOnly: Boolean(opts.highwayOnly),
    useAvoidFavors: Boolean(opts.useAvoidFavors),
    overrideRestrictions: Boolean(opts.overrideRestrictions),
    lcv: Boolean(opts.multiTrailer),
    hazmatType: opts.hazmatType || "None",
    distanceUnits: "Miles",
  };

  if (opts.stateNationalNetwork) {
    out.classOverrides = "NationalNetwork";
  } else {
    out.classOverrides = "None";
  }

  const totalWeight = numOrUndef(opts.totalWeightLbs);
  if (totalWeight != null) out.totalWeight = totalWeight;
  const maxWidth = numOrUndef(opts.maxWidthIn);
  if (maxWidth != null) out.maxWidth = maxWidth;
  const maxHeight = inchesFromFtIn(opts.maxHeightFt, opts.maxHeightIn);
  if (maxHeight > 0) out.maxHeight = maxHeight;

  const truckAxles = numOrUndef(opts.truckAxles) ?? 3;
  const trailerAxles = numOrUndef(opts.trailerAxles) ?? 0;
  const trailerCount = numOrUndef(opts.trailerCount) ?? 0;
  out.numAxles = truckAxles + (trailerCount > 0 ? trailerAxles : 0);

  if (trailerCount > 0) {
    out.trailerConfig = { trailerCount };
  }

  const maxStraight = ftInToLengthString(opts.maxStraightLengthFt, opts.maxStraightLengthIn);
  if (maxStraight) out.maxStraightLength = maxStraight;
  const b2b = ftInToLengthString(opts.bumperToBumperFt, opts.bumperToBumperIn);
  if (b2b) out.bumperToBumperLength = b2b;
  if (truckDimensions === "Custom") {
    const legacy = ftInToLengthString(opts.legacyLengthFt, opts.legacyLengthIn);
    if (legacy) out.totalLength = Number(legacy);
  }

  if (opts.governorSpeedEnabled) {
    const g = numOrUndef(opts.governorSpeedMph);
    if (g != null) out.governorSpeedLimit = Math.round(g);
  }
  if (opts.elevationLimitEnabled) {
    const e = numOrUndef(opts.elevationLimitFt);
    if (e != null) out.elevationLimit = Math.round(e);
  }

  return out;
}

/**
 * Resolve ISO planned start + optional destination arrival window from time controls.
 * @param {ReturnType<defaultPlanOptions>} opts
 * @param {Date} [now]
 */
export function resolveTripTiming(opts, now = new Date()) {
  const mode = opts.timeMode || "none";
  if (mode === "none") {
    return { plannedStartTime: now.toISOString(), destinationArrival: null };
  }
  if (mode === "departNow") {
    return { plannedStartTime: now.toISOString(), destinationArrival: null };
  }
  const iso = combineLocalDateTime(opts.timeDate, opts.timeClock);
  if (!iso) {
    return { plannedStartTime: now.toISOString(), destinationArrival: null };
  }
  if (mode === "departure") {
    return { plannedStartTime: iso, destinationArrival: null };
  }
  if (mode === "arrival") {
    return { plannedStartTime: now.toISOString(), destinationArrival: iso };
  }
  return { plannedStartTime: now.toISOString(), destinationArrival: null };
}

/** @param {string} date yyyy-mm-dd from input[type=date] */
export function combineLocalDateTime(date, time) {
  const d = String(date || "").trim();
  const t = String(time || "").trim();
  if (!d || !t) return null;
  const parsed = new Date(`${d}T${t}`);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toISOString();
}

/**
 * @param {object} stop
 * @param {number} index
 * @param {number} total
 * @param {ReturnType<defaultPlanOptions>} opts
 */
export function mapStopType(index, total, opts) {
  if (index === 0) return "Origin";
  if (index === total - 1) return "Destination";
  return opts.stopOptionsMode === "waypoint" ? "Waypoint" : "Work";
}

/**
 * @param {ReturnType<defaultPlanOptions>} opts
 * @param {{
 *   name: string;
 *   stops: object[];
 *   savedProfileId?: string;
 *   toTmStop: (stop: object, index: number, total: number) => object;
 * }} input
 */
export function buildPlanTripBody(opts, input) {
  const { plannedStartTime, destinationArrival } = resolveTripTiming(opts);
  const routingProfile = buildRoutingProfile(opts, {
    savedProfileId: input.savedProfileId,
  });

  const total = input.stops.length;
  const stops = input.stops.map((s, i) => {
    const base = input.toTmStop(s, i, total);
    base.stopType = mapStopType(i, total, opts);
    if (destinationArrival && i === total - 1) {
      base.latestArrivalTime = destinationArrival;
      base.earliestArrivalTime = destinationArrival;
    }
    return base;
  });

  return {
    name: input.name,
    tmsTripId: input.name,
    region: "NA",
    plannedStartTime,
    stops,
    routingProfile,
  };
}

/** Short summary line for toolbar chip (maps-demos style). */
export function formatPlanOptionsSummary(opts) {
  const vt =
    VEHICLE_TYPE_OPTIONS.find((o) => o.value === opts.vehicleType)?.label ||
    opts.vehicleType;
  const rt = opts.routingType || "Practical";
  const toll = opts.tollRoads === "avoid" ? "Tolls avoided" : "Tolls incl.";
  const ferry = opts.ferries === "avoid" ? "Ferry avoided" : "Ferry incl.";
  const borders = opts.bordersOpen ? "Borders open" : "Borders closed";
  const preset =
    TRUCK_PRESETS.find((p) => p.value === opts.truckPreset)?.label || opts.truckPreset;
  return [vt, rt, preset, borders, toll, ferry].join(", ");
}

export function labelForTimeMode(mode) {
  const row = TIME_MODES.find((m) => m.value === mode);
  return row?.label || "Arrive/Depart";
}
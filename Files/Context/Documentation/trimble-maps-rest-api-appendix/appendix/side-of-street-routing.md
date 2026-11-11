---
title: "Side of Street Routing"
source_url: "https://developer.trimblemaps.com/restful-apis/appendix/side-of-street-routing/"
topic_slug: "side-of-street-routing"
last_updated: "December 3, 2025"
table_count: 1
fetched_at: "2026-11-03T23:38:46.537Z"
---

# Side of Street Routing

**Source:** https://developer.trimblemaps.com/restful-apis/appendix/side-of-street-routing/

**Structured tables:** [table-01-side-of-street-routing.csv](tables/side-of-street-routing/table-01-side-of-street-routing.csv) · [table-01-side-of-street-routing.json](tables/side-of-street-routing/table-01-side-of-street-routing.json)

The `sideOfStreetAdherence` parameter is used in multiple APIs to set the extent to which our routing algorithm will try to route to the side of the street where a stop is located. It can be set for the entire trip as part of the [Route Options](https://developer.trimblemaps.com/restful-apis/routing/route-reports/overview/), or for individual stops within a trip, as part of the Stop Location object in [POST method requests](https://developer.trimblemaps.com/restful-apis/routing/route-reports/post-route-reports/).

Below are the enum values for `sideOfStreetAdherence`.

[Watch Video](#)

##### Video

| Value | Description |
| --- | --- |
| Off | Will not re-route according to side of the street. This is the default value, except for school buses. |
| Minimal | Will increase a route leg by up to a maximum of 1/4 mile to avoid ending up on the wrong side of the street. |
| Moderate | Will increase a route leg by up to a maximum of 1/2 mile to avoid ending up on the wrong side of the street. |
| Average | Will increase a route leg by up to a maximum of 1 mile to avoid ending up on the wrong side of the street. |
| Strict | Will increase a route leg by up to a maximum of 5 miles to avoid ending up on the wrong side of the street. |
| Adhere | Will increase a route leg by up to a maximum of 10 miles to avoid ending up on the wrong side of the street. |
| StronglyAdhere | Will route the driver by any possible means to reach the correct side of the street. |

### School Bus Routing Profiles

*(Available in North America only. Requires license for school bus routing.)*

If the [Vehicle Routing Profile](https://developer.trimblemaps.com/restful-apis/developer-guide/how-to-guides/vehicle-routing-profiles/) is set to **Small School Bus** or **Conventional School Bus**, the `sideOfStreetAdherence` defaults to **Average**. This reduces the number of stops that require children to cross the road to board the bus.

*Last updated December 3, 2025.*

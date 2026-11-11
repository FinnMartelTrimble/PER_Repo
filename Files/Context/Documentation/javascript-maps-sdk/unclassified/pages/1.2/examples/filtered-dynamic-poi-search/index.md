---
title: "Filtered Dynamic POI Search"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/examples/filtered-dynamic-poi-search/"
section: "unclassified"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:44:17.492Z"
---
# Filtered Dynamic POI Search

This example demonstrates how to set up a POI layer to performs dynamic searches based on the map's current viewport after zooming and/or panning. This example also demonstrates how to filter the POI list which will be rendered by the layer. In this particular example, only fast food POIs from a predetermined list of brands will be rendered on the layer.

![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2026-11-03T23%3A44%3A14.752Z&SRS=EPSG%3A900913&INIT=true&WIDTH=256&HEIGHT=256&x=1201&y=1542&z=12)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=1202&y=1542&z=12)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=1201&y=1541&z=12)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=1202&y=1541&z=12)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=1201&y=1543&z=12)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=1200&y=1542&z=12)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=1202&y=1543&z=12)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=1200&y=1541&z=12)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=1203&y=1542&z=12)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=1200&y=1543&z=12)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=1203&y=1541&z=12)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=1203&y=1543&z=12)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=1201&y=1544&z=12)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=1202&y=1544&z=12)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=1200&y=1544&z=12)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=1204&y=1542&z=12)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=1204&y=1541&z=12)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=1203&y=1544&z=12)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=1204&y=1543&z=12)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=1204&y=1544&z=12)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/restaurant.png)

![](https://maps-sdk.trimblemaps.com/v1/img/north-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/west-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/east-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/south-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/zoom-plus-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/slider.png)

![](https://maps-sdk.trimblemaps.com/v1/img/zoom-minus-mini.png)

1 km

1 mi

[![](https://maps-sdk.trimblemaps.com/v1/img/trimblemaps-logo.png)© Trimble Inc.](https://developer.trimblemaps.com)| [© OpenMapTiles © OpenStreetMap contributors](https://www.openstreetmap.org/copyright) [© 1987 – 2026 HERE](https://maps.alk.com/Account/MapDataDisclaimer/)

### Select the Fast Food Locations You Wish to Display

Burger King McDonald's Wendy's Arby's
Subway Sonic Drive-In Taco Bell Domino's Pizza
White Castle Pizza Hut Papa John's Pizza Chick-Fil-A

---
title: "Road Surface Route Example"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/examples/road-surface-route-layer/"
section: "unclassified"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:45:27.438Z"
---
# Road Surface Route Example

This example demonstrates a map with a routing layer and a road surface route layer. On the road surface route layer, color coded road surface conditions are displayed along each route. You can add your route by pasting longitude and latitude pairs in the text box at the bottom of the page.

![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datadark&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=3&y=6&z=4)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datadark&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=3&y=5&z=4)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datadark&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=4&y=6&z=4)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datadark&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=4&y=5&z=4)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datadark&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=2&y=6&z=4)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datadark&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=2&y=5&z=4)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datadark&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=3&y=7&z=4)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datadark&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=3&y=4&z=4)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datadark&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=4&y=7&z=4)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datadark&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=4&y=4&z=4)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datadark&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=2&y=7&z=4)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datadark&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=5&y=6&z=4)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datadark&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=2&y=4&z=4)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datadark&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=5&y=5&z=4)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datadark&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=1&y=6&z=4)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datadark&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=1&y=5&z=4)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datadark&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=5&y=7&z=4)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datadark&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=5&y=4&z=4)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datadark&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=1&y=7&z=4)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datadark&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=1&y=4&z=4)

![](https://maps-sdk.trimblemaps.com/v1/img/north-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/west-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/east-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/south-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/zoom-plus-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/slider.png)

![](https://maps-sdk.trimblemaps.com/v1/img/zoom-minus-mini.png)

500 km

200 mi

[![](https://maps-sdk.trimblemaps.com/v1/img/trimblemaps-logo.png)© Trimble Inc.](https://developer.trimblemaps.com)| [© OpenMapTiles © OpenStreetMap contributors](https://www.openstreetmap.org/copyright) [© 1987 – 2026 HERE](https://maps.alk.com/Account/MapDataDisclaimer/), Road Surface: © 2026 AerisWeather, LLC

Base Layer

ALK Maps

Overlays

Road Surface Route
Route Layer

![](https://maps-sdk.trimblemaps.com/v1/img/layer-switcher-maximize.png)

![](https://maps-sdk.trimblemaps.com/v1/img/layer-switcher-minimize.png)

![](https://maps-sdk.trimblemaps.com/v1/img/loading.gif)

#### Add Route

Stops:  Add Route
Longitude and latitude are separated by a space. Points are separated by comma.

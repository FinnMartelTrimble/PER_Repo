---
title: "EU Toll Detail Report Example"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/examples/eu-toll-detail-report/"
section: "unclassified"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:40:20.509Z"
---
# EU Toll Detail Report Example

##### This example shows how to get EU Toll Detail Report in a route.

![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=3&DATASET=PCM_EU&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2026-11-03T23%3A40%3A11.087Z&SRS=EPSG%3A900913&INIT=true&WIDTH=256&HEIGHT=256&x=8&y=5&z=4)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=3&DATASET=PCM_EU&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=8&y=6&z=4)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=3&DATASET=PCM_EU&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=7&y=5&z=4)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=3&DATASET=PCM_EU&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=9&y=5&z=4)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=3&DATASET=PCM_EU&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=8&y=4&z=4)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=3&DATASET=PCM_EU&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=7&y=6&z=4)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=3&DATASET=PCM_EU&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=9&y=6&z=4)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=3&DATASET=PCM_EU&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=7&y=4&z=4)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=3&DATASET=PCM_EU&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=9&y=4&z=4)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=3&DATASET=PCM_EU&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=8&y=7&z=4)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=3&DATASET=PCM_EU&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=10&y=5&z=4)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=3&DATASET=PCM_EU&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=7&y=7&z=4)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=3&DATASET=PCM_EU&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=9&y=7&z=4)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=3&DATASET=PCM_EU&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=10&y=6&z=4)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=3&DATASET=PCM_EU&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=10&y=4&z=4)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=3&DATASET=PCM_EU&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=10&y=7&z=4)

![](https://maps-sdk.trimblemaps.com/v1/img/north-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/west-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/east-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/south-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/zoom-plus-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/slider.png)

![](https://maps-sdk.trimblemaps.com/v1/img/zoom-minus-mini.png)

500 km

200 mi

[![](https://maps-sdk.trimblemaps.com/v1/img/trimblemaps-logo.png)© Trimble Inc.](https://developer.trimblemaps.com)| [© OpenMapTiles © OpenStreetMap contributors](https://www.openstreetmap.org/copyright) [© 1987 – 2026 HERE](https://maps.alk.com/Account/MapDataDisclaimer/)

#### Loading...

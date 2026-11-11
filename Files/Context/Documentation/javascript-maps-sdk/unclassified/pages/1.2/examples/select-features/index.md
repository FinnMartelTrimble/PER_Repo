---
title: "Select Feature Example"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/examples/select-features/"
section: "unclassified"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:46:16.556Z"
---
# Select Feature Example

Select a feature on hover or click with the Control.SelectFeature on a vector layer.

![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2026-11-03T23%3A46%3A07.669Z&SRS=EPSG%3A900913&INIT=true&WIDTH=256&HEIGHT=256&x=6&y=12&z=5)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=7&y=12&z=5)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=6&y=11&z=5)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=6&y=13&z=5)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=7&y=11&z=5)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=7&y=13&z=5)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=5&y=12&z=5)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=8&y=12&z=5)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=5&y=11&z=5)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=5&y=13&z=5)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=8&y=11&z=5)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=8&y=13&z=5)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=6&y=14&z=5)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=7&y=14&z=5)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=5&y=14&z=5)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=8&y=14&z=5)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=9&y=12&z=5)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=9&y=11&z=5)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=9&y=13&z=5)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=9&y=14&z=5)

![](https://maps-sdk.trimblemaps.com/v1/img/north-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/west-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/east-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/south-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/zoom-plus-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/slider.png)

![](https://maps-sdk.trimblemaps.com/v1/img/zoom-minus-mini.png)

200 km

100 mi

[![](https://maps-sdk.trimblemaps.com/v1/img/trimblemaps-logo.png)© Trimble Inc.](https://developer.trimblemaps.com)| [© OpenMapTiles © OpenStreetMap contributors](https://www.openstreetmap.org/copyright) [© 1987 – 2026 HERE](https://maps.alk.com/Account/MapDataDisclaimer/)

Base Layer

Overlays

Vector Layer

![](https://maps-sdk.trimblemaps.com/v1/img/layer-switcher-maximize.png)

![](https://maps-sdk.trimblemaps.com/v1/img/layer-switcher-minimize.png)

-    Drag Map
-    Draw points
-    Draw lines
-    Draw polygons
-    Select features on hover
-    Select feature
    -   [x]  Select features in a box
    -   [ ]  Click out to unselect features

Use the shift key to select multiple features. Use the ctrl key to toggle selection on features one at a time. Note: the "clickout" option has no effect when "hover" is selected.

---
title: "Truck Routing"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/examples/truck-routing/"
section: "unclassified"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:47:31.210Z"
---
# Truck Routing

This example demonstrates how to use the various truck routing options and visualize how the routes are affected. First specify the desired routing options and truck dimensions using the form below. Next enter the address information for the departing location and click the "Add Stop" button, once the address has been geocoded it should appear in the box next to the address fields. Repeat this process one or more times for any waypoint locations and the destination in that order. When finished click the "Run Route" button.

![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=4&DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2026-11-03T23%3A47%3A22.274Z&SRS=EPSG%3A900913&INIT=true&WIDTH=256&HEIGHT=256&x=37&y=48&z=7)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=4&DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=37&y=47&z=7)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=4&DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=36&y=48&z=7)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=4&DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=36&y=47&z=7)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=4&DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=38&y=48&z=7)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=4&DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=38&y=47&z=7)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=4&DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=37&y=49&z=7)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=4&DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=36&y=49&z=7)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=4&DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=37&y=46&z=7)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=4&DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=36&y=46&z=7)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=4&DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=35&y=48&z=7)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=4&DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=35&y=47&z=7)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=4&DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=38&y=49&z=7)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=4&DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=38&y=46&z=7)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=4&DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=35&y=49&z=7)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=4&DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=35&y=46&z=7)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=4&DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=39&y=48&z=7)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=4&DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=39&y=47&z=7)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=4&DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=39&y=49&z=7)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?REGION=4&DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=39&y=46&z=7)

![](https://maps-sdk.trimblemaps.com/v1/img/north-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/west-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/east-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/south-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/zoom-plus-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/slider.png)

![](https://maps-sdk.trimblemaps.com/v1/img/zoom-minus-mini.png)

50 km

20 mi

[![](https://maps-sdk.trimblemaps.com/v1/img/trimblemaps-logo.png)© Trimble Inc.](https://developer.trimblemaps.com)| [© OpenMapTiles © OpenStreetMap contributors](https://www.openstreetmap.org/copyright)

**Region:** **Routing Options:**

Vehicle Type Truck Light Truck Automobile Routing Type Practical Shortest Route Optimization None Optimize All Stops Optimize Intermediate Stops

Discourage Tolls False True Class Overrides None 53' National Network Borders Open True False

Override Truck Restrictions False True Highway Only False True Hazardous Material Type None General Caustic Explosives Flammable Inhalants Radioactive

**Truck Dimensions:**

Measurement Units English Metric Height  Length  Width  Weight  Axles(2-14)

Street Address

City

State  Zip

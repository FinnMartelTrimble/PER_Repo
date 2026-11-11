---
title: "Weather Alerts Layer Example"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/examples/weather-alerts-layer/"
section: "unclassified"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:47:51.891Z"
---
# Weather Alerts Layer Example

This example demonstrates the use of the `ALKMaps.Layer.WeatherAlerts` layer, and how you can display popups with detailed alert information when an alert is clicked. This example also shows how you can customize both the default `ALKMaps.Control.WeatherAlertLegend` and `ALKMaps.Control.WeatherAlertOption` controls using external divs and custom css classes.

In order to display the Weather Alert information popups, you will need to use a `ALKMaps.Control.FeatureEvent` control to handle click events on the Weather Alert polygons. Once activated a `ALKMaps.Control.SelectFeature` or `ALKMaps.Control.FeatureEvent` control, will override any other event handling on the area of the map covered by features on the specified layer. This will prevent you from doing things such as panning if your mouse is located over one of these features. In order to handle this, you can temporarily deactivate the control. In this example we use the checkbox at the bottom of the page to demonstrate this functionality.

![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datalight&REGION=4&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2026-11-03T23%3A47%3A42.126Z&SRS=EPSG%3A900913&INIT=true&WIDTH=256&HEIGHT=256&x=3&y=6&z=4)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datalight&REGION=4&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=4&y=6&z=4)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datalight&REGION=4&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=3&y=5&z=4)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datalight&REGION=4&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=4&y=5&z=4)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datalight&REGION=4&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=3&y=7&z=4)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datalight&REGION=4&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=2&y=6&z=4)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datalight&REGION=4&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=4&y=7&z=4)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datalight&REGION=4&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=2&y=5&z=4)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datalight&REGION=4&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=2&y=7&z=4)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datalight&REGION=4&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=5&y=6&z=4)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datalight&REGION=4&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=5&y=5&z=4)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datalight&REGION=4&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=5&y=7&z=4)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datalight&REGION=4&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=3&y=8&z=4)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datalight&REGION=4&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=4&y=8&z=4)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datalight&REGION=4&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=2&y=8&z=4)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datalight&REGION=4&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=6&y=6&z=4)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datalight&REGION=4&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=5&y=8&z=4)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datalight&REGION=4&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=6&y=5&z=4)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datalight&REGION=4&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=6&y=7&z=4)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?VECTORSTYLE=datalight&REGION=4&DATASET=Current&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=6&y=8&z=4)

![](https://maps-sdk.trimblemaps.com/v1/img/north-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/west-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/east-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/south-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/zoom-plus-mini.png)

![](https://maps-sdk.trimblemaps.com/v1/img/slider.png)

![](https://maps-sdk.trimblemaps.com/v1/img/zoom-minus-mini.png)

500 km

200 mi

[![](https://maps-sdk.trimblemaps.com/v1/img/trimblemaps-logo.png)© Trimble Inc.](https://developer.trimblemaps.com)| [© OpenMapTiles © OpenStreetMap contributors](https://www.openstreetmap.org/copyright)

![](https://maps-sdk.trimblemaps.com/v1/img/loading.gif)

### NWS Alerts

Tornado Warning

Flood Advisory

Wind Advisory

Flash Flood Warning

Flood Warning

Rip Current Statement

Coastal Flood Advisory

Beach Hazards Statement

Flood Watch

Hydrologic Outlook

Coastal Flood Statement

Lake Wind Advisory

rainfall

weather

### Options

SeverityAllExtremeSevereModerateMinorUnknown

UrgencyAllImmediateExpectedFuturePastUnknown

CertaintyAllObservedLikely (>50%)Possible (<=50%)Unlikely (0)Unknown

Toggle FeatureEvent Control

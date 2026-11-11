---
title: "Weather Alerts Report and Services"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/examples/weather-alerts-services/"
section: "unclassified"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:48:02.283Z"
---
# Weather Alerts Report and Services

This example demonstrates how the weather alerts report can be used to retrieve any weather alerts intersecting with a given route. By selecting the point drawer from the navigation panel at the top of the map, you can also retrieve weather alerts for a given point by clicking a location on the map. These weather alerts will then be displayed in the text area below, in addition to any weather alerts with polygons being drawn on the map.

![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2026-11-03T23%3A47%3A51.425Z&SRS=EPSG%3A900913&INIT=true&WIDTH=256&HEIGHT=256&x=3&y=6&z=4)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=3&y=5&z=4)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=4&y=6&z=4)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=2&y=6&z=4)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=4&y=5&z=4)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=3&y=7&z=4)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=2&y=5&z=4)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=4&y=7&z=4)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=2&y=7&z=4)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=5&y=6&z=4)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=5&y=5&z=4)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=3&y=8&z=4)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=5&y=7&z=4)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=4&y=8&z=4)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=2&y=8&z=4)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=5&y=8&z=4)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=6&y=5&z=4)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=6&y=6&z=4)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=6&y=7&z=4)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=6&y=8&z=4)

Event Type: Flood Warning
Location : Clay, NE; Fillmore, NE; Hamilton, NE; Merrick, NE; Nance, NE; Polk, NE; York, NE

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

Event Type: Flood Watch
Location : Polk; Warren; Marion

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

Event Type: Flood Watch
Location : Polk

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

Event Type: Flood Watch
Location : Johnson; Washington

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

Event Type: Flood Warning
Location : Benton, IA; Iowa, IA

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

Event Type: Flood Warning
Location : Calcasieu, LA

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

![](https://maps-sdk.trimblemaps.com/v1/img/cloud-popup-relative.png)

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

### Weather Alerts

Event: Wind Advisory issued November 3 at 4:55PM EST until November 4 at 7:00PM EST by NWS Morristown TN Location(s) : Johnson; Cocke Smoky Mountains; Southeast Greene; Unicoi; Southeast Carter; Blount Smoky Mountains; Sevier Smoky Mountains; Southeast Monroe Severity: Moderate Urgency: Expected Certainty: Likely Event: Flood Warning issued November 3 at 2:50PM CST until November 4 at 3:00PM CST by NWS Hastings NE Location(s) : Clay, NE; Fillmore, NE; Hamilton, NE; Merrick, NE; Nance, NE; Polk, NE; York, NE Severity: Severe Urgency: Immediate Certainty: Likely Event: Coastal Flood Advisory issued November 3 at 11:25AM PST until November 9 at 1:00PM PST by NWS San Francisco CA Location(s) : San Francisco Severity: Minor Urgency: Expected Certainty: Likely Event: Beach Hazards Statement issued November 3 at 11:25AM PST until November 3 at 8:00PM PST by NWS San Francisco CA Location(s) : San Francisco Severity: Moderate Urgency: Expected Certainty: Likely Event: Coastal Flood Advisory issued November 3 at 11:25AM PST until November 9 at 1:00PM PST by NWS San Francisco CA Location(s) : North Bay Interior Valleys; San Francisco Bay Shoreline Severity: Minor Urgency: Expected Certainty: Likely Event: Beach Hazards Statement issued November 3 at 11:25AM PST until November 3 at 8:00PM PST by NWS San Francisco CA Location(s) : Coastal North Bay Including Point Reyes National Seashore; San Francisco Peninsula Coast; Northern Monterey Bay; Southern Monterey Bay and Big Sur Coast Severity: Moderate Urgency: Expected Certainty: Likely Event: Flood Watch issued November 3 at 10:27AM CST until November 7 at 12:00PM CST by NWS Des Moines IA Location(s) : Polk; Warren; Marion Severity: Severe Urgency: Future Certainty: Possible Event: Flood Watch issued November 3 at 10:27AM CST until November 7 at 2:00AM CST by NWS Des Moines IA Location(s) : Polk Severity: Severe Urgency: Future Certainty: Possible Event: Flood Watch issued November 3 at 10:25AM CST until November 6 at 4:00AM CST by NWS Quad Cities IA IL Location(s) : Johnson; Washington Severity: Severe Urgency: Future Certainty: Possible Event: Flood Warning issued November 3 at 10:21AM CST by NWS Quad Cities IA IL Location(s) : Benton, IA; Iowa, IA Severity: Severe Urgency: Expected Certainty: Likely Event: Flood Warning issued November 3 at 9:06AM CST until November 7 at 12:00AM CST by NWS Lake Charles LA Location(s) : Calcasieu, LA Severity: Severe Urgency: Immediate Certainty: Observed Event: Lake Wind Advisory issued November 3 at 2:24AM PST until November 3 at 4:00PM PST by NWS Reno NV Location(s) : Greater Lake Tahoe Area; Greater Lake Tahoe Area Severity: Moderate Urgency: Expected Certainty: Likely

---
title: "Routing Reports Example"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/examples/route-report/"
section: "unclassified"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:41:31.848Z"
---
# Routing Reports Example

![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2026-11-03T23%3A41%3A14.692Z&SRS=EPSG%3A900913&INIT=true&WIDTH=256&HEIGHT=256&x=3&y=6&z=4)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=3&y=5&z=4)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=4&y=6&z=4)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=2&y=6&z=4)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=4&y=5&z=4)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=3&y=7&z=4)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=2&y=5&z=4)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=4&y=7&z=4)![](HTTPS://pcmiler-c.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=2&y=7&z=4)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=5&y=6&z=4)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=5&y=5&z=4)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=3&y=8&z=4)![](HTTPS://pcmiler-a.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=5&y=7&z=4)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=4&y=8&z=4)![](HTTPS://pcmiler-b.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=2&y=8&z=4)![](HTTPS://pcmiler-d.alk.com/APIs/REST/v1.0/service.svc/maptile?DATASET=Current&VECTORSTYLE=transportation&FORMAT=image%2Fpng&DRAWERGROUPS=55&AUTHTOKEN=17CA0885B03A6B4FADBDC3D1A51DC0BD%7C2013-01-24T06%3A02%3A03.004Z&SRS=EPSG%3A900913&INIT=false&WIDTH=256&HEIGHT=256&x=5&y=8&z=4)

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

| State | Route | Miles | Hours | Interchange | Leg Miles | Leg Hours | Total Miles | Total Hours | Leg Tolls($) | Toll Plaza Abbr. |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Origin: | 1642 Brooklyn Avenue, 11210 Brooklyn, NY, Kings |  | 0:00 |  |  |  |  |  |   |   |
| NY | South Brooklyn Ave | 0.068 | 0:00 | \+ Brooklyn Ave Av H | 0.068 | 0:00 | 0.068 | 0:00 | 0.00 |   |
| NY | Right Av H | 0.248 | 0:01 | \+ Av H Flatbush Ave | 0.316 | 0:01 | 0.316 | 0:01 | 0.00 |   |
| NY | Right Flatbush Ave | 1.498 | 0:05 | \+ Flatbush Ave Church Ave | 1.814 | 0:06 | 1.814 | 0:06 | 0.00 |   |
| NY | Left Church Ave | 1.215 | 0:04 | \+ Church Ave McDonald Ave | 3.029 | 0:10 | 3.029 | 0:10 | 0.00 |   |
| NY | Right McDonald Ave | 0.871 | 0:03 | \+ McDonald Ave 20th St | 3.900 | 0:13 | 3.900 | 0:13 | 0.00 |   |
| NY | Keep left 20th St | 1.009 | 0:06 | \+ 20th St 3rd Ave | 4.909 | 0:19 | 4.909 | 0:19 | 0.00 |   |
| NY | Right 3rd Ave | 0.203 | 0:01 | \+ 3rd Ave Local | 5.112 | 0:20 | 5.112 | 0:20 | 0.00 |   |
| NY | Left Local roads | 0.022 | 0:00 | \+ Local Ramp | 5.134 | 0:20 | 5.134 | 0:20 | 0.00 |   |
| NY | Left Ramp | 0.135 | 0:00 | \+ Ramp I-278 | 5.269 | 0:21 | 5.269 | 0:21 | 0.00 |   |
| NY | West Gowanus Expy - I-278 | 3.857 | 0:05 | \+ I-278 I-278 | 9.126 | 0:26 | 9.126 | 0:26 | 0.00 |   |
| NY | West I-278 - Gowanus Expy | 2.497 | 0:03 | \+ I-278 I-278 | 11.623 | 0:29 | 11.623 | 0:29 | 0.00 |   |
| NY | West I-278 - Verrazzano-Narrows Bridge Upper Level | 0.190 | 0:00 | \+ I-278 I-278 | 11.813 | 0:29 | 11.813 | 0:29 | 65.10 | MTAB&T VNB(30) |
| NY | West I-278 - Pow Mia Memorial Hwy | 0.164 | 0:00 | \+ I-278 I-278 | 11.977 | 0:29 | 11.977 | 0:29 | 0.00 |   |
| NY | West I-278 - Pow Mia Memorial Hwy | 5.719 | 0:07 | \+ I-278 Exit 5 | 17.696 | 0:36 | 17.696 | 0:36 | 0.00 |   |
| NY | Keep right Exit 5 | 0.529 | 0:01 | \+ Exit 5 NY-440 | 18.225 | 0:37 | 18.225 | 0:37 | 0.00 |   |
| NY | South NY-440 - West Shore Expy | 6.955 | 0:08 | \+ NY-440 Exit 1 | 25.180 | 0:45 | 25.180 | 0:45 | 0.00 |   |
| NY | Keep right Exit 1 | 0.719 | 0:02 | \+ Exit 1 NY-440 | 25.899 | 0:47 | 25.899 | 0:47 | 0.00 |   |
| NY | South NY-440 - Korean War Veteran's Memorial Pkwy | 0.766 | 0:01 | (to NY/NJ State Line) | 26.665 | 0:48 | 26.665 | 0:48 | 0.00 |   |
| NJ | South Outerbridge Crossing - NJ-440 | 4.892 | 0:06 | \+ NJ-440 I-287 | 31.557 | 0:54 | 31.557 | 0:54 | 0.00 |   |
| NJ | North I-287 | 20.790 | 0:25 | \+ I-287 Exit 21B | 52.347 | 1:19 | 52.347 | 1:19 | 0.00 |   |
| NJ | Keep left Exit 21B | 1.436 | 0:04 | \+ Exit 21B I-78 | 53.783 | 1:22 | 53.783 | 1:22 | 0.00 |   |
| NJ | West I-78 | 29.833 | 0:36 | (to NJ/PA State Line) | 83.616 | 1:58 | 83.616 | 1:58 | 0.00 |   |
| PA | West I-78 | 1.309 | 0:02 | \+ I-78 I-78 | 84.925 | 2:00 | 84.925 | 2:00 | 0.00 |   |
| PA | West I-78 | 0.088 | 0:00 | \+ I-78 I-78 | 85.013 | 2:00 | 85.013 | 2:00 | 40.00 | DRJTBC I78 |
| PA | West I-78 | 75.092 | 1:27 | \+ I-78 Ramp | 160.105 | 3:26 | 160.105 | 3:26 | 0.00 |   |
| PA | Keep left Ramp | 0.752 | 0:02 | \+ Ramp I-81 | 160.857 | 3:28 | 160.857 | 3:28 | 0.00 |   |
| PA | South I-81 | 88.329 | 1:42 | (to PA/MD State Line) | 249.186 | 5:10 | 249.186 | 5:10 | 0.00 |   |
| MD | South I-81 | 11.891 | 0:14 | (to MD/WV State Line) | 261.077 | 5:24 | 261.077 | 5:24 | 0.00 |   |
| WV | South I-81 | 25.996 | 0:30 | (to WV/VA State Line) | 287.073 | 5:54 | 287.073 | 5:54 | 0.00 |   |
| VA | South I-81 | 323.944 | 6:14 | (to VA/TN State Line) | 611.017 | 12:08 | 611.017 | 12:08 | 0.00 |   |
| TN | South I-81 | 74.969 | 1:27 | \+ I-81 Exit 1B | 685.986 | 13:34 | 685.986 | 13:34 | 0.00 |   |
| TN | Keep right Exit 1B | 0.749 | 0:02 | \+ Exit 1B I-40 | 686.735 | 13:36 | 686.735 | 13:36 | 0.00 |   |
| TN | West I-40 | 52.576 | 1:01 | \+ I-40 Exit 368 | 739.311 | 14:37 | 739.311 | 14:37 | 0.00 |   |
| TN | Keep left Exit 368 | 0.649 | 0:02 | \+ Exit 368 I-75 | 739.960 | 14:39 | 739.960 | 14:39 | 0.00 |   |
| TN | South I-75 | 82.445 | 1:35 | \+ I-75 Exit 2 | 822.405 | 16:14 | 822.405 | 16:14 | 0.00 |   |
| TN | Keep right Exit 2 | 0.751 | 0:02 | \+ Exit 2 I-24 | 823.156 | 16:16 | 823.156 | 16:16 | 0.00 |   |
| TN | West I-24 | 14.203 | 0:16 | (to TN/GA State Line) | 837.359 | 16:32 | 837.359 | 16:32 | 0.00 |   |
| GA | West I-24 | 2.487 | 0:03 | \+ I-24 Exit 167 | 839.846 | 16:35 | 839.846 | 16:35 | 0.00 |   |
| GA | Keep left Exit 167 | 0.707 | 0:02 | \+ Exit 167 I-59 | 840.553 | 16:37 | 840.553 | 16:37 | 0.00 |   |
| GA | South I-59 | 19.471 | 0:21 | (to GA/AL State Line) | 860.024 | 16:58 | 860.024 | 16:58 | 0.00 |   |
| AL | South I-59 | 240.827 | 4:23 | (to AL/MS State Line) | 1100.851 | 21:21 | 1100.851 | 21:21 | 0.00 |   |
| MS | West I-59 | 171.692 | 3:07 | (to MS/LA State Line) | 1272.543 | 24:28 | 1272.543 | 24:28 | 0.00 |   |
| LA | South I-59 | 11.268 | 0:12 | \+ I-59 Exit 1A | 1283.811 | 24:40 | 1283.811 | 24:40 | 0.00 |   |
| LA | Keep right Exit 1A | 0.484 | 0:01 | \+ Exit 1A I-12 | 1284.295 | 24:41 | 1284.295 | 24:41 | 0.00 |   |
| LA | West I-12 | 84.541 | 1:33 | \+ I-12 Ramp | 1368.836 | 26:14 | 1368.836 | 26:14 | 0.00 |   |
| LA | Keep right Ramp | 0.618 | 0:02 | \+ Ramp I-10 | 1369.454 | 26:16 | 1369.454 | 26:16 | 0.00 |   |
| LA | West I-10 | 159.120 | 2:54 | (to LA/TX State Line) | 1528.574 | 29:09 | 1528.574 | 29:09 | 0.00 |   |
| TX | West I-10 | 81.640 | 1:29 | \+ I-10 Exit 798 | 1610.214 | 30:38 | 1610.214 | 30:38 | 0.00 |   |
| TX | Keep right Exit 798 | 0.201 | 0:01 | \+ Exit 798 I-10 Service | 1610.415 | 30:39 | 1610.415 | 30:39 | 0.00 |   |
| TX | West I-10 Service | 0.735 | 0:01 | \+ I-10 Service TX-146 | 1611.150 | 30:40 | 1611.150 | 30:40 | 0.00 |   |
| TX | South TX-146 | 5.890 | 0:07 | \+ TX-146 Ramp | 1617.040 | 30:47 | 1617.040 | 30:47 | 0.00 |   |
| TX | Keep left Ramp | 0.217 | 0:01 | \+ Ramp TX-146 | 1617.257 | 30:48 | 1617.257 | 30:48 | 0.00 |   |
| TX | South TX-146 - Robert C Lanier Frwy | 15.781 | 0:17 | \+ TX-146 Ramp | 1633.038 | 31:05 | 1633.038 | 31:05 | 0.00 |   |
| TX | Keep right Ramp | 0.373 | 0:01 | \+ Ramp TX-146 Service | 1633.411 | 31:06 | 1633.411 | 31:06 | 0.00 |   |
| TX | Merge right Bayport Blvd - TX-146 Service | 0.138 | 0:00 | \+ TX-146 Service Ramp | 1633.549 | 31:06 | 1633.549 | 31:06 | 0.00 |   |
| TX | Turn right Ramp | 0.031 | 0:00 | \+ Ramp FM Route 528 | 1633.580 | 31:06 | 1633.580 | 31:06 | 0.00 |   |
| TX | West FM Route 528 - E Nasa Pkwy | 3.586 | 0:05 | \+ FM Route 528 FM Route 528 | 1637.166 | 31:11 | 1637.166 | 31:11 | 0.00 |   |
| TX | West FM Route 528 - E Nasa Pkwy | 1.678 | 0:02 | \+ FM Route 528 Bypass TX-1 | 1638.844 | 31:13 | 1638.844 | 31:13 | 0.00 |   |
| TX | West Bypass TX-1 - Nasa Byp | 0.353 | 0:00 | \+ Bypass TX-1 Ramp | 1639.197 | 31:14 | 1639.197 | 31:14 | 0.00 |   |
| TX | Keep right Ramp | 0.210 | 0:01 | \+ Ramp FM Route 528 | 1639.407 | 31:14 | 1639.407 | 31:14 | 0.00 |   |
| TX | West FM Route 528 - E Nasa Pkwy | 5.479 | 0:09 | \+ FM Route 528 Ramp | 1644.886 | 31:23 | 1644.886 | 31:23 | 0.00 |   |
| TX | Keep right Ramp | 0.040 | 0:00 | \+ Ramp FM Route 518 | 1644.926 | 31:23 | 1644.926 | 31:23 | 0.00 |   |
| TX | West FM Route 518 - S Friendswood Dr | 1.550 | 0:02 | \+ FM Route 518 Local | 1646.476 | 31:25 | 1646.476 | 31:25 | 0.00 |   |
| TX | Left Local roads | 0.966 | 0:02 | 805 Cowards Creek Drive, Friendswood, TX 77546 | 1647.442 | 31:27 | 1647.442 | 31:27 | 0.00 |   |
|   | Arrive Loaded |   |   |   |   |   |   |   |   |   |
| Stop 1: | 805 Cowards Creek Drive, 77546 Friendswood, TX, Galveston |  | 0:00 | 105.10 | 1647.442 | 31:27 | 1647.442 | 31:27 |   |   |
| TX | East Cowards Creek Dr | 0.208 | 0:00 | \+ Cowards Creek Dr Sunset Dr | 0.208 | 0:00 | 1647.650 | 31:27 | 0.00 |   |
| TX | Left Sunset Dr | 0.503 | 0:01 | \+ Sunset Dr FM Route 2351 | 0.711 | 0:02 | 1648.153 | 31:28 | 0.00 |   |
| TX | Right W Edgewood Dr - FM Route 2351 | 4.145 | 0:07 | \+ FM Route 2351 I-45 Service | 4.856 | 0:08 | 1652.298 | 31:35 | 0.00 |   |
| TX | Left Gulf Frwy - I-45 Service | 0.949 | 0:02 | \+ I-45 Service Ramp | 5.805 | 0:10 | 1653.247 | 31:37 | 0.00 |   |
| TX | Keep left Ramp | 0.215 | 0:01 | \+ Ramp I-45 | 6.020 | 0:11 | 1653.462 | 31:37 | 0.00 |   |
| TX | North I-45 - Gulf Frwy | 9.940 | 0:12 | \+ I-45 Exit 40B | 15.960 | 0:23 | 1663.402 | 31:50 | 0.00 |   |
| TX | Keep right Exit 40B | 0.484 | 0:01 | \+ Exit 40B I-610 | 16.444 | 0:24 | 1663.886 | 31:51 | 0.00 |   |
| TX | East I-610 | 11.314 | 0:12 | \+ I-610 Exit 20A | 27.758 | 0:37 | 1675.200 | 32:03 | 0.00 |   |
| TX | Keep right Exit 20A | 0.232 | 0:01 | \+ Exit 20A I-69 | 27.990 | 0:37 | 1675.432 | 32:04 | 0.00 |   |
| TX | North I-69 - Eastex Frwy | 34.608 | 0:40 | \+ I-69 US-59 | 62.598 | 1:17 | 1710.040 | 32:44 | 0.00 |   |
| TX | North US-59 | 79.071 | 1:33 | \+ US-59 Exit 390 | 141.669 | 2:50 | 1789.111 | 34:17 | 0.00 |   |
| TX | Keep right Exit 390 | 0.543 | 0:01 | \+ Exit 390 US-59 | 142.212 | 2:52 | 1789.654 | 34:19 | 0.00 |   |
| TX | North US-59 - S Medford Dr | 5.271 | 0:06 | \+ US-59 Exit 386B | 147.483 | 2:58 | 1794.925 | 34:25 | 0.00 |   |
| TX | Keep right Exit 386B | 0.193 | 0:01 | \+ Exit 386B US-59 | 147.676 | 2:58 | 1795.118 | 34:25 | 0.00 |   |
| TX | North US-59 | 15.373 | 0:18 | \+ US-59 Ramp | 163.049 | 3:17 | 1810.491 | 34:44 | 0.00 |   |
| TX | Left Ramp | 0.171 | 0:00 | \+ Ramp US-59 | 163.220 | 3:17 | 1810.662 | 34:44 | 0.00 |   |
| TX | North US-59 - SW Stallings Dr | 7.657 | 0:09 | \+ US-59 Ramp | 170.877 | 3:27 | 1818.319 | 34:53 | 0.00 |   |
| TX | Keep right Ramp | 0.189 | 0:01 | \+ Ramp US-259 | 171.066 | 3:27 | 1818.508 | 34:54 | 0.00 |   |
| TX | North US-259 | 16.942 | 0:20 | \+ US-259 TX-315 | 188.008 | 3:47 | 1835.450 | 35:14 | 0.00 |   |
| TX | East TX-315 | 24.914 | 0:30 | \+ TX-315 Ramp | 212.922 | 4:17 | 1860.364 | 35:44 | 0.00 |   |
| TX | Left Ramp | 0.270 | 0:01 | \+ Ramp TX-149 | 213.192 | 4:18 | 1860.634 | 35:45 | 0.00 |   |
| TX | North TX-149 - Charles Thomas Pkwy | 1.493 | 0:02 | \+ TX-149 | 214.685 | 4:20 | 1862.127 | 35:47 | 0.00 |   |
| TX | North US-79 - Charles Thomas Pkwy | 1.641 | 0:02 | \+ US-79 Ramp | 216.326 | 4:22 | 1863.768 | 35:49 | 0.00 |   |
| TX | Keep right Ramp | 0.229 | 0:01 | \+ Ramp US-59 | 216.555 | 4:22 | 1863.997 | 35:49 | 0.00 |   |
| TX | North US-59 | 71.197 | 1:28 | \+ US-59 US-59 | 287.752 | 5:50 | 1935.194 | 37:17 | 0.00 |   |
| TX | North US-59 - Loop 59 | 21.441 | 0:26 | \+ US-59 I-369 Service | 309.193 | 6:16 | 1956.635 | 37:43 | 0.00 |   |
| TX | West I-369 Service - Chelf Rd | 0.179 | 0:00 | \+ I-369 Service Ramp | 309.372 | 6:16 | 1956.814 | 37:43 | 0.00 |   |
| TX | Keep left Ramp | 0.198 | 0:01 | \+ Ramp I-369 | 309.570 | 6:17 | 1957.012 | 37:44 | 0.00 |   |
| TX | North I-369 - Jarvis Pkwy | 3.408 | 0:04 | \+ I-369 Ramp | 312.978 | 6:21 | 1960.420 | 37:48 | 0.00 |   |
| TX | Keep right Ramp | 0.527 | 0:01 | \+ Ramp I-30 | 313.505 | 6:22 | 1960.947 | 37:49 | 0.00 |   |
| TX | East I-30 | 2.974 | 0:03 | (to TX/AR State Line) | 316.479 | 6:25 | 1963.921 | 37:52 | 0.00 |   |
| AR | East I-30 | 137.365 | 2:39 | \+ I-30 Exit 138A | 453.844 | 9:04 | 2101.286 | 40:31 | 0.00 |   |
| AR | Keep right Exit 138A | 0.955 | 0:02 | \+ Exit 138A I-440 | 454.799 | 9:06 | 2102.241 | 40:33 | 0.00 |   |
| AR | East E Belt - I-440 | 9.031 | 0:10 | \+ I-440 Exit 11A-B | 463.830 | 9:17 | 2111.272 | 40:44 | 0.00 |   |
| AR | Keep right Exit 11A-B | 0.221 | 0:01 | \+ Exit 11A-B Exit 11B | 464.051 | 9:17 | 2111.493 | 40:44 | 0.00 |   |
| AR | Keep right Exit 11B | 0.455 | 0:01 | \+ Exit 11B I-40 | 464.506 | 9:18 | 2111.948 | 40:45 | 0.00 |   |
| AR | East I-40 | 116.999 | 2:15 | \+ I-40 Exit 277 | 581.505 | 11:33 | 2228.947 | 43:00 | 0.00 |   |
| AR | Keep right Exit 277 | 0.679 | 0:02 | \+ Exit 277 I-55 | 582.184 | 11:35 | 2229.626 | 43:02 | 0.00 |   |
| AR | North I-55 | 64.769 | 1:15 | (to AR/MO State Line) | 646.953 | 12:50 | 2294.395 | 44:17 | 0.00 |   |
| MO | North I-55 | 65.864 | 1:12 | \+ I-55 Exit 66A | 712.817 | 14:02 | 2360.259 | 45:29 | 0.00 |   |
| MO | Keep right Exit 66A | 0.498 | 0:01 | \+ Exit 66A I-57 | 713.315 | 14:03 | 2360.757 | 45:30 | 0.00 |   |
| MO | North I-57 | 21.703 | 0:24 | (to MO/IL State Line) | 735.018 | 14:27 | 2382.460 | 45:54 | 0.00 |   |
| IL | North I-57 | 163.310 | 2:58 | \+ I-57 I-57 | 898.328 | 17:25 | 2545.770 | 48:52 | 0.00 |   |
| IL | North I-57 | 191.492 | 3:30 | \+ I-57 Exit 355 | 1089.820 | 20:55 | 2737.262 | 52:22 | 0.00 |   |
| IL | Keep right Exit 355 | 0.201 | 0:01 | \+ Exit 355 S Ashland Ave | 1090.021 | 20:55 | 2737.463 | 52:22 | 0.00 |   |
| IL | Merge right S Ashland Ave | 0.276 | 0:02 | \+ S Ashland Ave W 111th St | 1090.297 | 20:57 | 2737.739 | 52:24 | 0.00 |   |
| IL | Right W 111th St | 0.347 | 0:02 | 1219 West 111th Street, Chicago, IL 60643 | 1090.644 | 20:59 | 2738.086 | 52:26 | 0.00 |   |
|   | Arrive Loaded |   |   |   |   |   |   |   |   |   |
| Stop 2: | 1219 West 111th Street, 60643 Chicago, IL, Cook |  | 0:00 | 0.00 | 1090.644 | 20:59 | 2738.086 | 52:26 |   |   |
| IL | West W 111th St | 0.403 | 0:02 | \+ W 111th St S Marshfield Ave | 0.403 | 0:02 | 2738.489 | 52:28 | 0.00 |   |
| IL | Left S Marshfield Ave | 0.243 | 0:01 | \+ S Marshfield Ave Ramp | 0.646 | 0:04 | 2738.732 | 52:30 | 0.00 |   |
| IL | Keep left Ramp | 0.211 | 0:01 | \+ Ramp I-57 | 0.857 | 0:04 | 2738.943 | 52:30 | 0.00 |   |
| IL | South I-57 | 9.703 | 0:12 | \+ I-57 Exit 345B | 10.560 | 0:16 | 2748.646 | 52:42 | 0.00 |   |
| IL | Keep right Exit 345B | 0.516 | 0:01 | \+ Exit 345B I-80 | 11.076 | 0:17 | 2749.162 | 52:43 | 0.00 |   |
| IL | West I-80 | 140.369 | 2:33 | \+ I-80 Ramp | 151.445 | 2:51 | 2889.531 | 55:17 | 0.00 |   |
| IL | Keep right Ramp | 0.647 | 0:02 | \+ Ramp I-80 | 152.092 | 2:52 | 2890.178 | 55:18 | 0.00 |   |
| IL | West I-80 | 9.793 | 0:11 | (to IL/IA State Line) | 161.885 | 3:03 | 2899.971 | 55:29 | 0.00 |   |
| IA | West I-80 | 182.376 | 3:19 | \+ I-80 I-80 | 344.261 | 6:22 | 3082.347 | 58:48 | 0.00 |   |
| IA | West I-80 | 122.781 | 2:14 | (to IA/NE State Line) | 467.042 | 8:36 | 3205.128 | 61:02 | 0.00 |   |
| NE | West I-80 | 453.873 | 8:15 | (to NE/WY State Line) | 920.915 | 16:51 | 3659.001 | 69:17 | 0.00 |   |
| WY | West I-80 | 401.382 | 7:18 | (to WY/UT State Line) | 1322.297 | 24:09 | 4060.383 | 76:35 | 0.00 |   |
| UT | West I-80 | 73.394 | 1:20 | \+ I-80 Exit 123B-A | 1395.691 | 25:29 | 4133.777 | 77:55 | 0.00 |   |
| UT | Keep right Exit 123B-A | 0.638 | 0:02 | \+ Exit 123B-A Exit 123A | 1396.329 | 25:31 | 4134.415 | 77:57 | 0.00 |   |
| UT | Keep right Exit 123A | 0.630 | 0:02 | \+ Exit 123A Ramp | 1396.959 | 25:32 | 4135.045 | 77:58 | 0.00 |   |
| UT | Keep left Ramp | 0.503 | 0:01 | \+ Ramp UT-201 | 1397.462 | 25:33 | 4135.548 | 77:59 | 0.00 |   |
| UT | West UT-201 - 2100 South Frwy | 16.840 | 0:21 | \+ UT-201 I-80 | 1414.302 | 25:55 | 4152.388 | 78:21 | 0.00 |   |
| UT | West I-80 - W I 80 WB Fwy | 101.134 | 1:50 | (to UT/NV State Line) | 1515.436 | 27:45 | 4253.522 | 80:11 | 0.00 |   |
| NV | West I-80 - W I 80 WB Fwy | 410.031 | 7:27 | (to NV/CA State Line) | 1925.467 | 35:13 | 4663.553 | 87:39 | 0.00 |   |
| CA | West I-80 | 14.204 | 0:17 | \+ I-80 Ramp | 1939.671 | 35:30 | 4677.757 | 87:56 | 0.00 |   |
| CA | Keep right Ramp | 0.072 | 0:00 | \+ Ramp Truckee Border Station | 1939.743 | 35:30 | 4677.829 | 87:56 | 0.00 |   |
| CA | Straight Truckee Border Station | 0.316 | 0:01 | \+ Truckee Border Station Ramp | 1940.059 | 35:30 | 4678.145 | 87:56 | 0.00 |   |
| CA | Straight Ramp | 0.091 | 0:00 | \+ Ramp I-80 | 1940.150 | 35:31 | 4678.236 | 87:57 | 0.00 |   |
| CA | West I-80 | 181.285 | 3:38 | \+ I-80 I-80 | 2121.435 | 39:08 | 4859.521 | 91:34 | 0.00 |   |
| CA | West I-80 - San Francisco-Oakland Bay Brdg | 1.046 | 0:01 | \+ I-80 I-80 | 2122.481 | 39:09 | 4860.567 | 91:35 | 0.00 |   |
| CA | West I-80 - San Francisco-Oakland Bay Brdg | 5.436 | 0:07 | \+ I-80 I-80 | 2127.917 | 39:16 | 4866.003 | 91:42 | 30.50 | BATA BAY |
| CA | West James Lick Frwy - I-80 | 0.744 | 0:01 | \+ I-80 Exit 1A | 2128.661 | 39:17 | 4866.747 | 91:43 | 0.00 |   |
| CA | Keep left Exit 1A | 0.275 | 0:01 | \+ Exit 1A US-101 | 2128.936 | 39:18 | 4867.022 | 91:44 | 0.00 |   |
| CA | South Central Skwy - US-101 | 17.990 | 0:22 | \+ US-101 Exit 414B | 2146.926 | 39:40 | 4885.012 | 92:06 | 0.00 |   |
| CA | Keep right Exit 414B | 0.085 | 0:00 | \+ Exit 414B Ramp | 2147.011 | 39:40 | 4885.097 | 92:06 | 0.00 |   |
| CA | Keep left Ramp | 0.171 | 0:00 | \+ Ramp Ramp | 2147.182 | 39:40 | 4885.268 | 92:06 | 0.00 |   |
| CA | Keep right Ramp | 0.225 | 0:01 | \+ Ramp Fashion Island Blvd | 2147.407 | 39:41 | 4885.493 | 92:07 | 0.00 |   |
| CA | Left Fashion Island Blvd | 0.732 | 0:02 | \+ Fashion Island Blvd Mariners Island Blvd | 2148.139 | 39:43 | 4886.225 | 92:09 | 0.00 |   |
| CA | Left Mariners Island Blvd | 0.794 | 0:02 | \+ Mariners Island Blvd Reef Dr | 2148.933 | 39:44 | 4887.019 | 92:10 | 0.00 |   |
| CA | Right Reef Dr | 0.057 | 0:00 | \+ Reef Dr Lakeside Dr | 2148.990 | 39:45 | 4887.076 | 92:11 | 0.00 |   |
| CA | Right Lakeside Dr | 0.231 | 0:01 | 362 Lakeside Drive, San Mateo, CA 94404 | 2149.221 | 39:45 | 4887.307 | 92:11 | 0.00 |   |
|   | Arrive Loaded |   |   |   |   |   |   |   |   |   |
| Dest: | 362 Lakeside Drive, 94404 San Mateo, CA, San Mateo |  | 0:00 |  | 2149.221 | 39:45 | 4887.307 | 92:11 | 30.50 |   |

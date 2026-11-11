---
title: "Native Module Constants (React Native)"
source_url: "https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/react-native/native-module-constants/"
section: "react-native"
fetched_at: "2026-11-03T23:34:14.197Z"
---

# Native Module Constants (React Native)

The following Native Module Constants are shared among the APIs in our React Native module.

## AddressGeocodingError

| Exposed Constants |
| --- |
| INVALID |
| ADDR\_PARSE\_NOTOKEN |
| ADDR\_PARSE\_NONUM |
| ADDR\_PARSE\_NONAME |
| ADDR\_PARSE\_INVALID |
| ADDR\_CALC\_MULTOK |
| ADDR\_CALC\_NAMEMATCH |
| ADDR\_CALC\_NAMESPELL\_1 |
| ADDR\_CALC\_NAMESPELL\_2 |
| ADDR\_CALC\_NAMESPELL\_3 |
| ADDR\_CALC\_NAMESPELL |
| ADDR\_CALC\_ZIPMATCH |
| ADDR\_CALC\_ZIPCENT |
| ADDR\_CALC\_AFXPARITY |
| ADDR\_CALC\_AFXNOINPUT |
| ADDR\_CALC\_AFXNODATA |
| ADDR\_CALC\_AFXNOMATCH |
| ADDR\_CALC\_AFXBAD |
| ADDR\_CALC\_NUMPAR |
| ADDR\_CALC\_NUMUNKNOWN |
| ADDR\_CALC\_NUMRANGE |
| ADDR\_CALC\_TYPBAD |

## AddStopPurpose

| Overview |  |
| --- | --- |
| Description | A value describing how to incorporate a stop into a trip. |
| Supported on **React Native** Since Version | 10.14 |
| Type | Native Module Constants |

**Values**

| Exposed Constants | Description |
| --- | --- |
| NEW\_TRIP | Clears the current trip to add the stop(s). |
| NEW\_CURRENT\_DESTINATION | Inserts the stop as the current destination. |
| AFTER\_FINAL\_DESTINATION | Adds the stop to the end of the trip. |

**Examples**

Current trip: > Y -> Z
stopList: A B

> addStops(AddStopPurpose.NEW\_TRIP, stopList)

Trip after API call: A -> B

> addStops(AddStopPurpose.NEW\_CURRENT\_DESTINATION, stopList)

Trip after API call: A -> Y -> Z -> B

> addStops(AddStopPurpose.AFTER\_FINAL\_DESTINATION, stopList)

Trip after API call: Y -> Z -> A -> B

## AllowedVehicleType

| Exposed Constants |
| --- |
| NONE |
| COMMUTER |
| TRUCK |
| EMERGENCY |
| PEDESTRIAN |

## AlternateRouteSelectionResult

| Exposed Constants |
| --- |
| SELECTION\_SUCCESS |
| SELECTION\_FAILED\_INVALID\_TRIPID |
| SELECTION\_FAILED\_ROUTE\_PREVIEW\_SCREEN |
| SELECTION\_FAILED\_COPILOT\_NOT\_STARTED |
| SELECTION\_FAILED\_UNKNOWN |

## ArrivalStatus

| Exposed Constants |
| --- |
| APPROACHING |
| ARRIVED |

## AudioStream

| Overview |  |
| --- | --- |
| Description | An Android AudioStream native module constant. See android.media.AudioManager. |
| Supported on **React Native** Since Version | 10.14 |
| Type | Native Module Constant |

**Values**

| Exposed Constants | Description |
| --- | --- |
| STREAM\_ALARM | The audio stream for alarms. |
| STREAM\_DTMF | The audio stream for DTMF Tones. |
| STREAM\_MUSIC | The audio stream for music playback. |
| STREAM\_NOTIFICATION | The audio stream for notifications. |
| STREAM\_RING | The audio stream for the phone ring. |
| STREAM\_SYSTEM | The audio stream for system sounds. |
| STREAM\_VOICE\_CALL | The audio stream for phone calls. |

## AvoidRouting

| Exposed Constants |
| --- |
| STRONGLY\_AVOID |
| AVOID |
| NEUTRAL |
| FAVOR |
| STRONGLY\_FAVOR |

## ChevronDisplayType

| Exposed Constants |
| --- |
| NONE |
| CURRENT\_ROAD |
| DESTINATION |
| NEAREST\_TOWN |
| HEADING |
| LAT\_LON |
| NAME\_ADDRESS |
| NAME\_ZIPCODE |
| INSIGHTSTOP\_NOTE |
| CUSTOM |

## ComplianceLevel

| Exposed Constants |
| --- |
| STRICT |
| MODERATE |
| NONE |

## ConfigValidationResult

| Exposed Constants |
| --- |
| CONFIG\_PAIR\_OK |
| CONFIG\_KEY\_NOT\_ON\_WHITELIST |
| CONFIG\_VALUE\_INVALID\_FOR\_KEY |

## Dialog

| Overview |  |
| --- | --- |
| Description | The dialogs that can be called to the forefront of the CPIK libraries application. |
| Supported on **React Native** Since Version | 10.14 |
| Type | Native Module Constants |

**Values**

| Exposed Constants | Description |
| --- | --- |
| MAP\_NAVIGATION\_VIEW | Map Navigation dialog. This screen is the main navigation view where directions and the map are shown. |
| MAIN\_MENU | Main menu dialog. When calling the main menu, the settings options will be available to the user through the UI. |
| DRIVING\_MENU | Driving menu dialog. To show the driving menu, which includes a limited number of navigational view options. |
| FEATURES\_AND\_UPGRADES | Features and upgrades. This will bring CoPilot to the “in-app” purchase screen. |
| PREVIEW\_TRIP\_PLAN\_DIALOG | Shows a trip preview within the PLAN view. |
| PREVIEW\_TRIP\_MAP\_DIALOG | Shows a trip preview within the MAP view. |
| PREVIEW\_TRIP\_MAP\_NO\_WIDGET\_DIALOG | Shows a trip preview within the MAP view without widgets (map only—no buttons, menus or labels.) Only available when there are 2 or more stops. |
| SETTINGS\_MENU | The settings menu. |

## DriveSide

| Exposed Constants |
| --- |
| DRIVE\_SIDE\_UNAVAILABLE |
| DRIVE\_SIDE\_LEFT |
| DRIVE\_SIDE\_RIGHT |

## EnvironmentalZoneType

| Exposed Constants |
| --- |
| ZONE\_NONE |
| ZONE\_CONGESTION\_ROUTE\_THROUGH |
| ZONE\_CONGESTION\_STOP |
| ZONE\_ENVIRONMENTAL\_ROUTE\_THROUGH |
| ZONE\_ENVIRONMENTAL\_STOP |
| ZONE\_ULEZ\_ROUTE\_THROUGH |
| ZONE\_ULEZ\_STOP\_THROUGH |

## EUTunnelCode

| Exposed Constants |
| --- |
| INVALID |
| NONE |
| BCDE |
| CDE |
| DE |
| E |

## FavoriteType

| Exposed Constants |
| --- |
| GENERAL |
| HOME |
| WORK |

## FeatureStatus

| Exposed Constants |
| --- |
| LICENSED |
| UNLICENSED |
| UNLIMITED |
| UNKNOWN |

## GateType

| Overview |  |
| --- | --- |
| Description | Describes the entry/exit characteristics of a Gate for a Site. |
| Supported on **React Native** Since Version | 10.26 |
| Type | Native Module Constants |

**Values**

| Exposed Constants | Description |
| --- | --- |
| UNKNOWN | Entry/exit characteristics are not known. |
| ENTRY | Gate is used for entering the Site only. |
| EXIT | Gate is used for exiting the Site only. |
| TWO\_WAY | Gate can be used to enter or exit the Site. |

## GeocodeSearchType

| Overview |  |
| --- | --- |
| Description | A native module that allows different types of geocoding. Geocoding attempts to match user input with actual locations in the CoPilot map database. |
| Supported on **React Native** Since Version | 10.14 |
| Type | Native Module Constants |

**Values**

| Exposed Constants | Description |
| --- | --- |
| EXACT\_MATCH\_ONLY | Return only one stop. Will only return a stop that is an exact match to the input. |
| MULTI\_MATCH | Will return a list of stops which are closest to the given information. |
| BEST\_MATCH | Returns the best match geocoded stop from the given information. |

## GeocodeType

| Exposed Constants | Description |
| --- | --- |
| DEFAULT | If a user provides **an address only**, CoPilot will geocode the address (latitude/longitude coordinates will be generated). CoPilot will navigate to the closest road link to the coordinates and display the address entered. If a user provides **latitude/longitude coordinates only**, CoPilot will reverse geocode the coordinates (an address will be generated). CoPilot will navigate to the closest road link to the coordinates and display the geocoded address. If a user provides **both an address and coordinates**, CoPilot will: -   Geocode the address and compare the air distance between the geocoded address coordinates and the input latitude/longitude coordinates. -   If the street name in the address is within 1 mile of the input latitude/longitude coordinates, then CoPilot will navigate to the closest road link to the coordinates—on the road that matches the input street name. The input address is displayed in CoPilot. -   If the street name in the address is not within 1 mile of the input latitude/longitude coordinates, then CoPilot will send the error, “ERROR\_STREET\_NOT\_FOUND.” It will navigate to the closest road link to the input latitude/longitude coordinates, and display the input address. |
| ADDRESS\_ONLY | If latitude/longitude coordinates are provided, they will not be considered. |
| LAT\_LON\_ONLY | If an address is provided, it will not be considered. However, it will be displayed in CoPilot. |

## GeofenceActiveState

| Overview |  |
| --- | --- |
| Description | A native module of how routing through a geofence will be handled by CoPilot. `setRouteThroughEvent()` must also be set to true if GeofenceActiveState is set to `WARN` or `AVOID`. |
| Supported on **React Native** Since Version | 10.26 |
| Type | Native Module Constants |

**Values**

| Exposed Constants | Description |
| --- | --- |
| NONE | Do not take the geofence into account while routing. |
| WARN | Warn before routing through the geofence. |
| AVOID | Avoid routing through the geofence. |

## GeofenceNotification

| Overview |  |
| --- | --- |
| Description | A native module of notifications sent when the position enters or exits a geofence. |
| Supported on **React Native** Since Version | 10.26 |
| Type | Native Module Constants |

**Values**

| Exposed Constants | Description |
| --- | --- |
| NONE | No callbacks will be sent. |
| ENTER | Send a callback when entering the geofence, but not when exiting. |
| EXIT | Send a callback when exiting the geofence, but not when entering. |
| ENTER\_AND\_EXIT | Send callbacks both when entering and exiting the geofence. |

## GeofenceShape

| Overview |  |
| --- | --- |
| Description | An enum of the possible shapes of a geofence. |
| Supported on **React Native** Since Version | 10.26 |
| Type | Native Module Constants |

**Values**

| Exposed Constants | Description |
| --- | --- |
| CIRCLE | Defined by exactly two points. These points define the bounding square in which the circle lies. |
| POLYGON | Must have three or more points. Each point is connected in order, then closed to form the polygon. |

## GPSFixQuality

| Exposed Constants |
| --- |
| FIX\_NONE |
| FIX\_2D |
| AUTO |

## GPSStatus

| Exposed Constants |
| --- |
| NO\_FIX |
| FIX\_2D |
| FIX\_3D |

## HazmatType

| Exposed Constants |
| --- |
| NONE |
| GENERAL |
| EXPLOSIVE |
| INHALANT |
| RADIOACTIVE |
| CAUSTIC |
| FLAMMABLE |
| HARMFUL\_TO\_WATER |

## LaneMarker

| Exposed Constants |
| --- |
| DASHED |
| SOLID |

## LicenseActivationResponse

| Exposed Constants |
| --- |
| SUCCESS |
| FAILED\_DEVICEID\_TOO\_LONG |
| FAILED\_LICENSE\_EXPIRED |
| FAILED\_LICENSING\_NOT\_READY |
| FAILED\_GENERAL\_ERROR |
| FAILED\_INVALID\_LICENSE\_KEY |
| FAILED\_ROUTE\_IN\_PROGRESS |
| FAILED\_COPILOT\_NOT\_STARTED |
| FAILED\_AMS\_IN\_USE |
| FAILED\_LOGIN\_CANT\_REACH\_SERVER |
| FAILED\_LOGIN\_WILL\_EXPIRE |
| FAILED\_LOGIN\_INVALID\_CREDS |
| FAILED\_LOGIN\_DEVICE\_LIMIT\_REACHED |
| FAILED\_LOGIN\_NO\_ACTIVE\_LICENSES |

## LicenseFeature

| Exposed Constants |
| --- |
| FULL\_NAVIGATION |
| TRAFFIC |
| ADVANCED\_OPTIMIZATION |
| MAJOR\_REGION |
| FULL\_REGION |
| TRUCK\_HEAVY\_DUTY |
| TRUCK\_MEDIUM\_DUTY |
| TRUCK\_LIGHT\_DUTY |
| UNKNOWN |

## LicenseStatus

| Overview |  |
| --- | --- |
| Description | The list of all possible values that can be returned from LicenseMgr.getLicenseStatus(License). |
| Supported on **React Native** Since Version | 10.14 |
| Type | Native Module Constants |

**Values**

| Exposed Constants | Description |
| --- | --- |
| ACTIVATED | Licensed and activated. |
| WILL\_EXPIRE | Licensed and activated, but the license will expire. |
| DEACTIVATED | Licensed but not activated. |
| EXPIRED | The license exists, but is expired. |
| FAILED\_INVALID\_LICENSE\_KEY | The provided license key is invalid. |
| FAILED\_COPILOT\_NOT\_STARTED | Cannot retrieve the status because CoPilot is not started. |
| UNKNOWN | Other. |

## ManagedRouteState

| Exposed Constants |
| --- |
| UNKNOWN |
| ACTIVE |
| COMPLETE |
| CANCELLED |

## ManagedRouteType

| Exposed Constants |
| --- |
| ROUTESYNC |
| DISPATCH |
| USERCREATED |
| TRIPINSIGHT |

## MapDataComponent

| Overview |  |  |
| --- | --- | --- |
| Description | A component for a set of map data to optionally disable features such as POIs, Traffic, and SpeedLimit. |  |
| Supported on **React Native** Since Version | 10.14 |  |
| Type | Native Module Constants |  |

**Values**

| Exposed Constants | Description |
| --- | --- |
| COMPONENT\_POI | Indicates POI component in map data. |
| COMPONENT\_TRAFFIC | Indicates TRAFFIC component in map data. |
| COMPONENT\_SPEEDLIMIT | Indicates SPEEDLIMIT component in map data. |

## MapDownloadResponse

| Overview |  |  |
| --- | --- | --- |
| Description | A response to a request to download, pause, cancel, or delete a map. Responses provide information about the request’s result including specific reasons if it fails. |  |
| Supported on **React Native** Since Version | 10.14 |  |
| Type | Native Module Constants |  |

**Values**

| Return Code | Description |
| --- | --- |
| SUCCESS | Request successfully enqueued. |
| FAILURE\_INVALID\_CONNECTION | Device is using cellular data, but the “WiFiOnly” option is enabled. |
| FAILURE\_INVALID\_ARGUMENT | Arguments are invalid. Either the map set IDs are not valid, URL doesn’t exist or the input list is empty. |
| FAILURE\_MANAGER\_BUSY | Limitations of certain operations allow for only one request to be processed at a time. |
| FAILURE\_PREPROCESSING | Dialed to retrieve URL, inputs were invalid, the connection was invalid, or the manager is handling an operation. Check log for details. |
| FAILURE\_VALIDATION | Failed to validate request. This flag gets expanded on the codes below. |
| FAILURE\_VERSION | There was a version mismatch with what is being downloaded and the new request, or if performing a map addition, what is already installed. |
| FAILURE\_INSTALLED | The requested set is already installed. Please note this is only returned if all members of a set are installed. |
| FAILURE\_DOWNLOADING | The requested set is already downloading. |
| FAILURE\_DOWNLOADED | The requested set is already downloaded, pending installation. |
| FAILURE\_PAUSED | The requested set is paused. |
| FAILURE\_CANCELLED | The requested set is cancelled. |
| FAILURE\_UNLICENSED | The requested set is unlicensed for the user. |
| FAILURE\_ENQUEUE | Failed to add download to the download queue. |
| FAILURE\_INSUFFICIENT\_DISK\_SPACE | Insufficient disk space for the triggered download. |
| FAILURE\_PREINSTALLED | Attempted download request with pre-installed data. |
| FAILED\_GENERIC\_ERROR | Generic error, which should not be triggered unless no additional information could be collected. |
| WAITING\_ON\_STORAGE\_SPACE | This response is returned when: -   A map download is initiated. -   The user copies additional files to the device that reduce the available storage space to less than what is needed to complete the map download. -   The map download fails. |

## MapDownloadStatus

| Overview |  |
| --- | --- |
| Description | The status of a current download. This can be used to identify the status at any stage through the download map status process. |
| Supported on **React Native** Since Version | 10.14 |
| Type | Native Module Constants |

**Values**

| Exposed Constants | Description |
| --- | --- |
| STATUS\_UNKNOWN | Indicates map download status is unknown. |
| DOWNLOADING | Indicates the map is currently downloading. |
| SUCCEEDED | Indicates map download succeeded. |
| CANCELLED | Indicates map download has been cancelled. |
| FAILED | Indicates map download failed. |
| PAUSED | Indicates map download is currently paused. |
| NOT\_INITIATED | Indicates map download wasn’t started yet. |

## MapFeedbackClearStatus

| Exposed Constants |
| --- |
| SUCCESS |
| FAILURE |

## MapFeedbackSendStatus

| Exposed Constants |
| --- |
| SUCCESS |
| FAILURE\_JSON\_PARSE |
| FAILURE\_INVALID\_POI\_JSON |
| FAILURE\_STOPINFO\_NOT\_PROVIDED |
| FAILURE\_GENERIC\_ERROR |

## MapImageImportStatus

| Exposed Constants |
| --- |
| SUCCESS |
| FAILURE |

## MapMode

| Exposed Constants |
| --- |
| DAY |
| NIGHT |
| AUTO |

## MapOrientation

| Exposed Constants |
| --- |
| HEADING\_UP |
| NORTH\_UP |

## MapRegion

| Overview |  |  |
| --- | --- | --- |
| Description | Corresponds to a particular map data region. Once this information has been requested, the result can be used to identify a map data region. |  |
| Supported on **React Native** Since Version | 10.14 |  |
| Type | Native Module Constants |  |

**Values**

| Exposed Constants | Description |
| --- | --- |
| Error | Returns error for any MapRegion error. |
| AFRICA\_Southern\_Africa | Returns MapRegion for Southern Africa. |
| ASIA\_Southeast\_Asia | Returns MapRegion for South East Asia. |
| ASIA\_India | Returns MapRegion for India. |
| AUSTRALASIA\_Australasia | Returns MapRegion for Australasia. |
| AUSTRALASIA\_Australia | Returns MapRegion for Australia. |
| AUSTRALASIA\_New\_Zealand | Returns MapRegion for New Zealand. |
| CENTRAL\_AND\_SOUTH\_AMERICA\_Brazil | Returns MapRegion for Brazil. |
| EUROPE\_Europe | Returns MapRegion for Europe. |
| EUROPE\_Eastern\_Europe | Returns MapRegion for Eastern Europe. |
| EUROPE\_Western\_Europe | Returns MapRegion for Western Europe |
| EUROPE\_UK\_and\_Ireland | Returns MapRegion for UK and Ireland. |
| EUROPE\_Balkans | Returns MapRegion for Balkans. |
| EUROPE\_BeNeLux | Returns MapRegion for Belgium Netherlands and Luxembourg. |
| EUROPE\_Central\_Eastern\_Europe | Returns MapRegion for Central Eastern Europe. |
| EUROPE\_DACH | Returns MapRegion for Germany, Austria, Switzerland and Liechtenstein. |
| EUROPE\_France | Returns MapRegion for France. |
| EUROPE\_Greece | Returns MapRegion for Greece. |
| EUROPE\_Iberia | Returns MapRegion for Iberia. |
| EUROPE\_Italy | Returns MapRegion for Italy. |
| EUROPE\_Nordics | Returns MapRegion for Nordics. |
| EUROPE\_Poland | Returns MapRegion for Poland. |
| EUROPE\_Romania | Returns MapRegion for Romania. |
| EUROPE\_Russia | Returns MapRegion for Russia. |
| EUROPE\_Turkey | Returns MapRegion for Turkey. |
| EUROPE\_Ukraine | Returns MapRegion for Ukraine. |
| MIDDLE\_EAST\_Middle\_East | Returns MapRegion for Middle East. |
| NORTH\_AMERICA\_North\_America | Returns MapRegion for North America. |
| NORTH\_AMERICA\_United\_States | Returns MapRegion for United States. |
| NORTH\_AMERICA\_Canada | Returns MapRegion for Canada. |
| NORTH\_AMERICA\_Eastern | Returns MapRegion for Eastern. |
| NORTH\_AMERICA\_South | Returns MapRegion for South. |
| NORTH\_AMERICA\_Midwest | Returns MapRegion for Midwest. |
| NORTH\_AMERICA\_Plains\_and\_Rockies | Returns MapRegion for Plains And Rockies. |
| NORTH\_AMERICA\_Southwest | Returns MapRegion for South West. |
| NORTH\_AMERICA\_Northwest | Returns MapRegion for North West. |
| NORTH\_AMERICA\_Alaska | Returns MapRegion for Alaska. |
| NORTH\_AMERICA\_Hawaii | Returns MapRegion for Hawaii. |
| NORTH\_AMERICA\_Puerto\_Rico | Returns MapRegion for Puerto Rico. |

## MapViewType

| Overview |  |
| --- | --- |
| Description | An value that represents the options available for the navigational views within CoPilot. |
| Supported on **React Native** Since Version | 10.14 |
| Type | Native Module Constants |

**Values**

| Exposed Constants | Description |
| --- | --- |
| INVALID | Invalid view type, usually indicating that CoPilot service is in some invalid state. |
| SAFETY | Safety View |
| TWO\_DIMENSIONAL | CoPilot 2D Map View |
| THREE\_DIMENSIONAL | CoPilot 3D Map View |
| ITINERARY | CoPilot Itinerary View |
| TWO\_DIMENSIONAL\_ITINERARY\_SPLIT | CoPilot 2D and Itinerary split view. Only valid on tablet layouts. (Please note this Value is not supported in CoPilot v10) |
| TWO\_DIMENSIONAL\_SAFETY\_SPLIT | CoPilot 2D and Safety split view. Only valid on tablet layouts. |
| THREE\_DIMENSIONAL\_ITINERARY\_SPLIT | CoPilot 3D and Itinerary split view. Only valid on tablet layouts. (Please note this Value is not supported in CoPilot v10) |
| THREE\_DIMENSIONAL\_SAFETY\_SPLIT | CoPilot 3D and Safety split view. Only valid on tablet layouts. |
| TWO\_DIMENSIONAL\_NO\_WIDGETS | CoPilot 2D view with no widgets. (Map only, no buttons, menus or labels) |
| THREE\_DIMENSIONAL\_NO\_WIDGETS | CoPilot 3D view with no widgets. (Map only, no buttons, menus or labels) |

## MapZoomLevel

`LEVEL_18 is the maximum level for CoPilot 11 and later`

| Exposed Constants |
| --- |
| LEVEL\_1 - LEVEL\_20 |

## MapZoomLevelChangeResult

| Exposed Constants |
| --- |
| SUCCESS |
| FAILED\_INVALID\_MAPVIEW\_TYPE |
| FAILED\_INVALID\_LEVEL\_FOR\_REGION |

## MotionLockMode

| Overview |  |
| --- | --- |
| Description | A value representing the Motion Lock UI mode that CoPilot will apply when motion lock is activated. |
| Supported on **React Native** Since Version | 10.14 |
| Type | Native Module Constants |

**Values**

| Exposed Constants | Description |
| --- | --- |
| ALL\_UI\_UNLOCK | Unlock all UI, do not lock any UI elements when traveling above the threshold speed. |
| ALL\_UI\_LOCK | Lock all UI when traveling above the defined threshold speed. This will also disable all pop ups except for the destination arrival pop up. All action required pop-ups have a default decision which will be followed if they are shown. |
| ONLY\_DRIVING\_UI\_ACCESS | Only allow access to driving functions. This will Lock access to the entire UI with the exception of the following: Driving Menu → 2D/3D Driving menu → Directions/Safety Driving Menu → Clear Destination Driving Menu → Close Zoom buttons on map Reset to current location button on map POI Alert button on map Popups Map drag/swipe/pan/multi touch Sound mute button Mapsure button on navigation dialog This is the default mode available within the CoPilot UI. |
| ONLY\_DRIVING\_UI\_ACCESS\_EXTEND | ONLY\_DRIVING\_UI\_ACCESS plus access to the following (disable keyboard): Driving Menu → Find POIs Main POI categories Search All More Categories Driving Menu → My Route → Alternate Go (Green circular button on plan trip screen) Traffic Bar and traffic refresh button Buttons in flow traffic map except for the setting button |
| PASSENGER\_MODE | Allow a temporary disablement of Motion Lock when used by a passenger. Motion Lock settings should be resumed upon restarting CoPilot. When this mode is set, all UI will be unlocked. Once the application is re-launched CoPilot will resume in the previous MotionLock mode. To enable this mode the following configuration is required to be set within the user.cfg: `[User Settings]` `“EnablePassengerMode”=1` Once this is set this mode being passed will replicate the user selecting the passenger mode button within the UI. |

## MotionLockSpeedThreshold

| Overview |  |
| --- | --- |
| Description | The possible values for the driving speed required to activate Motion Lock, which locks the navigation map when the vehicle is in motion. This is a required parameter for the setMotionLockSpeedThreshold method. |
| Supported on **React Native** Since Version | 10.14 |
| Type | Native Module Constants |

**Values**

| Exposed Constants | Description |
| --- | --- |
| LEVEL\_NOT\_SET | The threshold is not set. |
| NO\_SPEED | Motion Lock is controlled by the integrated application. Once set and enabled, Motion Lock functionality will be enabled when static. The widget within the UI will also be disabled and only API calls can update the Motion Lock functionality. |
| LEVEL\_1 | Motion Lock enables at 5 mph. |
| LEVEL\_2 | Motion Lock enables at 10 mph. |
| LEVEL\_3 | Motion Lock enables at 15 mph. |
| LEVEL\_4 | Motion Lock enables at 20 mph. |

## NoteType

| Overview |  |
| --- | --- |
| Description | Describes how a Note will be shared with the driver in the CoPilot UI. |
| Supported on **React Native** Since Version | 10.26 |
| Type | Native Module Constants |

**Values**

| Exposed Constants | Description |
| --- | --- |
| UNKNOWN | Default uninitialized type. No action. |
| NONE | Do nothing in the CoPilot UI. |
| VISUAL | Display message screen with note title and content. |
| TTS | Play Text-to-Speech (TTS) using note content. |
| VISUAL\_AND\_TTS | Display VISUAL and play TTS asynchronously. |

## OptimizationDeliveryType

| Overview |  |
| --- | --- |
| Description | A native module representing the [type of optimization delivery](https://developer.trimblemaps.com/copilot-navigation/feature-guide/advanced-features/advanced-route-optimization/#multiple-time-windows), whether single time window, dual time window or single time window with block time. |
| Supported on **React Native** Since Version | 10.14 |
| Type | Native Module Constants |

**Values**

| Exposed Constants | Description |
| --- | --- |
| OPT\_WITH\_SINGLE\_TIMEWINDOW | Stop having single time window…Second time window parameter will be ignored. |
| OPT\_WITH\_DUAL\_TIMEWINDOW | Stop having dual time window. OptInStop.mOpt2ndTimeOrBlockWindowStart and OptInStop.mOpt2ndTimeOrBlockWindowEnd contain the second time window. |
| OPT\_WITH\_BLOCKTIMEWINDOW | Stop having single time window with block time window. OptInStop.mOpt2ndTimeOrBlockWindowStart and OptInStop.mOpt2ndTimeOrBlockWindowEnd contain the block time window. |

## OptimizationError

| Overview |  |
| --- | --- |
| Description | This is being sent by the optimization engine when encountering an error with the optimization process. Optimization will stop after receiving any of these errors. |
| Supported on **React Native** Since Version | 10.14 |
| Type | Native Module Constants |

**Values**

| Exposed Constants | Description |
| --- | --- |
| OPT\_NONGEOCODABLE\_HEADER\_STOPS | Start/End stop cannot be used in the optimization. It means either it is an incorrect latitude/longitude, in the wrong format, outside of the CoPilot map region or the distance between the start and end locations is outside of our [MaxAirTravelMile](https://developer.trimblemaps.com/copilot-navigation/feature-guide/advanced-features/advanced-route-optimization/#optimization-configuration-options) configuration. |
| OPT\_TIMEOUT | Optimization timed out before optimization finished. |
| OPT\_CANCEL | Optimization is stopped by calling Optimization.stop() method before optimization finished. |

## OptimizationNotification

| Overview |  |
| --- | --- |
| Description | This is being sent by the optimization engine to the CPIK libraries application to provide optimization progress. |
| Supported on **React Native** Since Version | 10.14 |
| Type | Native Module Constants |

**Values**

| Exposed Constants | Description |
| --- | --- |
| OPT\_GEOCODE\_STARTED | Optimization engine started geocoding of the stops. |
| OPT\_GEOCODE\_FINISHED | Optimization engine finished geocoding of the stops. |
| OPT\_DELIVERY\_24HOURS | Delivery time for all the stops are more than 24 hours. |

## OptimizationStatus

| Overview |  |
| --- | --- |
| Description | Responses from a request for optimization. |
| Supported on **React Native** Since Version | 10.14 |
| Type | Native Module Constants |

**Values**

| Exposed Constants | Description |
| --- | --- |
| SUCCESS | Request to optimization is successful. |
| FAILED\_OPT\_ALREADY\_RUNNING | Optimization is already running. Cannot initiate second instance of the optimization. |
| FAILED\_OPT\_UNLICENSED | Optimization feature is not licensed in CoPilot. |
| FAILED\_GENERAL\_ERROR | Optimization request failed due to unknown error. |

## OptimizationStopError

| Overview |  |
| --- | --- |
| Description | This is being sent by the optimization engine when encountering an error with an individual stop. Optimization will still continue after sending the stop error. |
| Supported on **React Native** Since Version | 10.14 |
| Type | Native Module Constants |

**Values**

| Exposed Constants | Description |
| --- | --- |
| ERROR\_MAXDISTANCE | Stop is more than 100 miles away from route. This stop will be removed from the optimization list. “Max Distance” configuration: By default CoPilot sets the max distance as 100 miles, which is measured as a matrix of all stops to identify any that are potentially incorrect locations. This means that if a destination is over 100 miles away from all other stops, it will be removed from the optimization. To change the default value add the following section to the [user.cfg](https://developer.trimblemaps.com/copilot-navigation/feature-guide/operating-features/configuration-options/#usercfg) file \[Optimization\] `"MaxAirTravelMile"=100` |
| ERROR\_DELIVERY\_MIDNIGHT | Delivery time for the given stop is passing through midnight. |
| ERROR\_TIME\_WINDOW | Stop’s end time is earlier than its own start time or the start time of the trip. |
| ERROR\_WAIT\_TIME | Wait time for a regular stop is more than 30 minutes or wait time for a break stop is more than 2 hours. |
| ERROR\_GEOCODE | Stop could not be geocoded. |
| ERROR\_BREAK\_INSERT | Stop was marked as a break stop but could not be inserted into the end sequence. |
| ERROR\_INVALID\_STATIC | Stop was marked as static but was not placed in the beginning or at the end of the input sequence. |

## PlaceGeocodingError

| Exposed Constants |
| --- |
| INVALID |
| PLACE\_PARSE\_NOTOKEN |
| PLACE\_PARSE\_STATEONLY |
| PLACE\_PARSE\_BADZIP |
| PLACE\_CALC\_BADSTATE |
| PLACE\_CALC\_BADZIP |
| PLACE\_CALC\_BADCITY |
| PLACE\_CALC\_STATEZIP |
| PLACE\_CALC\_CITYZIP |
| PLACE\_CALC\_NOEXACT |
| PLACE\_CALC\_NOZIPS |
| PLACE\_CALC\_NOGRIDS |
| PLACE\_CALC\_POBOXNOADDR |
| PLACE\_CALC\_DIFFADDRLATLONG |
| PLACE\_CALC\_BADSPLC |

## POIAlertDistance

| Exposed Constants |
| --- |
| INVALID |
| TWOTENTHS\_MILE |
| HALF\_MILE |
| ONE\_MILE |
| THREE\_MILES |
| TEN\_MILES |
| TWENTYFIVE\_MILES |
| HALF\_KILOMETER |
| ONE\_KILOMETER |
| TWO\_KILOMETERS |
| FIVE\_KILOMETERS |
| SIXTEEN\_KILOMETERS |
| FOURTY\_KILOMETERS |

## POIAlertLocation

| Exposed Constants |
| --- |
| INVALID |
| ON\_ROUTE |
| NEAR\_ROUTE |

## POIDisplayType

| Exposed Constants |
| --- |
| NEVER |
| WHEN\_STOPPED |
| ALWAYS |

## POIIntegrationResult

| Exposed Constants |
| --- |
| SUCCESS |
| JSON\_PARSE\_ERROR |
| INVALID\_POI\_JSON |

## RestrictedZonePreference

| Exposed Constants |
| --- |
| AVOID |
| ALLOW |
| WARN |

## RoadArea

| Exposed Constants |
| --- |
| URBAN |
| RURAL |

## RoadClass

| Exposed Constants |
| --- |
| NONE |
| CLOSED |
| INTERSTATE |
| DIVIDED\_HIGHWAY |
| PRIMARY |
| FERRY |
| SECONDARY |
| RAMP |
| LOCAL |

## RoadPriority

| Exposed Constants |
| --- |
| HIGH |
| LOW |
| VERY |

## RoadSubClass

| Exposed Constants |
| --- |
| NONE |
| ROUNDABOUT |
| BRIDGE |
| TUNNEL |

## RoutePreviewMode

| Exposed Constants |
| --- |
| NO\_PREVIEW |
| PREVIEW\_TRIP\_PLAN |
| PREVIEW\_TRIP\_MAP |
| PREVIEW\_TRIP\_MAP\_NO\_WIDGET |

## RouteSyncError

| Exposed Constants |
| --- |
| LICENSING\_ERROR |
| ROUTING\_ERROR |
| UNKNOWN\_ERROR |

## RoutingProfileAdditionResult

| Overview |  |
| --- | --- |
| Description | A return value specifying the result of an attempt to add a routing profile. |
| Supported on **React Native** Since Version | 10.14 |
| Type | Native Module Constants |

**Values**

| Exposed Constants | Description |
| --- | --- |
| SUCCESS | The addition was successful. |
| FAILED\_CANNOT\_ADD\_DEFAULT | The addition failed, you cannot add a profile named “default”. |
| FAILED\_PROFILE\_EXISTS | The addition failed, the profile name already exists, and the overwrite parameter was set to false. |
| FAILED\_UNKNOWN\_ERROR | The addition failed, due to an unknown error. |
| FAILED\_VEHICLE\_TYPE\_NOT\_LICENSED | The vehicle type of the added profile is not licensed. |
| FAILED\_COPILOT\_NOT\_STARTED | The addition failed because CoPilot has not yet started. |
| FAILED\_UNKNOWN | The addition failed, due to an unknown error. |

## RoutingProfileDeletionResult

| Overview |  |
| --- | --- |
| Description | A return value specifying the result of an attempt to delete a routing profile. |
| Supported on **React Native** Since Version | 10.14 |
| Type | Native Module Constants |

**Values**

| Exposed Constants | Description |
| --- | --- |
| SUCCESS | The profile was successfully deleted. |
| FAILED\_NAME\_EMPTY | The deletion failed, because the name provided was empty. |
| FAILED\_PROFILE\_NOT\_FOUND | The deletion failed because a profile with the given name was not found. |
| FAILED\_CANNOT\_DELETE\_DEFAULT | The deletion failed because you cannot delete the default profile. |
| FAILED\_DB\_ERROR | The deletion failed due to an internal database error. |
| FAILED\_COPILOT\_NOT\_STARTED | The deletion failed because CoPilot has not yet started. |
| FAILED\_UNKNOWN | The deletion failed due to an unknown error. |

## RoutingType

| Exposed Constants |
| --- |
| QUICKEST “Practical” |
| SHORTEST |
| FASTEST |

## SafetyCameraAlertRange

| Exposed Constants |
| --- |
| SHORT |
| MEDIUM |
| LONG |

## SideBarDisplayType

| Exposed Constants |
| --- |
| ELEVATION |
| ESTIMATED\_TRAVEL\_TIME |
| HEADING |
| SPEED |
| ESTIMATED\_TIME\_ARRIVAL |
| DISTANCE |

## SingleSearchError

| Exposed Constants |
| --- |
| OK |
| FAILURE\_INIT |
| FAILURE\_WEBSERVICE |
| FAILURE\_CONNECT |
| FAILURE\_INVALID\_JSON |
| FAILURE\_DATA\_NOT\_LICENSED\_OR\_NOT\_INSTALLED |
| FAILURE\_DATA\_NOT\_AVAILABLE\_FOR\_RESULT |
| FAILURE\_GENERIC |

## SoundType

| Overview |  |
| --- | --- |
| Description | An native module constant of sounds. |
| Supported on **React Native** Since Version | 10.14 |
| Type | Native Module Constant |

**Values**

| Exposed Constants | Description |
| --- | --- |
| BUTTON\_CLICK | Button click sound. |
| SPEED\_LIMIT\_WARNING | Speed limit warning sound. |
| AT\_TURN\_WARNING | At turn warning sound. |
| RESTRICTED | Restriction warning sound. |
| WARNING | Warning sound. |
| CP\_WELCOME | CoPilot welcome sound. |
| CP\_WELCOME\_LIVE | CoPilot welcome sound. |
| CP\_WELCOME\_PRO | CoPilot welcome sound. |
| CP\_WELCOME\_LIVE\_PRO | CoPilot live welcome sound. |
| CP\_WELCOME\_TRUCK | CoPilot Truck welcome sound. |
| CP\_WELCOME\_LIVE\_TRUCK | CoPilot Truck live welcome sound. |
| DETOUR | Detour sound. |
| CANCEL\_DETOUR | Cancel Detour sound. |
| AVOID\_ROAD | Avoid road warning sound. |
| AVOID\_CANCEL | Avoid canceled warning sound. |
| NEW\_MESSAGE | New message received sound. |
| MESSAGE\_SENT | Message sent sound. |
| ARRIVED | Arrived sound. |
| OFF\_ROUTE | Off route warning sound. |
| LONDON\_CONGESTION | London Congestion zone warning sound. |
| CONGESTION | Congestion warning sound. |
| LOW\_EMISSION | Low Emission warning sound. |
| NO\_SOUND | No sound type. |

* * *

## SpeedThreshold

| Exposed Constants |
| --- |
| LEVEL\_0 |
| LEVEL\_1 |
| LEVEL\_2 |
| LEVEL\_3 |
| LEVEL\_4 |
| LEVEL\_5 |

## StopArrivalStatus

| Exposed Constants |
| --- |
| UNKNOWN |
| EARLY |
| ON\_TIME |
| AT\_RISK |
| LATE |

## StopSide

| Exposed Constants |
| --- |
| UNKNOWN |
| LEFT |
| RIGHT |

## StopSideAdherenceLevel

| Exposed Constants |
| --- |
| OFF |
| MINIMAL |
| MODERATE |
| AVERAGE |
| STRICT |
| ADHERE |
| STRONGLY\_ADHERE |

## TollRoads

| Exposed Constants |
| --- |
| ALWAYS\_AVOID |
| IF\_NECESSARY |
| NO\_RESTRICTION |

## TruckRestrictionType

| Exposed Constants |
| --- |
| TRUCK\_RESTRICTION\_UNKNOWN |
| TRUCK\_RESTRICTION\_ROAD |
| TRUCK\_RESTRICTION\_DESTINATION |
| TRUCK\_COMMERCIALLY\_PROHIBITED\_DESTINATION |
| TRUCK\_HAZMAT\_RESTRICTION\_ROAD |
| TRUCK\_LOW\_BRIDGE |

## TruckWarningType

| Exposed Constants |
| --- |
| NO\_UTURN |
| NO\_LEFT |
| NO\_RIGHT |
| PROTECTED\_OVERTAKING\_EXTRA\_LANE |
| PROTECTED\_OVERTAKING\_EXTRA\_LANE\_RIGHTSIDE |
| PROTECTED\_OVERTAKING\_EXTRA\_LANE\_LEFTSIDE |
| LANE\_MERGE\_RIGHT |
| LANE\_MERGE\_LEFT |
| LANE\_MERGE\_CENTER |
| RAILWAY\_CROSSING\_PROTECTED |
| RAILWAY\_CROSSING\_UNPROTECTED |
| ROAD\_NARROWS |
| SHARP\_CURVE\_RIGHT |
| SHARP\_CURVE\_LEFT |
| STEEP\_HILL\_UPWARDS |
| STEEP\_HILL\_DOWNWARDS |
| LATERAL\_WIND |
| RISK\_OF\_GROUNDING |
| ACCIDENTAL\_HAZARD |
| TREE\_OVERHANG |
| TRUCK\_PETROL\_STATION |
| TRUCK\_RESTAURANT |

## TurnArrowImage

| Overview |  |
| --- | --- |
| Description | The turn arrow images used by CoPilot. |
| Supported on **React Native** Since Version | 10.14 |
| Type | Native Module Constants |

**Values**

| ID | Exposed Constants | V9 Image | V10 Image |
| --- | --- | --- | --- |
| 0 | **NONE** |  |  |
| 1 | **STRAIGHT** | ![image1](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image1.png) | ![image1](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image1.png) |
| 2 | **TURN\_LEFT** | ![image2](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image2.png) | ![image2](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image2.png) |
| 3 | **TURN\_RIGHT** | ![image3](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image3.png) | ![image3](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image3.png) |
| 4 | **SLIGHT\_LEFT** | ![image4](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image4.png) | ![image4](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image4.png) |
| 5 | **SLIGHT\_RIGHT** | ![image5](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image5.png) | ![image5](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image5.png) |
| 6 | **SHARP\_LEFT** | ![image6](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image6.png) | ![image6](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image6.png) |
| 7 | **SHARP\_RIGHT** | ![image7](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image7.png) | ![image7](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image7.png) |
| 8 | **LEFTSIDE\_UTURN** | ![image8](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image8.png) | ![image8](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image8.png) |
| 9 | **WAYPOINT\_FLAG** | ![image9](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image9.png) | ![image10](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image10.png) |
| 10 | **START\_POINT\_FLAG** | ![image11](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image11.png) | ![image12](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image12.png) |
| 11 | **END\_POINT\_FLAG** | ![image13](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image13.png) | ![image14](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image14.png) |
| 12 | **ROUNDABOUT\_LEFTSIDE\_STRAIGHT** | ![image15](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image15.png) | ![image15](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image15.png) |
| 13 | **ROUNDABOUT\_LEFTSIDE\_LEFT** | ![image16](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image16.png) | ![image16](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image16.png) |
| 14 | **ROUNDABOUT\_LEFTSIDE\_RIGHT** | ![image17](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image17.png) | ![image17](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image17.png) |
| 15 | **ROUNDABOUT\_LEFTSIDE\_SLIGHT\_LEFT** | ![image18](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image18.png) | ![image18](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image18.png) |
| 16 | **ROUNDABOUT\_LEFTSIDE\_SLIGHT\_RIGHT** | ![image19](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image19.png) | ![image19](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image19.png) |
| 17 | **ROUNDABOUT\_LEFTSIDE\_SHARP\_LEFT** | ![image20](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image20.png) | ![image20](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image20.png) |
| 18 | **ROUNDABOUT\_LEFTSIDE\_SHARP\_RIGHT** | ![image21](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image21.png) | ![image21](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image21.png) |
| 19 | **ROUNDABOUT\_LEFTSIDE\_UTURN** | ![image22](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image22.png) | ![image22](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image22.png) |
| 20 | **ROUNDABOUT\_RIGHTSIDE\_STRAIGHT** | ![image23](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image23.png) | ![image23](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image23.png) |
| 21 | **ROUNDABOUT\_RIGHTSIDE\_LEFT** | ![image24](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image24.png) | ![image24](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image24.png) |
| 22 | **ROUNDABOUT\_RIGHTSIDE\_RIGHT** | ![image25](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image25.png) | ![image25](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image25.png) |
| 23 | **ROUNDABOUT\_RIGHTSIDE\_SLIGHT\_LEFT** | ![image26](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image26.png) | ![image26](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image26.png) |
| 24 | **ROUNDABOUT\_RIGHTSIDE\_SLIGHT\_RIGHT** | ![image27](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image27.png) | ![image27](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image27.png) |
| 25 | **ROUNDABOUT\_RIGHTSIDE\_SHARP\_LEFT** | ![image28](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image28.png) | ![image28](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image28.png) |
| 26 | **ROUNDABOUT\_RIGHTSIDE\_SHARP\_RIGHT** | ![image29](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image29.png) | ![image29](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image29.png) |
| 27 | **ROUNDABOUT\_RIGHTSIDE\_UTURN** | ![image30](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image30.png) | ![image30](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image30.png) |
| 28 | **RIGHTSIDE\_UTURN** | ![image31](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image31.png) | ![image31](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image31.png) |
| 29 | **MERGE\_LEFT** | ![image32](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image32.png) | ![image32](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image32.png) |
| 30 | **MERGE\_RIGHT** | ![image33](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image33.png) | ![image33](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image33.png) |
| 31 | **LEFTSIDE\_OFFRAMP** | ![image34](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image34.png) | ![image34](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image34.png) |
| 32 | **RIGHTSIDE\_OFFRAMP** | ![image35](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image35.png) | ![image35](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image35.png) |
| 33 | **INTERMEDIATE\_STOP\_FLAG** | ![image36](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image36.png) | ![image37](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/image37.png) |

## TurnCode

| Exposed Constants |
| --- |
| None |
| STRAIGHT |
| LEFT |
| RIGHT |
| BEAR\_LEFT |
| BEAR\_RIGHT |
| SHARP\_LEFT |
| SHARP\_RIGHT |
| UTURN |
| WAYPOINT |
| START\_POINT |
| END\_POINT |
| UK\_ROUNDABOUT\_STRAIGHT |
| UK\_ROUNDABOUT\_LEFT |
| UK\_ROUNDABOUT\_RIGHT |
| UK\_ROUNDABOUT\_BEAR\_LEFT |
| UK\_ROUNDABOUT\_BEAR\_RIGHT |
| UK\_ROUNDABOUT\_SHARP\_LEFT |
| UK\_ROUNDABOUT\_SHARP\_RIGHT |
| UK\_ROUNDABOUT\_UTURN |
| ROUNDABOUT\_STRIGHT |
| ROUNDABOUT\_LEFT |
| ROUNDABOUT\_RIGHT |
| ROUNDABOUT\_BEAR\_LEFT |
| ROUNDABOUT\_BEAR\_RIGHT |
| ROUNDABOUT\_SHARP\_LEFT |
| ROUNDABOUT\_SHARP\_RIGHT |
| ROUNDABOUT\_UTURN |
| RIGHTSIDE\_UTURN |
| EU\_OFFRAMP |
| OFFRAMP |
| INTERMEDIATE\_STOP |

## UnitsOfMeasure

| Exposed Constants |
| --- |
| METRIC |
| IMPERIAL |

## VehicleProfileModificationResult

| Exposed Constants |
| --- |
| SUCCESS |
| FAILED\_OPTION\_NOT\_SUPPORTED\_FOR\_VEHICLE\_TYPE |
| FAILED\_OPTION\_NOT\_SUPPORTED\_FOR\_REGION |
| LENGTH\_OUT\_OF\_RANGE\_FOR\_VEHICLE\_TYPE |
| WIDTH\_OUT\_OF\_RANGE\_FOR\_VEHICLE\_TYPE |
| HEIGHT\_OUT\_OF\_RANGE\_FOR\_VEHICLE\_TYPE |
| TOTAL\_WEIGHT\_OUT\_OF\_RANGE\_FOR\_VEHICLE\_TYPE |
| WEIGHT\_PER\_AXLE\_OUT\_OF\_RANGE\_FOR\_VEHICLE\_TYPE |
| ELEVATION\_OUT\_OF\_RANGE |
| GOVERNOR\_SPEED\_OUT\_OF\_RANGE |

## VehicleRoutingProfileSource

`Available in CoPilot 10.26.1.300 and Later`

| Exposed Constants | Description |
| --- | --- |
| DEFAULT | One of the preset, default Vehicle Routing Profiles available in CoPilot. |
| MANUAL | A Vehicle Routing Profile created by a driver in the CoPilot UI. |
| FLEET\_PORTAL | A Vehicle Routing Profile created in Account Manager (formerly FleetPortal). |
| API | A Vehicle Routing Profile created by a CPIK or SDK APIs. |

## VehicleType

| Exposed Constants |
| --- |
| AUTO |
| RV |
| MOTORCYCLE |
| BICYCLE |
| WALKING |
| COMMERCIAL\_PLATE |
| TRUCK |
| TRUCK\_LIGHT\_DUTY |
| TRUCK\_MEDIUM\_DUTY |
| TRUCK\_HEAVY\_DUTY |
| BUS `US Only` |
| INVALID |

## VoiceDownloadResult

| Exposed Constants |
| --- |
| VOICE\_DOWNLOAD\_QUEUED\_SUCCESSFULLY |
| VOICE\_DOWNLOAD\_FAILED\_ALREADY\_DOWNLOADING |
| VOICE\_DOWNLOAD\_FAILED\_ALREADY\_DOWNLOADED |
| VOICE\_DOWNLOAD\_FAILED\_CELLULAR\_DOWNLOADING\_DISABLED |
| VOICE\_DOWNLOAD\_FAILED\_GENERIC\_ERROR |

## VoiceDownloadStatus

| Exposed Constants |
| --- |
| VOICE\_DOWNLOAD\_STATUS\_SUCCESS |
| VOICE\_DOWNLOAD\_STATUS\_CANCELED |
| VOICE\_DOWNLOAD\_STATUS\_FAILED |

## VoiceStorage

| Exposed Constants |
| --- |
| DOWNLOADING |
| NEED\_DOWNLOADING |
| ON\_DEVICE |

## ZoomAction

| Exposed Constants |
| --- |
| ZOOM\_IN |
| ZOOM\_OUT |

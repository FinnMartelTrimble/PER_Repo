---
title: "Summary"
source_url: "https://developer.trimblemaps.com/copilot-navigation/sdk-app/summary/"
section: "sdk-app"
fetched_at: "2026-11-03T23:34:24.719Z"
---

# Summary

## Overview of SDK APIs

#### Launching CoPilot and Initiating Messaging

These APIs are used to start & exit CoPilot. They are also used to start and shutdown messaging.

| API | Description |
| --- | --- |
| [Msg\_HasStarted](../api-functions/initialization/index.md#msg_hasstarted) | Determines whether the messaging layer has been initialized by a call to Msg\_StartUp(). In most scenarios, this should be the first API called, as this will determine if CoPilot is already initiated and connected. |
| [Msg\_Startup](../api-functions/initialization/index.md#msg_startup) | Starts up messaging communications using [user.cfg](https://developer.trimblemaps.com/copilot-navigation/feature-guide/operating-features/configuration-options/#usercfg) \[ConnectionInfo1\] file for connection parameters. |
| [Msg\_IsConnected](../api-functions/initialization/index.md#msg_isconnected) | Determines if the application layer is actually connected to the CoPilot application. Use this API to check that the application communication is established, once Msg\_Startup has been called. |
| [ALK\_StartCoPilot](../api-functions/initialization/index.md#alk_startcopilot) | The call to Launch CoPilot, this offers a simple launch with options to show/hide. |
| [ALK\_StartCoPilotEx](../api-functions/initialization/index.md#alk_startcopilotex) | Launch CoPilot including show/hide mode but with advance option to define the window parameter CoPilot will run within. |
| [ALK\_ExitCoPilot](../api-functions/initialization/index.md#alk_exitcopilot) | Send message for CoPilot to exit properly if messaging is connected. If messaging is not connected, it will close the CoPilot process forcefully. |
| [ALK\_GetCoPilotWindow](../api-functions/initialization/index.md#alk_getcopilotwindow) | It will retrieve the CoPilot window handle. |
| [Msg\_SendAppExit](../api-functions/initialization/index.md#msg_sendappexit) | Send message to CoPilot to exit the application properly. If it is not possible to close the application properly, CoPilot will not exit. We recommend to use ALK\_ExitCoPilot rather than this API. |
| [Msg\_Shutdown](../api-functions/initialization/index.md#msg_shutdown) | Shuts down the messaging communications between the two application. This function must be the last function before the client application exits. |

##### Callbacks

These APIs are used to set the callback based on message type. They are also used to provide queue functionalities if the platform does not support callbacks.

| API | Description |
| --- | --- |
| [Msg\_SetCallback](../api-functions/initialization/index.md#msg_setcallback) | Set a callback function for a particular message type. Used in conjunction with subscription-based messages. We recommend using Msg\_UpdateOptions instead of Msg\_SetCallback. |
| [Msg\_UpdateOptions](../api-functions/initialization/index.md#msg_updateoptions) | Updates the options for different ALK messages. Primarily used for setting callback function. We recommend to use Msg\_UpdateOptions instead of Msg\_SetCallback. |
| [Msg\_Subscribe](../api-functions/initialization/index.md#msg_subscribe) | Subscribe to event-based notification of real-time information from the CoPilot application. |
| [Msg\_Unsubscribe](../api-functions/initialization/index.md#msg_unsubscribe) | Unsubscribe to event-based notification of real-time information from the CoPilot application. |

##### Buffer Management

These APIs are used to delete the parser previously allocated when sending data to CoPilot.

| API | Description |
| --- | --- |
| [Msg\_ParserDelete](../api-functions/initialization/index.md#msg_parserdelete) | Delete a previously-allocated message buffer handle and free associated resources. |

##### License Activation

The below APIs are used to activate/deactivate and query license status in CoPilot 10. They are deprecated in CoPilot 11.

| API | Description |
| --- | --- |
| [Msg\_ActivateLicense](../api-functions/license/index.md#msg_activatelicense) | This function is used to activate the license by passing the product key. Response of the activation is being sent by *Msg\_ID\_LicenseResponse.* |
| [Msg\_DeactivateLicense](../api-functions/license/index.md#msg_deactivatelicense) | This function is used to deactivate the license by passing the product key. Response of the deactivation is being sent by *Msg\_ID\_LicenseResponse.* |
| [Msg\_LicenseStatus](../api-functions/license/index.md#msg_licensestatus) | This function is used to retrieve the license information associated with the given product key. |
| [Msg\_GetLicenseNotification](../api-functions/license/index.md#msg_getlicensenotification) | This function is a helper function to decode the response received in context of Msg\_ActivateLicense and Msg\_DeactivateLicense. This function is also used when CoPilot sends the notification regarding license when CoPilot start up. |
| [Msg\_GetLicenseStatus](../api-functions/license/index.md#msg_getlicensestatus) | This function is a helper function to decode the response received in the context of Msg\_LicenseStatus. |
| [Msg\_GetCurrentMapRegion](../api-functions/license/index.md#msg_getcurrentmapregion) | This API will be used following Msg\_ActivateLicense to determine which map region CoPilot is currently locked to for licensing purposes, or to determine that a map region has not yet been selected. This should be used following the activation of a major region license, for instance, UK, France or DACH. It is not required if you have a PAN region license as there is no selection necessary. |
| [Msg\_GetAllowedMapRegions](../api-functions/license/index.md#msg_getallowedmapregions) | This API will be used following Msg\_ActivateLicense to determine a list of the available map data regions with the current license. This should be used following the activation of a major region license, for instance, UK, France or DACH. It is not required if you have a PAN region license as there is no selection necessary. |
| [Msg\_SetLockedMapRegion](../api-functions/license/index.md#msg_setlockedmapregion) | This API can be used to specify the map region CoPilot will use, on the condition that the current license allows for that region as determined by Msg\_GetAllowedMapRegions. Once a region has been set it can not be changed. |
| [Msg\_ParseMapRegionResponseActionCode](../api-functions/license/index.md#msg_parsemapregionresponseactioncode) | This API can be used to interpret the data received from Msg\_GetCurrentMapRegion(), Msg\_GetAllowedMapRegions(), Msg\_SetLockedMapRegion(). This will provide the action code related to the callback and indicate which API the response you have received relates to. |
| [Msg\_ParseMapRegionResponseStatusCode](../api-functions/license/index.md#msg_parsemapregionresponsestatuscode) | This API can be used to interpret the data received from Msg\_GetCurrentMapRegion(), Msg\_GetAllowedMapRegions(), Msg\_SetLockedMapRegion(). This will provide the action code related to the callback and indicate the status of the response you have received. |
| [Msg\_ParseMapRegionResponseNumberOfRegions](../api-functions/license/index.md#msg_parsemapregionresponsenumberofregions) | This API can be used to determine the number of regions that are included in a response from a call to either Msg\_GetCurrentMapRegion(), Msg\_GetAllowedMapRegions () or Msg\_SetLockedMapRegion(). Use this API alongside Msg\_ParseMapRegionResponseRegionInfo() to extract more detailed information about each region that was included in the response. |
| [Msg\_ParseMapRegionResponseRegionInfo](../api-functions/license/index.md#msg_parsemapregionresponseregioninfo) | This API can be used to extract the map region info included in a response from a call to either Msg\_GetCurrentMapRegion()Msg\_GetAllowedMapRegions or Msg\_SetLockedMapRegion(). Use this API alongside Msg\_ParseMapRegionResponseNumberOfRegions() to extract more detailed information about each region that was included in the response. |

#### Searching and Entering Destinations

These APIs are used to send the destinations to the CoPilot application, including waypoint, as well as retrieving current stop information.

| API | Description |
| --- | --- |
| [Msg\_TripLoad](../api-functions/destination/trip/index.md#msg_tripload) | Allocate a trip message buffer and return its buffer handle. This needs to be included in every new trip to be sent to CoPilot. This defines the options for how the trip is to be added. |
| [Msg\_TripAddStopWithHouseNum](../api-functions/destination/trip/index.md#msg_tripaddstopwithhousenum) | Add a stop to a previously allocated trip message buffer, all individual stops need to be added. To be used when House number and Street Address need to be defined separately. We recommend client application uses Msg\_TripAddStopWithHouseNum instead of Msg\_TripAddStop. |
| [Msg\_SendTrip](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_sendtrip) | Send a new trip itinerary (list of stops) to the application. This is used following Msg\_TripLoad and Msg\_TripAddStopWithHouseNum. |
| [Msg\_TripParse](../api-functions/destination/trip/index.md#msg_tripparse) | This is the first API to be used if you want to receive all of the details of the currently loaded Trip. Decodes and retrieves the message ID from a trip message buffer. |
| [Msg\_TripGet](../api-functions/destination/trip/index.md#msg_tripget) | This is the second step to be used if you want to receive details of the currently loaded Trip. This provides header information including the total number of stops. |
| [Msg\_TripGetStopInfo](../api-functions/destination/trip/index.md#msg_tripgetstopinfo) | Used in conjunction with Msg\_Trip\* APIs, returns itinerary stop list information from a Msg\_ID\_Trip message, returning all individual stop details. We recommend to use Msg\_tripGetStopWaypointInfo instead of Msg\_TripGetStopInfo. |
| [Msg\_TripGetStopWaypointInfo](../api-functions/destination/trip/index.md#msg_tripgetstopwaypointinfo) | Used in conjunction with Msg\_Trip\* APIs, returns itinerary stop list information from a Msg\_ID\_Trip message, returning all individual stop details including Waypoints. We recommend to use Msg\_tripGetStopWaypointInfo instead of Msg\_TripGetStopInfo. |
| [Msg\_SendTripStopInfoRequest](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_sendtripstopinforequest) | Sends the request to CoPilot to get the list of stops in CoPilot’s itinerary, to be followed by Msg\_TripGet\* APIs. We recommend to use Msg\_SendStopInfoRequest instead of Msg\_SendTripStopInfoRequest. |
| [Msg\_SendStopInfoRequest](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_sendstopinforequest) | Sends the request to CoPilot to get the list of stops in CoPilot’s itinerary, to be followed by Msg\_Trip\* APIs. Includes information on Waypoints. We recommend to use Msg\_SendStopInfoRequest instead of Msg\_SendTripStopInfoRequest. |
| [Msg\_MultiStopParse](../api-functions/destination/trip/index.md#msg_multistopparse) | Used in conjunction with Msg\_TripLoad with the parameter Msg\_ACTOPT\_RETMULTIMATCH. Returns the message ID to be used with Msg\_MultiStopGet\* APIs. |
| [Msg\_MultiStopGetHeader](../api-functions/destination/trip/index.md#msg_multistopgetheader) | Used in conjunction with Msg\_TripLoad with the parameter Msg\_ACTOPT\_RETMULTIMATCH. Returns the header information including the number of stops. |
| [Msg\_MultistopGetDetails](../api-functions/destination/trip/index.md#msg_multistopgetdetails) | Used in conjunction with Msg\_TripLoad with the parameter Msg\_ACTOPT\_RETMULTIMATCH. Returns the individual stop details. |

##### Geocoding Locations

These APIs are used to geocode the stop to latitude/longitude as well reverse geocoded from latitude/longitude to stop.

| API | Description |
| --- | --- |
| [Msg\_RequestGeocode](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_requestgeocode) | Request to CoPilot providing a latitude/longitude for an address. |
| [Msg\_RequestReverseGeocode](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_requestreversegeocode) | Request to reverse geocode and provide the address closest to the given latitude and longitude. |
| [Msg\_ReverseGeocodeInfo](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_reversegeocodeinfo) | Retrieves and decodes the address information from a Msg\_ID\_ReverseGeocode message. To be used in conjunction with Msg\_RequestReverseGeocode. |

##### Address Searching

These APIs are used to do typeahead search for address. By using these APIs, customers can implement a very similar address entry experience as the one in CoPilot.

| API | Description |
| --- | --- |
| [Msg\_SearchCityAndPostcode](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_searchcityandpostcode) | Request a search of City and Postcodes based upon provided prefix. This API gives same results like user type in CoPilot. |
| [Msg\_SearchStreet](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_searchstreet) | Following Msg\_SearchCityAndPostcode this will request a search for a street based upon provided criteria including partial name. |
| [Msg\_SearchExtendedStreet](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_searchextendedstreet) | Following Msg\_SearchStreet returns complete street name this API will return all multiple matches for the street and house number. |
| [Msg\_RequestMoreSearch](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_requestmoresearch) | Requests to retrieve more search results (city, postcode or street) based upon last request, used when more results are available than max results provided. |
| [Msg\_SearchParse](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_searchparse) | Required to retrieve results following a city, street or postcode search. Decodes and retrieves the message ID from a search message buffer. |
| [Msg\_SearchGetHeader](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_searchgetheader) | Required to retrieve results following a city, street or postcode search. Retrieves the search address details from given search. |
| [Msg\_SearchGetDetails](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_searchgetdetails) | Required to retrieve results following a city, street or postcode search. Retrieves the search identifier, search count and error codes. |
| [Msg\_ClearSearchResults](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_clearsearchresults) | Once the city, postcode or street search completed this API should be used to remove the cache results from the memory and stop searching. |

##### POI Searching

These APIs are used to provide POI search functionality. User can search the POI based on current location, on the route and at location within specified radius.

| API | Description |
| --- | --- |
| [Msg\_SearchPOIEx](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_searchpoiex) | Request a search of POIs based upon a series of criteria including by category, location, on a route etc. |
| [Msg\_RequestMorePOI](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_requestmorepoi) | Sends a request to retrieve more POIs based upon last request criteria provided in Msg\_SearchPOIEx. |
| [Msg\_POIParse](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_poiparse) | Required to retrieve results following Msg\_SearchPOIEx and Msg\_RequestMorePOI. Decodes and retrieves the message ID from a POI search message buffer. |
| [Msg\_POIGetHeader](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_poigetheader) | Required to retrieve results following Msg\_SearchPOIEx and Msg\_RequestMorePOI. Decodes and retrieves the POI count and error codes. |
| [Msg\_POIGetDetails](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_poigetdetails) | Required to retrieve results following Msg\_SearchPOIEx and Msg\_RequestMorePOI. Returns the POI details for the selected result. |
| [Msg\_ClearPOIResults](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_clearpoiresults) | Once the POI search is completed this API should be used to remove the cached results from memory and stop searching POIs. |

##### Creating and Saving Favorite locations

The below APIs are used to set/get the favorites to/from CoPilot.

| API | Description |
| --- | --- |
| [Msg\_SetFavoritesStopInfo](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_setfavoritesstopinfo) | Set the request to CoPilot to add the given favorites including home, work and others. |
| [Msg\_SendFavoritesStopRequest](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_sendfavoritesstoprequest) | Sends the request to CoPilot to retrieve favorites. To be followed by Msg\_FavoritesStopParse, Msg\_FavoritesStopGetHeader, Msg\_FavoritesStopGetDetails to retrieve favorite stop details. |
| [Msg\_FavoritesStopParse](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_favoritesstopparse) | This is the helper function to retrieve the favorite stops requested using Msg\_SendFavoritesStopRequest. Returns the parser ID to be used with Msg\_FavoritesStopGetHeader and Msg\_FavoritesStopGetDetails. |
| [Msg\_FavoritesStopGetHeader](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_favoritesstopgetheader) | This is the helper function to retrieve the favorite stops requested using Msg\_SendFavoritesStopRequest. Returns the header information including the number of stops and any error. |
| [Msg\_FavoritesStopGetDetails](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_favoritesstopgetdetails) | This is the helper function to retrieve the favorite stops requested using Msg\_SendFavoritesStopRequest. Returns the individual stop details. |

##### Custom POI Management

These APIs are used to add and delete custom POI categories dynamically to CoPilot.

| API | Description |
| --- | --- |
| [Msg\_DrawImageAtCoordinates](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_drawimageatcoordinates) | Request to add the Image Drawer category. It accepts the series of lat/longs, image name and category name. |
| [Msg\_DeleteCategory](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_deleteallcategory) | Use to delete specific Image Drawer category. |
| [Msg\_DeleteAllCategory](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_deleteallcategory) | Use to delete all user defined Image Drawer categories. |
| [Msg\_AddMapImageClickedHandler](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msg_addmapimageclickedhandler) | Use to add a callback function to receive events when a map image drawn by Msg\_DrawImageAtCoordinates is touched on the screen. |
| [MsgMapImageTouchedCB](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/destination/#msgmapimagetouchedcb) | The function type of the callback function to be passed into Msg\_AddMapImageClickedHandler |

#### CoPilot Settings Management

These APIs are used to retrieve and set different type of settings in CoPilot. These APIs are also used to retrieve acknowledgement of the message sent to CoPilot. Additionally they are also used to retrieve map data list, itinerary, eta/distance etc.

| API | Description |
| --- | --- |
| [Msg\_SendGenericData](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_sendgenericdata) | Sends a generic data message Msg\_ID\_GenericData to CoPilot. It is used to set/get the settings and request some generic operation. |
| [Msg\_GenericDataGet](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_genericdataget) | Decodes and retrieves requested information through Msg\_ID\_GenericData. |
| [Msg\_IDT\_GEORESULT](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_georesult) | Returns result for geocoding success, including error codes for destination details that have failed to geocode. To be used following Msg\_SendTrip. |
| [Msg\_IDT\_TOGGLESTOPORWAYPOINT](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_togglestoporwaypoint) | Use this function to toggle a stop to a waypoint and vice versa. |
| [Msg\_IDT\_ITINCLR](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_itinclr) | CoPilot itinerary cleared. |
| [Msg\_IDT\_MAXTYPEAHEADCHNG](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_maxtypeaheadchng) | Use this function in conjunction with Msg\_SearchCityAndPostcode to set the number of results returned. |
| [Msg\_IDT\_MAXTYPEAHEAD](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_maxtypeahead) | Use this function in conjunction with Msg\_SearchCity / Msg\_SearchPostcode/Msg\_SearchCityAndPostcode to set the number of results returned. |
| [Msg\_IDT\_CLEARPOISEARCH](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_clearpoisearch) | To be used in conjunction with Msg\_SearchPOIEx, to clear the CoPilot cache memory. We recommend that you use Msg\_ClearPOIResults. |
| [Msg\_IDT\_CLEARADDRESSSEARCH](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_clearaddresssearch) | To be used in conjunction with Msg\_SearchCityAndPostcode, to clear the CoPilot cache memory. We recommend that you use Msg\_ClearSearchResults. |
| [Msg\_IDT\_REQMAPONCE](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_reqmaponce) | To be used in conjunction with Msg\_ID\_GuidanceMap to provide the map image once. |
| [Msg\_IDT\_ZOOM](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_zoom) | This API enables the client application to zoom in and out of the map image. |
| [Msg\_IDT\_RESETSPEEDVARZOOM](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_resetspeedvarzoom) | CoPilot in 3D mode will automatically zoom in and out of the map details based upon vehicle speed. Autozoom is currently switched on by default, until the user touches the zoom buttons, this then switches off the autozoom. Use this function to re-enable the autozoom. |
| [Msg\_IDT\_REQDISTUNIT](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_reqdistunit) | Returns the current value set within CoPilot for distance measurement. |
| [Msg\_IDT\_MUTEALERTCHNG](../api-functions/routing/index.md#msg_idt_mutealertchng) | Sets Mute / Un-Mute value for all audio alerts within CoPilot including speech. |
| [Msg\_IDT\_ALRTSTATUS](../api-functions/routing/index.md#msg_idt_alrtstatus) | Retrieves the current status Mute / Un-Mute value for audio alerts within CoPilot. |
| [Msg\_IDT\_REPEATSPOKENINST](../api-functions/routing/index.md#msg_idt_repeatspokeninst) | CoPilot will play the last spoken instruction. |
| [Msg\_IDT\_VOLUMECHNG](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_volumechng) | This will change the volume setting within CoPilot. This will also set device volume. |
| [Msg\_IDT\_VOLUME](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_volume) |  |
| [Msg\_IDT\_TURNINSTRUCTIONALERT](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_turninstructionalert) | This identifier enables CoPilot to send an event notification to the client application to provide a pre-notification of a navigational audio alert |
| [Msg\_IDT\_VIEWMODE](../api-functions/routing/index.md#msg_idt_viewmode) | Changes the current view mode within CoPilot. |
| [Msg\_IDT\_MAPHEADINGCHNG](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_mapheadingchng) | Changes the current heading setting within the view, north up or heading up. |
| [Msg\_IDT\_MAPHEADING](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_mapheading) |  |
| [Msg\_IDT\_VIEWEXTENDED2DMODE](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_viewextended2dmode) | Extends the 2D view to include current or last known position and next stop within the stop list. |
| [Msg\_IDT\_DAYNIGHTMODECHNG](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_daynightmodechng) | Changes the setting of day and night mode within CoPilot. |
| [Msg\_IDT\_DAYNIGHTMODE](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_daynightmode) |  |
| [Msg\_IDT\_UICONTROLCHNG](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_uicontrolchng) | Enables the client application to lock the menu within CoPilot, so that the user is not able to access menu options. Often used in conjunction with monitoring vehicle movement to enhance driver safety. To monitor vehicle movement use Msg\_SendGPSPositionRequest. |
| [Msg\_IDT\_UICONTROL](../api-functions/routing/index.md#msg_idt_uicontrol) |  |
| [Msg\_IDT\_SIPCONTROLCHNG](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/) | Controls the Soft Input Panel within Operating System, allows this to be removed to stop users returning to the OS. |
| [Msg\_IDT\_SIPCONTROL](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/) |  |
| [Msg\_IDT\_GPSCHNG](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_gpschng) | Provides the ability to disable / enable GPS within CoPilot. |
| [Msg\_IDT\_GPS](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_gps) |  |
| [Msg\_IDT\_REOPENGPSPORT](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_reopengpsport) | Re-open GPS port to be used in after Msg\_SendNMEA if you want to re-use the default GPS port. |
| [Msg\_IDT\_ROUTEFERRYAVOIDCHNG](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_routeferryavoidchng) [Msg\_IDT\_ROUTEFERRYAVOID](../api-functions/routing/index.md#msg_idt_routeferryavoid) | Ability to avoid Ferries. |
| [Msg\_IDT\_ROUTINECOMPLETED](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_routinecompleted) | To be used in conjunction with Msg\_ID\_WindowMode, Msg\_ID\_ResizeCoPilot and subscribe/unsubscribe Msg\_ID\_GUIDANCEMAP return when the function has completed. |
| [Msg\_IDT\_SCREENORIENTATION](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_screenorientation) | Toggles the screen orientation between Portrait and Landscape |
| [Msg\_IDT\_RELEASE\_CACHEMEMORY](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_release_cachememory) | If the hardware requires more memory you can call this to free up all cache memory of CoPilot. |
| [Msg\_IDT\_BACKLIGHT](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_backlight) | Sets the backlight status. |
| [Msg\_IDT\_TRUCKWARNING\_LOOKAHEAD](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_truckwarning_lookahead) | Controls the setting for truck warning and alerts. |
| [Msg\_IDT\_TRUCKWARNING](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_truckwarning) |  |
| [Msg\_IDT\_UTURNCOST](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_uturncost) | Provides the ability to amend the cost associated with u-turns. |
| [Msg\_IDT\_POIDISPLAY\_OPTION](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_poidisplay_option) | Provides the ability to display or remove POIs from the screen. |
| [Msg\_IDT\_TRUCKALERTS\_TO\_SDKONLY](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_truckalerts_to_sdkonly) | Use this to enable / disable truck alerts from the CoPilot application and to provide them only to the client application. |
| [Msg\_IDT\_ERASETRIP\_ONEXIT](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_erasetrip_onexit) | This will ensure that all trip information is deleted each time CoPilot is exited. |
| [Msg\_IDT\_SETMAPDRAG](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_setmapdrag) | CoPilot automatically moves the position to the current GPS location. To disable this and allow the user to drag the map and view other locations. It is usually required when using Msg\_SetMapPan and Msg\_ZoomToStop. |
| [Msg\_IDT\_LOADPROFILE\_RESULT](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_loadprofile_result) | This message provides acknowledgement for Msg\_IDT\_LOADPROFILE message. Client can load the profile using Msg\_SendGenericTextData with identifier (Msg\_IDT\_LOADPROFILE) and this message will provide acknowledgement |
| [Msg\_IDT\_FAVORITES\_SET\_RESULT](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_favorites_set_result) | This message provides acknowledgement for Msg\_SetFavoritesStopInfo API. Following is the success and failure code. |
| [Msg\_IDT\_HIDE](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_hide) | This message provides notification when CoPilot is hidden. This is a notification only message and will be sent by CoPilot when the user presses the hide button. |
| [Msg\_RequestGenericInformation](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_requestgenericinformation) | Is the first message to be used in conjunction with Msg\_GenericInformation\* APIs. Requests information from CoPilot, Msg\_ID\_GenericInformation. Used to set/get the settings and request generic operation. |
| [Msg\_GenericInformationParse](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_genericinformationparse) | Decodes and retrieves the message ID from a generic information message buffer. |
| [Msg\_GenericInformationGetHeader](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_genericinformationgetheader) | Decodes and retrieves the header information (item counts, message id etc.) from a generic information message buffer. |
| [Msg\_GenericInformationGetDetails](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_genericinformationgetdetails) | Decodes and retrieves the request specific information from a generic information message buffer. |
| [Msg\_IDT\_MAPDATA](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_mapdata) | Returns information on the map data region. |
| [Msg\_IDT\_COUNTRIES](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_countries) | Returns ID, name and ISO code for the map data countries within the region – this does not represent the installed country information. |
| [Msg\_IDT\_STATES](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_states) | Returns name and abbreviation for the map data states within the region – this does not represent the installed country information |
| [Msg\_IDT\_POICATEGORIES](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_poicategories) | Returns ID and name for the POI categories. |
| [Msg\_IDT\_ITINERARY](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_itinerary) | Returns information to the client application providing the itinerary of turn instructions and street names to the next destination. |
| [Msg\_IDT\_ETADIST](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_etadist) | Provides the complete ETA and distance for all destinations. This should be the first request for ETA and distance. For one destination or one off ETA/Dist, need to use Msg\_IDT\_ETADIST. |
| [Msg\_IDT\_COMPLETE\_ETADIST](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_complete_etadist) | Provides the ETA and distance for the next destination, and should be used for all subsequent requests for ETA and distance. We recommend using Msg\_GetTurnDistances instead of Msg\_IDT\_COMPLETE\_ETADIST. |
| [Msg\_IDT\_LANGVOICES](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_langvoices) | Returns the ID and name for all languages and voices available. |
| [Msg\_IDT\_CURRENT\_LANGVOICE](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_current_langvoice) | Returns the ID and name of the current language and voice selected. |
| [Msg\_IDT\_GEOCODE](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_geocode) | Returns the latitude, longitude, address error, place error and stop name for successfully geocoded stops. If the destination passed has failed to geocode this will return the error code and stop name. |
| [Msg\_IDT\_CPVERSION](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_cpversion) | Provides the CoPilot version number. |
| [Msg\_IDT\_CPMEMORY](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_cpmemory) | Returns CoPilot memory usage information. |
| [Msg\_IDT\_POIDISPLAYLIST](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_poidisplaylist) | Enables the ability to change the current settings for POI categories being displayed on screen to the end user. |
| [Msg\_CreateGenericInformation](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_creategenericinformation) | Creates a generic message with a particular ID to be sent from client application to CoPilot to change the current settings for language, voice, lane assist and POI categories to be displayed. |
| [Msg\_GenericInformationAddDetail](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_genericinformationadddetail) | Encodes the information and adds it to the Msg ID returned from the Msg\_CreateGenericInformation. |
| [Msg\_IDT\_SPEEDLIMIT](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_speedlimit) | Enable and disable the speed limit display in CoPilot |
| [Msg\_IDT\_CURRENT\_LANGVOICE](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_current_langvoice) | Enables the ability to change the current language and voice set within CoPilot. |
| [Msg\_IDT\_LANEASSIST](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_laneassist) | Enables the ability to change the current setting to show or not show the Lane Assist information. |
| [Msg\_IDT\_SUSPEND\_NAVIGATION](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_idt_suspend_navigation) | Suspends navigation in CoPilot. Guidance will stop and the current position will not be updated, but the GPS receiver will continue to run in the background. |
| [Msg\_SendGenericInformation](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_sendgenericinformation) | Sends a generic message with a particular ID to be sent from client application to CoPilot to change the current settings for language, voice, lane assist and POI categories to be displayed. |

##### Configuration Settings

These APIs are used to set/get the CoPilot settings stored in [user.cfg](https://developer.trimblemaps.com/copilot-navigation/feature-guide/operating-features/configuration-options/#usercfg). Different types of settings can be set/retrieved using one of the following APIs.

| API | Description |
| --- | --- |
| [Msg\_ConfigSetIntVal](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_configsetintval) | In order to configure CoPilot settings, they are saved as a file in [user.cfg](https://developer.trimblemaps.com/copilot-navigation/feature-guide/operating-features/configuration-options/#usercfg) – contained in the program files/copilot folder. This API is used to set the integer or boolean variables values. For Boolean use 0 or 1. |
| [Msg\_ConfigSetStrVal](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_configsetstrval) | In order to configure CoPilot settings, they are saved a file in [user.cfg](https://developer.trimblemaps.com/copilot-navigation/feature-guide/operating-features/configuration-options/#usercfg) – contained in program files/copilot folder. This API is used to set the string variables value. |
| [Msg\_ConfigGetIntVal](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_configgetintval) | In order to configure CoPilot settings, they are saved as a file in [user.cfg](https://developer.trimblemaps.com/copilot-navigation/feature-guide/operating-features/configuration-options/#usercfg) – contained in program files/copilot folder. This API is used to retrieve the integer or boolean variables values. |
| [Msg\_ConfigGetStrVal](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_configgetstrval) | In order to configure CoPilot settings they are saved in a file in [user.cfg](https://developer.trimblemaps.com/copilot-navigation/feature-guide/operating-features/configuration-options/#usercfg) – contained in program files/copilot folder. This API is used to retrieve the string variables value. |
| [Msg\_AddConfigCallback](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_addconfigcallback) | This is used to add a callback to receive the messages from CoPilot when setting or getting the values using Msg\_ConfigSetIntVal, Msg\_ConfigSetStrVal, Msg\_ConfigGetIntVal, Msg\_ConfigGetStrVal |
| [Msg\_ConfigRspCallback](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_configrspcallback) | This is the definition of the callback function for receiving a response from CoPilot when using Msg\_ConfigSetIntVal, Msg\_ConfigSetStrVal, Msg\_ConfigGetIntVal, Msg\_ConfigGetStrVal |

##### Version Information

These APIs are used to retrieve version number of CoPilot, POI, Data and City.

| API | Description |
| --- | --- |
| [Msg\_RequestVersionInfo](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_requestversioninfo) | This is used to request the version information from CoPilot. |
| [Msg\_GetVersionInfo](https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/#msg_getversioninfo) | Decode the version information received from CoPilot in response to a Msg\_RequestVersionInfo() call. The response contains version information for CoPilot, Data, City and POIs. Msg\_UpdateOptions() should be used to establish a callback for message ID Msg\_ID\_VersionInfo in order to receive the response from CoPilot. |

#### GPS Position and NMEA Messages

These APIs are used to retrieve GPS position information from CoPilot. It also provides functionality to send NMEA message to CoPilot.

| API | Description |
| --- | --- |
| [Msg\_SendGPSPositionRequest](../api-functions/gps/index.md#msg_sendgpspositionrequest) | Request current position information from CoPilot. Including the current lat/long, vehicle speed and heading. |
| [Msg\_GPSPositionGet](../api-functions/gps/index.md#msg_gpspositionget) | Decode and retrieve the current position information from CoPilot. Including the current lat/long, vehicle speed and heading. |
| [Msg\_SendNMEA](../api-functions/gps/index.md#msg_sendnmea) | Sends an NMEA-formatted message to the CoPilot application. Used to provide GPS information into CoPilot via the client application. |

#### Routing Profile and Routing

These APIs are used to set and retrieve the vehicle profile. These APIs are also useful to subscribe for turn distances, turn instruction, different routing events, speed limit event, country border event etc.

| API | Description |
| --- | --- |
| [Msg\_SendRoutingProfile](../api-functions/routing/index.md#msg_sendroutingprofile) | Deprecated |
| [Msg\_RequestRoutingProfile](../api-functions/routing/index.md#msg_requestroutingprofile) | Deprecated |
| [Msg\_RoutingProfileGet](../api-functions/routing/index.md#msg_routingprofileget) | Deprecated |

##### Truck Routing Profile

These APIs are used to set and retrieve the truck profile which includes height, width & weight of the truck, hazmat restriction, speed and avoid/favour for type of road etc.

| API | Description |
| --- | --- |
| [Msg\_SendTruckRoutingProfileEx](../api-functions/routing/index.md#msg_sendtruckroutingprofileex) | Deprecated |
| [Msg\_RequestTruckRoutingProfileEx](../api-functions/routing/index.md#msg_requesttruckroutingprofileex) | Deprecated |
| [Msg\_TruckRoutingProfileGetEx](../api-functions/routing/index.md#msg_truckroutingprofilegetex) | Deprecated |
| [Msg\_GetTruckAlert](../api-functions/routing/index.md#msg_gettruckalert) | Truck alerts are provided to inform the drivers of hazards on the road ahead, including sharp curves, steep hills, cross winds etc. Use this to receive these alerts via the client application as it decodes truck alert message from the message buffer received through subscription of Msg\_ID\_TruckAlert. |

##### Route Calculation and On-Route Events

| API | Description |
| --- | --- |
| [Msg\_GetRoutingEvent](../api-functions/routing/index.md#msg_getroutingevent) | Provides event based routing information through subscription of Msg\_ID\_RoutingEvent. The routing information includes: Route Calculation Progress, destination reached event, GPS signal loss, waypoint passed, destination changed event, restricted road event. |
| [Msg\_IDT\_ROUTECALC\_START](../api-functions/routing/index.md#msg_idt_routecalc_start) | Used to monitor when a route calculation has started. |
| [Msg\_IDT\_ROUTECALC\_PROGRESS](../api-functions/routing/index.md#msg_idt_routecalc_progress) | Monitors route calculation is in progress. |
| [Msg\_IDT\_ROUTECALC\_END](../api-functions/routing/index.md#msg_idt_routecalc_end) | Used to monitor route calculation has finished. |
| [Msg\_IDT\_DESTINATION\_REACHED](../api-functions/routing/index.md#msg_idt_destination_reached) | Driver has reached their destination. |
| [Msg\_IDT\_GPS\_NOSIGNAL](../api-functions/routing/index.md#msg_idt_gps_nosignal) | CoPilot has detected that there is no GPS signal. |
| [Msg\_IDT\_GPS\_SIGNALBACK](../api-functions/routing/index.md#msg_idt_gps_signalback) | CoPilot has detected that GPS signal has returned. |
| [Msg\_IDT\_GPS\_DETERMINING\_POS](../api-functions/routing/index.md#msg_idt_gps_determining_pos) | CoPilot is determining the current position. |
| [Msg\_IDT\_TRIP\_NOSTOP](../api-functions/routing/index.md#msg_idt_trip_nostop) | There are no destinations within the CoPilot itinerary. |
| [Msg\_IDT\_GPS\_SEARCHING](../api-functions/routing/index.md#msg_idt_gps_searching) | CoPilot is searching for a GPS signal. |
| [Msg\_IDT\_WAYPOINT\_PASSED](../api-functions/routing/index.md#msg_idt_waypoint_passed) | One of the waypoints in CoPilot itinerary has been passed. |
| [Msg\_IDT\_TRIP\_CHANGED](../api-functions/routing/index.md#msg_idt_trip_changed) | CoPilot itinerary changed – used to monitor itinerary changes linked with destination passed, waypoint passed, new destination added. |
| [Msg\_IDT\_ROUTE\_RESTRICTEDDEST](../api-functions/routing/index.md#msg_idt_route_restricteddest) | Reports if the destination set is on restricted route. |
| [Msg\_IDT\_ROUTE\_RESTRICTEDROAD](../api-functions/routing/index.md#msg_idt_route_restrictedroad) | Route contain restricted road. |
| [Msg\_IDT\_ROUTE\_CALCFAILED](../api-functions/routing/index.md#msg_idt_route_calcfailed) | Route calculation has failed. |
| [Msg\_IDT\_RESTRICTED\_ROAD](../api-functions/routing/index.md#msg_idt_restricted_road) | Restricted Road. |
| [Msg\_IDT\_DISTUNIT\_CHANGED](../api-functions/routing/index.md#msg_idt_distunit_changed) | Distance Unit Changed |
| [Msg\_IDT\_XMILES\_NOTIFICATION](../api-functions/routing/index.md#msg_idt_xmiles_notification) | This notification is being sent when user is X miles/kms (based on the unit selected in CoPilot) away from the destination. The user can configure the X distance by using one of the following two ways. |
| [Msg\_IDT\_ROUTE\_SYNC\_MISMATCH](../api-functions/routing/index.md#msg_idt_route_sync_mismatch) | This provide notification to SDK if RouteSync provided route is not match with planned route by CoPilot. |
| [Msg\_IDT\_ROUTE\_SYNC\_CALC\_FINISHED](../api-functions/routing/index.md#msg_idt_route_sync_calc_finished) | This provide notification to SDK on completion of route sync route calculation. |
| [Msg\_IDT\_TRAFFIC\_DELAY](../api-functions/routing/index.md#msg_idt_traffic_delay) | This provides traffic delay notification in minutes if traffic is found on the route. |
| [Msg\_GetTurnDistances](../api-functions/routing/index.md#msg_getturndistances) | Provides turn distance information received through a subscription to Msg\_ID\_TurnDist. Turn information includes next and second turn distances. |
| [Msg\_GetTurnInstructionsEx](../api-functions/routing/index.md#msg_getturninstructionsex) | Returns turn instruction information received through a subscription to Msg\_ID\_TurnInstructions. Information includes turn image, street information and street class information. We recommend using Msg\_GetTurnInstructionsEx instead of Msg\_GetTurnInstructions. |
| [Msg\_GetCountryBorderInfo](../api-functions/routing/index.md#msg_getcountryborderinfo) | Decode and retrieve the country border crossing information contained in a message buffer received through a subscription to Msg\_ID\_CountryBorderEvent |
| [Msg\_GetSpeedLimitEventEx](../api-functions/routing/index.md#msg_getspeedlimiteventex) | Decode and retrieve the Over-SpeedLimit and Current- SpeedLimit information received when subscribing for Msg\_ID\_OverSpeedLimitEvent or Msg\_ID\_CurrentSpeedLimitEvent |
| [Msg\_ID\_OverSpeedLimitEvent/Msg\_ID\_CurrentSpeedLimitEvent](../api-functions/routing/index.md#msg_id_overspeedlimiteventmsg_id_currentspeedlimitevent) | Event alerts for current and overspeed notification |

#### Screen and GUI Messages

These APIs are used to control the GUI of CoPilot as well as provide shared maps functionalities. They are also used to resize CoPilot, Panning the map inside CoPilot and to customize the info bar.

| API | Description |
| --- | --- |
| [Msg\_SendWindowMode](../api-functions/ui/index.md#msg_sendwindowmode) | Change the application window’s show state, including hide and topmost options. |
| [Msg\_ZoomToStop](../api-functions/ui/index.md#msg_zoomtostop) | CoPilot will zoom to a given location on the map. This is not added as destination, but used to mark/search an area not the current location. |
| [Msg\_ResizeCopilotReq](../api-functions/ui/index.md#msg_resizecopilotreq) | Request to resize CoPilot window after CoPilot is already launched. (V9 and Above). |
| [Msg\_ShowGUI](../api-functions/ui/index.md#msg_showgui) | Request to show a specific page within CoPilot. This can be used to hide specific options until no other option available, for example destination entry menu. |
| [Msg\_IDT\_MENU](../api-functions/ui/index.md#msg_idt_menu) | Shows the Menu page. |
| [Msg\_IDT\_HOME](../api-functions/ui/index.md#msg_idt_home) | Passes a new destination saved within CoPilot as the Home address. If no home address is set, it will display address entry to add Home address. |
| [Msg\_IDT\_RECENT](../api-functions/ui/index.md#msg_idt_recent) | Shows the Recent history of destinations entered. |
| [Msg\_IDT\_FAVORITE](../api-functions/ui/index.md#msg_idt_favorite) | Shows the Favorite list of user destinations. |
| [Msg\_IDT\_DESTINATION\_ADDRESS](../api-functions/ui/index.md#msg_idt_destination_address) | Shows the address entry wizard screens. |
| [Msg\_IDT\_START\_ROUTEDEMO](../api-functions/ui/index.md#msg_idt_start_routedemo) | Starts a demo trip running. |
| [Msg\_IDT\_START\_ROUTINGWIZARD](../api-functions/ui/index.md#msg_idt_start_routingwizard) | Shows the Routing menu within CoPilot. |
| [Msg\_IDT\_SHOW\_ROUTINGPROFILE](../api-functions/ui/index.md#msg_idt_show_routingprofile) | Shows the routing profile menu screens within CoPilot. |
| [Msg\_IDT\_SHOW\_PLANEDITTRIP](../api-functions/ui/index.md#msg_idt_show_planedittrip) | Shows the Plan Edit Trip screens. |
| [Msg\_IDT\_SHOW\_WARNING](../api-functions/ui/index.md#msg_idt_show_warning) | Displays the Legal Warning. |
| [Msg\_IDT\_SHOWROUTE](../api-functions/ui/index.md#msg_idt_showroute) | Calculate and Show Route. |
| [Msg\_IDT\_POI](../api-functions/ui/index.md#msg_idt_poi) | Display the POI dialog box. |
| [Msg\_IDT\_NOMAPDATA\_WARNING](../api-functions/ui/index.md#msg_idt_nomapdata_warning) | Display the No Map data warning for entered latitude/longitude. |
| [Msg\_IDT\_STOP\_ROUTEDEMO](../api-functions/ui/index.md#msg_idt_stop_routedemo) | Stop the route demo. |
| [Msg\_SendDevProjCoordinationReq](../api-functions/ui/index.md#msg_senddevprojcoordinationreq) | If the client application also contains a mapping application. this API will help to match the CoPilot location and zoom level to the inbuilt map – providing the user with smooth switching of maps. It is used to request the device projection coordination. This response is received as Msg\_ID\_DevProjCoordinate. The user needs to setup a callback function using Msg\_UpdateCallback to receive and process the message with message id Msg\_ID\_DevProjCoordinate. |
| [Msg\_DevProjCoordinateGet](../api-functions/ui/index.md#msg_devprojcoordinateget) | This API is used to parse the message with message id Msg\_ID\_DevProjCoordinate. |

#### Map Downloads and Updates

These APIs are used to control the map update feature in CoPilot. It allows the user to start/pause/stop new map data from the server as well allows the user to switch map data.

| API | Description |
| --- | --- |
| [Msg\_AddMapUpdateCallback](../api-functions/map-data/index.md#msg_addmapupdatecallback) | This API is used to receive the notification sent by CoPilot while processing the requests sent using the Msg\_MapUpdate. The parameter is callback function of type MsgHandlerMapUpdate that will be called when the notification is received from CoPilot. The Client Application will need to write its implementation of the callback function of the type “MsgHandlerMapUpdate”. |
| [MsgHandlerMapUpdate](../api-functions/map-data/index.md#msghandlermapupdate) | This API is used to receive the notification sent by CoPilot while processing the requests sent using the Msg\_MapUpdate. |
| [Msg\_MapActionRequestSpecific](../api-functions/map-data/index.md#msg_mapactionrequestspecific) | This is designed to be used for the specific version map update process for CoPilot. This API can be used to download and update to a specific version(denoted by a quarter and year) of map data. |
| [Msg\_MapActionRequestGeneric](../api-functions/map-data/index.md#msg_mapactionrequestgeneric) | This is designed to be used for the specific version map update process CoPilot. This API can be used to download and update to a specific version(denoted by a quarter and year) of map data. |
| [Msg\_MapActionRequestDataList](../api-functions/map-data/index.md#msg_mapactionrequestdatalist) | This is designed to retrieve the currently installed or licensed list of maps on CoPilot |
| [Msg\_MapAddActionRequestCallback](../api-functions/map-data/index.md#msg_mapaddactionrequestcallback) | This API is used to receive the notification sent by CoPilot while processing the requests sent using the Msg\_MapActionRequestSpecific, Msg\_MapActionRequestGeneric, or Msg\_MapActionRequestDataList APIs. |
| [Msg\_MapAddDownloadStatusCallback](../api-functions/map-data/index.md#msg_mapadddownloadstatuscallback) | This API is used to receive the current download status generated by CoPilot while processing the download requests sent using the Msg\_MapActionRequestSpecific, Msg\_MapActionRequestGeneric, or Msg\_MapActionRequestDataList APIs. |

#### Advanced Features

##### RouteSync

These APIs are used to work with RouteSync functionalities.

| API | Description |
| --- | --- |
| [Msg\_SendFlex](../api-functions/routing/index.md#msg_sendflex) | CoPilot is able to receive a route planned via a third-party application passed into CoPilot via latitude/longitude values. These locations will be used to generate the matching route /roads already planned. This is used to send a raw flex message from the SDK to CoPilot. Client Application cannot generate messages to be sent. Currently Only RouteSync Object received from PC\*Miler can be used with this. |
| [Msg\_SetFlexCallback](../api-functions/routing/index.md#msg_setflexcallback) | This API is used to set the callback for RouteSync message which allows client application to monitor when and where the user left the prescribed route, joined the route and total out of route mileage. |
| [Msg\_SendManagedRouteJSON](../api-functions/routing/index.md#msg_sendmanagedroute) | CoPilot is able to receive managed routes using JSON. These locations will be used to generate the matching route /roads already planned, handle response events from CoPilot on a per event basis. Each event will have its own callback function. |
| [Msg\_ManagedRouteCallback](../api-functions/routing/index.md#msg_managedroutecallback) | This API is used to set the callback for RouteSync managed message which allows client application to monitor when CoPilot receives the Routesync data. |
| [Msg\_GetPointsOffRouteSyncRoute](../api-functions/routing/index.md#msg_getpointsoffroutesyncroute) | Provides lat/long coordinates from the input file that is not included on the route generated by CoPilot. These details are provided through subscription of Msg\_ID\_RouteSyncPointsOff. |

##### Text-To-Speech

The below APIs are used to enable CoPilot TTS voice to read strings passed into it from third party applications.

| API | Description |
| --- | --- |
| [Text-To-Speech API](../api-functions/speech/index.md#text-to-speech-tts-api) | This API is used to send the request to CoPilot to speak the TTS message. For this to work, CoPilot should have TTS voices selected. |
| [Msg\_TTSRequestCallback](../api-functions/speech/index.md#msg_ttsrequestcallback) | This API is used to set callback to receive notifications when requesting a TTS message to be played by CoPilot. |
| [MsgFlexTTSCallback](../api-functions/speech/index.md#msgflexttscallback) | Function definition of the callback function when setting a callback using Msg\_TTSRequestCallback. |

##### Advanced Optimization APIs

Below are the APIs user for the advanced optimization calculations which can be made by CoPilot

| API | Description |
| --- | --- |
| [ALK\_SendRouteHeader](../api-functions/optimization/index.md#alk_sendrouteheader) | User can pass the route header information by using this function. This is the first function needs to call before passing the stops, this defines driver start time, start location and end location. |
| [ALK\_SendRouteStop](../api-functions/optimization/index.md#alk_sendroutestop) | This function will pass the destination address details; including open and close window time and the onsite wait time. This function needs to be called for each destination. |
| [ALK\_SendRouteStopWithBlockWindowTime](../api-functions/optimization/index.md#alk_sendroutestopwithblockwindowtime) | This function will pass the destination address details; including open and close window time and the onsite wait time (same as ALK\_SendRouteStop), in addition, the blocking window open and close time. A blocking time means, do not reach this destination between these two times. For example a shop is open between 9am to 5 but closes 12pm to 1pm for lunch. |
| [ALK\_SendRouteStopWithSecondWindowTime](../api-functions/optimization/index.md#alk_sendroutestopwithsecondwindowtime) | This function will pass the destination address details; including open and close window time and the onsite wait time (same as ALK\_SendRouteStop), in addition, a second window open and close time. A second time window is when you provide two positive destination reached time. For example a shop is open between 9am to 12pm and 1pm to 5pm. |
| [ALK\_StartETACalculation](../api-functions/optimization/index.md#alk_startetacalculation) | After passing route header and destination details, call this function to start the Optimization and/or ETA calculation process. |
| [ALK\_StopETACalculation](../api-functions/optimization/index.md#alk_stopetacalculation) | This call will stop the ETA calculation process at an appropriate time. |

##### Geofence

Below APIs are used to draw polygons and retrieve geofence events based upon drivers entering or exiting defined zones

| API | Description |
| --- | --- |
| [Msg\_ImportPolygonSet](../api-functions/geofence/index.md#msg_importpolygonset) | This API is used to import Polygon Sets from an XML file. See note 2 for an example input file and note 3 for a description of the fields available for these objects. |
| [Msg\_DeletePolygons](../api-functions/geofence/index.md#msg_deletepolygons) | This API is used to delete polygons. It can delete all polygons, a specific polygon set, or a specific polygon or polygons within a specific set. |
| [Msg\_SetPolygonSetProperty](../api-functions/geofence/index.md#msg_setpolygonsetproperty) | This API is used to set a value of a polygon set after it has been imported. |
| [Msg\_SetPolygonProperty](../api-functions/geofence/index.md#msg_setpolygonproperty) | This API is used to set a value of a polygon after it has been imported. |
| [Msg\_GetPolygonSetProperty](../api-functions/geofence/index.md#msg_getpolygonsetproperty) | This API is used to get a value of a property of a polygon set after it has been imported. |
| [Msg\_GetPolygonProperty](../api-functions/geofence/index.md#msg_getpolygonproperty) | This API is used to get a value of a property of a polygon after it has been imported. |
| [Msg\_GetGeofenceEventInfo](../api-functions/geofence/index.md#msg_getgeofenceeventinfo) | Decode and retrieve the information contained in a message buffer received through a subscription to Msg\_ID\_GeofenceEvent. These events occur when the users current position enters or leaves a geofence containing flags to send messages |
| [Msg\_GetGeofenceRoutingEventInfo](../api-functions/geofence/index.md#msg_getgeofenceroutingeventinfo) | Decode and retrieve the information contained in a message buffer received through a subscription to Msg\_ID\_GeofenceRoutingEvent. This event is triggered when a new route is created which passes through any geofences with the “RouteThroughEvent” property set. |

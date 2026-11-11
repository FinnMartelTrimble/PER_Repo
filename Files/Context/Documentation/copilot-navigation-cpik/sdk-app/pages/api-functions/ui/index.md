---
title: "UI"
source_url: "https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/ui/"
section: "sdk-app"
fetched_at: "2026-11-03T23:34:50.022Z"
---

# UI

## Msg\_SendWindowMode

Change the application window’s show state, including hide and topmost options. Sends a message to the CoPilot application GUI to request a change to the application window’s show state, activation, and Z-order from the host’s operating system.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```csharp
long Msg_SendWindowMode(long wm,
                        long lDestID = CONN_ID_NONE);
```

**Flags**

WM\_SH\_HIDE Request that the show state be set to “HIDE”. WM\_SH\_SHOW Request that the show state be set to “SHOW”.

WM\_Z\_TOPMOST Request that the window be made topmost (always on top). WM\_Z\_NOTOPMOST Request that the window be made non-topmost.

**Parameters**

| Parameter | Description |
| --- | --- |
| `wm` | The new Window show state, activation, and/or Z-order. Values are constructed by combining the above values using bitwise-or ( \\ ). |
| `lDestID` | Destination ID received in the callback function established for handling connection event change messages (this callback function is the first parameter passed to Msg\_Startup call). Omit or set to CONN\_ID\_NONE when sending CoPilot control commands to same local machine. |

**Return Value**

-   ≤ 0 - Failed
-   > 0 - Successful

```c++
//Use in Msg_SendWindowMode
#define WM_SH_NONE 0x00
#define WM_SH_HIDE 0x01
#define WM_SH_SHOW 0x02
#define WM_SH_MASK 0x03
#define WM_Z_NONE 0x0000
#define WM_Z_NOTOPMOST 0x0200
#define WM_Z_TOPMOST 0x0400
#define WM_Z_MASK 0x0700
```

**Note**

-   Android Platform only supports WM\_SH\_HIDE. Rest identifiers are not supported in Android Platform.
-   Please note that if a destination is set when CoPilot is the background application, it will continue to generate a route based upon the GPS, utilizing CPU resource.
-   It is advisable if using ‘Hide’ CoPilot to clear destinations from the trip list before doing so. This can be done by sending a new blank destination into CoPilot.

* * *

## Msg\_ZoomToStop

CoPilot will zoom to a given location on the map. This is not added as a destination, but used to mark/search an area that is not the current location.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```csharp
long Msg_ZoomToStop(char *pName,
                    char *pAddress,
                    char *pCity,
                    char *pState,
                    char *pZip,
                    char *pJurisdiction,
                    long lLat,
                    long lLon,
                    char *pNorthing = NULL,
                    char *pEasting = NULL,
                    char *pGridSQ = NULL,
                    long lDestID = CONN_ID_NONE,
                    long lSrcID = CONN_ID_NONE);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `pName` | pass as NULL |
| `pAddress` | Street Name. |
| `pCity` | City name. |
| `pState` | State abbreviation. |
| `pZip` | Valid 5-digit zip code (USA/Europe) or 4-7 digit full postcode (UK only) or 6 digit Netherlands postcode |
| `pJurisdiction` | Jurisdiction |
| `lLat` | Latitude, expressed as an integer value in millionths of a degree. |
| `lLon` | Longitude, expressed as an integer value in millionths of a degree. |
| `pNorthing` | Northing for the OS Grid, the number of digits should be between 2-5 and should be equal to the number of digits in pEasting. |
| `pEasting` | Easting for the OS Grid, the number of digits should be between 2-5 and should be equal to the number of digits in pNorthing. |
| `pGridSq` | Grid Square abbreviation, the number of characters should be equal to 2. |

**Return Value**

-   ≤ 0 - Failed
-   > 0 - Successful

**Note**

-   All Latitude and Longitude values are sent as long integers. These values are encoded as millionths of a degree. North and East are positive values, South and West are negative values. For example, the Trimble Maps London office is located at 0.122805W & 51.518220N so it should be passed as -122805 longitude & 51518220 latitude.

-   This API is not responsible for adding the stops as destination. If stop is not being added, pName parameter is not used and should be passed as NULL. For adding the stop, please look at the Msg\_TripLoad, Msg\_TripAddStop, Msg\_TripAddStopWithHouseNum and Msg\_SendTrip.

-   All the flags which were passed using Msg\_ZoomToStop can be removed in CoPilot by using the same API with lLat and LLon as a -1.

* * *

## Msg\_ResizeCoPilotReq

Request to resize CoPilot window after CoPilot is already launched.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10 |

**Syntax** (Prototyped in alkmsg.h)

```csharp
long Msg_ResizeCoPilotReq(unsigned long lLeft,
                          unsigned long lTop,
                          unsigned long lHeight,
                          unsigned long lWidth,
                          unsigned long lDPI,
                          long lDestID = CONN_ID_NONE,
                          long lSrcID = CONN_ID_NONE);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `lLeft` | Left |
| `lTop` | Top |
| `lHeight` | Height |
| `lWidth` | Width |
| `lDPI` | DPI (for appropriate values look at the table below) |
| `lDestID` | Destination ID received in the callback function established for handling connection event change messages (this callback function is the first parameter passed to **Msg\_Startup** call). Omit or set to CONN\_ID\_NONE when sending CoPilot control commands to same local machine. |
| `lSrcID` | Unique ID of the sender of the message. Omit or set to CONN\_ID\_NONE when sending CoPilot control commands to same local machine. |

**Return Value**

-   < 0 - Failed to send message to CoPilot
-   0 | Unable to send message as SDK didn’t find connection
-   > 0 - Successful

**Note**

To achieve this functionality, users must start CoPilot using forcedims parameter in ALK\_StartCoPilotEx function. If the user starts CoPilot without using forcedims parameters, then the Resize functionality will not work.

-   The length and width should only be **even** numbers (odd number are not supported)

-   Also please set the following in [user.cfg](https://developer.trimblemaps.com/copilot-navigation/feature-guide/operating-features/configuration-options/#usercfg) in CoPilot directory to enable image scaling based on your resolution (if not using standard resolution).

`[Image]`
`"AllowSquish"=1`

| Resolution | DPI Values used by CoPilot |
| --- | --- |
| 240 X 320 ; 320 X 240 ; 320 X 320 | 122 |
| 480 X 272 | 128 |
| 400 X 240 ; 240 X 400 | 286 |
| 320 X 460; 480 X 300 | 163 |
| 480 X 800 | 256 |

* * *

## Msg\_POIAlertParse

Required to retrieve results of a POI Alert callback. Decodes and retrieves the message ID from a POI alert message buffer.

Use Msg\_ParserDelete to free the memory when finished with ParserID.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.6 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```csharp
long lPOIAlertMsgId = Msg_POIAlertParse (void *pBytes,
                                  unsigned long bytes);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `pBytes` | The message buffer passed by the system to the user-specified callback function, set by Msg\_UpdateOptions(). |
| `bytes` | The size of the message buffer in bytes, passed by the system to the user specified callback function, set by Msg\_UpdateOptions(). |

**Return Value**

-   < 0 - Unable to allocate message buffer
-   ≥ 0 - Successful, Returned Message ID needed for subsequent calls to Msg\_POIAlterGetHeader and Msg\_POIAlertGetDetail

* * *

## Msg\_POIAlertGetHeader

Required to retrieve results of a POI Alert callback. Decodes and retrieves the message ID from a POI alert message buffer.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.6 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```csharp
long Msg_POIAlertGetHeader (unsigned long lPOIMsgId,
   long & rError,
   unsigned long & rPOIAlertCount)
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `lPOIMsgId` | Message buffer handle returned by Msg\_POIAlertParse. |
| `rError` | If there were any errors, if there are no errors, this will be 0. |
| `rPOIAlertCount` | Number of POI Alerts in this message. |

**Return Value**

-   0 - Unable to find POIAlterMsgID from the cache list
-   1 - Successful

Error code returns in rError:

-   \-1 - Unable to get current alters
-   \-2 - Not enough memory

* * *

## Msg\_POIAlertGetDetails

Required to retrieve results of a POI Alert callback. Decodes and retrieves the message ID from a POI alert message buffer.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.6 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```csharp
long Msg_POIAlertGetDetails(unsigned long lPOIAlertMsgId,
   unsigned long lIndex,
   char *pName,
   unsigned long lNameLen,
   double &distOffRoute,
   double &distanceToDest,
   double &distFromCurrent,
   double &dLat,
   double &dLon,
   unsigned long &lHeading,
   int &typeID);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `lPOIMsgId` | Message buffer handle returned by Msg\_POIAlertParse. |
| `lIndex` | Index of the poi alert whose information is being retrieved. |
| `pName` | A user-allocated buffer to store the description of the POI alert. |
| `lNameLen` | The size of the user-allocated buffer pointed to by pName. |
| `distOffRoute` | The distance the POI is off of the route. The units will be in either miles or kilometers, depending on CoPilot’s current unit setting. |
| `distanceToDest` | The distance from the POI to the destination. The units will be in either miles or kilometers, depending on CoPilot’s current unit setting. |
| `distFromCurrent` | The distance from the current position to the POI. The units will be in either miles or kilometers, depending on CoPilot’s current unit setting. |
| `dLat` | The latitude of the POI in decimal degrees. |
| `dLon` | The longitude of the POI in decimal degrees. |
| `lHeading` | The heading, in degrees, of the POI. |
| `typeID` | The type ID for the category to which the POI belongs. |

**Return Value**

-   0 - Unable to find POIAlterMsgID from the cache list
-   \-1 - Invalid index value
-   1 - Successful

* * *

## Msg\_ShowGUI

Request to show a specific page within CoPilot. Can be used to hide specific options until no other option available. For example show destination entry menu.

**Syntax** (Prototyped in alkmsg.h)

```csharp
long Msg_ShowGUI(long lIdentifier,
   char *strPayload=NULL,
   long lPayloadLen=0,
   long lDestID = CONN_ID_NONE,
   long lSrcID = CONN_ID_NONE);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `lIdentifier` | Pass any of the valid identifier listed below (Pass -1 to close all the dialogs above navdlg) |
| `strPayload` | Payload of the identifier |
| `lPayloadLen` | Length of the payload |
| `lDestID` | Destination ID received in the callback function established for handling connection event change messages (this callback function is the first parameter passed to Msg\_Startup call). Omit or set to CONN\_ID\_NONE when sending CoPilot control commands to same local machine. |
| `lSrcID` | Unique ID of the sender of the message. Omit or set to CONN\_ID\_NONE when sending CoPilot control commands to same local machine. |

**Return Value**

-   ≤ 0 - Failed
-   > 0 - Successful

Identifiers for Msg\_ShowGUI

```c++
#define Msg_IDT_MENU                 0x0001L
#define Msg_IDT_HOME                 0x0002L
#define Msg_IDT_RECENT               0x0003L
#define Msg_IDT_FAVORITE             0x0004L
#define Msg_IDT_DESTINATION_ADDRESS  0x0005L
#define Msg_IDT_START_MENU           0x0006L
#define Msg_IDT_START_ROUTEDEMO      0x0007L
#define Msg_IDT_START_ROUTINGWIZARD  0x0008L
#define Msg_IDT_SHOW_ROUTINGPROFILE  0x0009L
#define Msg_IDT_SHOW_PLANEDITTRIP    0x000AL
#define Msg_IDT_SHOW_WARNING         0x000BL
#define Msg_IDT_SHOWROUTE            0x000CL
#define Msg_IDT_POI                  0x000DL
#define Msg_IDT_NOMAPDATA_WARNING    0x000EL
#define STOP_ROUTEDEMO               0x000FL
```

Response (Msg\_IDT\_SHOW\_GUI) : lPayload will contain value of above listed identifier.

#### Msg\_IDT\_MENU

Shows the Quick Menu available through the navigation screen.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

Request (Msg\_IDT\_MENU):

-   Once a request is received, CoPilot will show main menu.

#### Msg\_IDT\_HOME

Passes a new destination saved within CoPilot as the Favorite - Home. If no home address is set it will display address entry to add Home address.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

Request (Msg\_IDT\_HOME):

-   Once received, CoPilot will add the home to the destination and show route preview screen.

-   If favorite is not added as a Home then CoPilot will show add destination screen.

#### Msg\_IDT\_RECENT

Shows the Recent history of destinations entered.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

Request (Msg\_IDT\_RECENT):

-   Once a request is received, CoPilot will show the recent destination screen.

#### Msg\_IDT\_FAVORITE

Shows the Favorite List saved within CoPilot.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

Request (Msg\_IDT\_FAVORITE):

-   Once a request is received, CoPilot will show the favorite screen.

#### Msg\_IDT\_DESTINATION\_ADDRESS

This will show the Address Entry screen allowing the user to input a destination and geocode an address.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

Request (Msg\_IDT\_DESTINATION\_ADDRESS):

-   Once a request is received, CoPilot will show address entry screen.

#### Msg\_IDT\_START\_ROUTEDEMO

Starts a Demo Trip running.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

Request (Msg\_IDT\_START\_ROUTEDEMO):

-   Once a request is received, CoPilot will show the route demo.

-   This requires that CoPilot should have a trip with at least 2 stops.

**Note** The above command is not used to show CoPilot. If the user wants to show CoPilot, then they will be required to call Msg\_SendWindowMode(WM\_SH\_SHOW) along with the above command.

#### Msg\_IDT\_START\_ROUTINGWIZARD

Shows the current route that has been calculated by CoPilot.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

Request (Msg\_IDT\_START\_ROUTINGWIZARD):

-   Once a request is received, CoPilot will show the routing wizard.

**Note** The command above is not used to show CoPilot. If the user wants to show CoPilot, then they will be requited to call Msg\_SendWindowMode(WM\_SH\_SHOW) along with the command above.

#### MSG\_IDT\_SHOW\_ROUTINGPROFILE

Shows the Routing Profile menu screens within CoPilot.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

Request (Msg\_IDT\_SHOW\_ROUTINGPROFILE):

-   Once the request is received, CoPilot will show the route profile.

**Note** The command above is not used to show CoPilot. If the user wants to show CoPilot, then they will be requited to call Msg\_SendWindowMode(WM\_SH\_SHOW) along with the command above.

#### Msg\_IDT\_SHOW\_PLANEDITTRIP

Shows the Plan Edit Trip screens.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

Request (Msg\_IDT\_SHOW\_PLANEDITTRIP):

-   Once the request is received, CoPilot will show the plan-edit trip screen

**Note** Above command is not used to show CoPilot. If the user wants to show CoPilot, then they will be requited to call Msg\_SendWindowMode(WM\_SH\_SHOW) along with the command above.

#### Msg\_IDT\_SHOW\_WARNING

Displays the End User License Agreement acceptance screen.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

Request (Msg\_IDT\_SHOW\_WARNING):

-   Once a request is received, CoPilot will show the legal warning message.

Note: Above command is not used to show CoPilot. If the user wants to show CoPilot, then they will be requited to call Msg\_SendWindowMode(WM\_SH\_SHOW) along with the command above.

#### Msg\_IDT\_SHOWROUTE

Calculates and Shows the Route.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

Request (Msg\_IDT\_SHOWROUTE):

-   Once a request is received, CoPilot will calculate and show a route.

Note: Above command is not used to show CoPilot. If the user wants to show CoPilot, then they will be requited to call Msg\_SendWindowMode(WM\_SH\_SHOW) along with the command above.

#### Msg\_IDT\_POI

Shows the POI page.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

Request (Msg\_IDT\_POI):

-   Once a request is received, CoPilot will show the POI page.

Note: Above command is not used to show CoPilot. If the user wants to show CoPilot, then they will be required to call Msg\_SendWindowMode(WM\_SH\_SHOW) along with the command above.

#### Msg\_IDT\_NOMAPDATA\_WARNING

Shows the No Map Data Warning pop-up.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

Request (Msg\_IDT\_NOMAPDATA\_WARNING):

-   Once a request is received, CoPilot will show message the “There is no map data on the latitude/longitude you entered. Please try again”.

#### Msg\_IDT\_STOP\_ROUTEDEMO

Stops the route demo.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

Request (Msg\_IDT\_STOP\_ROUTEDEMO):

-   Once a request is received, CoPilot will stop the route demo if it is being played.

-   This requires that CoPilot should have a trip with at least 2 stops.

* * *

## Msg\_GetGuidanceMapSizeSharedMem

Msg\_SharedMem APIs are to be used when you want to add a CoPilot window within your client application. Allocates a text message buffer and return its buffer handle Extracts the size of the incoming map image. Dependency on Msg\_Subscribe (Msg\_ID\_GetGuidanceMapSize).

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10 |

**Syntax** (Prototyped in alkmsg.h)

```c++
long Msg_GetGuidanceMapSizeSharedMem(long &lSize, long &lFormat, long
&lBytesPerPixel);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `lSize` | This is the size of the map image. (Same as return value) |
| `lFormat` | This is the integer value corresponding to the pixel format (enumEPixelFormat) of the image being sent from CoPilot |
| `lBytesPerPixel` | This is the number of bytes per pixel in the image being transferred. |

**Return Value**

Size of map image coming from CoPilot

```csharp
enum EPixelFormat
{
 EPIXELFORMAT_UNKNOWN = -1, //Pixel Format is not set
 EPIXELFORMAT_323,          //8bpp, colormap or rgb
 EPIXELFORMAT_555,          //15 bpp
 EPIXELFORMAT_565,          //16 bpp
 EPIXELFORMAT_888,          //24 bpp
 EPIXELFORMAT_888BGR,       //24 bpp
 EPIXELFORMAT_RGBA,         //32 bpp
 EPIXELFORMAT_BGRA,         //32 bpp
}
```

**Note**

-   This should be used with Msg\_SharedMemNotifierWaitForEvent, Msg\_GetGuidanceMapSharedMem and Msg\_SharedMemNotifierClearEvent.

-   Type of Image that will be sent from CoPilot.

-   In [user.cfg](https://developer.trimblemaps.com/copilot-navigation/feature-guide/operating-features/configuration-options/#usercfg) (in copilot directory) for gif

```c
   [User Settings]
   MapImageFormat=”gif”
```

-   In [user.cfg](https://developer.trimblemaps.com/copilot-navigation/feature-guide/operating-features/configuration-options/#usercfg) (in CoPilot directory) for png

```c
   [User Settings]
   MapImageFormat=”png”
```

-   In [user.cfg](https://developer.trimblemaps.com/copilot-navigation/feature-guide/operating-features/configuration-options/#usercfg) (in CoPilot directory) for bmp

```c
   [User Settings]
   MapImageFormat=”bmp”
```

-   In [user.cfg](https://developer.trimblemaps.com/copilot-navigation/feature-guide/operating-features/configuration-options/#usercfg) (in CoPilot directory) for raw (pixel data)

```c
   [User Settings]
   MapImageFormat=”raw”
```

-   By default it is set to raw. (We recommend using this format because of performance issues related to conversion of image to other formats).

-   Also please refer to “requesting maps via sdk v9.pdf” for detailed explanation.

* * *

## Msg\_SendDevProjCoordinationReq

If the client application also contains a mapping application, this API will help to match the CoPilot location and zoom level to the inbuilt map – providing the user with smooth switching of maps. It is used to request the device projection coordination. This response is received as Msg\_ID\_DevProjCoordinate. The user needs to setup a callback function using Msg\_UpdateCallback to receive and process the message with message id Msg\_ID\_DevProjCoordinate.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10 |

**Syntax** (Prototyped in alkmsg.h)

```csharp
long Msg_SendDevProjCoordinateReq(long lDestID = CONN_ID_NONE, long lSrcID = CONN_ID_NONE);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `lDestID` | Omit or set to CONN\_ID\_NONE when sending CoPilot control commands to same local machine. |
| `lSrcID` | Unique ID of the sender of the message. Omit or set to CONN\_ID\_NONE when sending CoPilot control commands to same local machine. |

**Return Value**

-   0 - Error
-   > 0 - Success

* * *

## Msg\_DevProjCoordinateGet

This API is used to parse the message which is returned with message Msg\_ID\_DevProjCoordinate. This is returned when called via Msg\_SendDevProjCoordinationReq and the information matching the in build map location is requested.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10 |

**Syntax** (Prototyped in alkmsg.h)

```csharp
long Msg_DevProjCoordinateGet(void *pMsg,
                              long &lTopLeftLat,
                              long &lTopLeftLon,
                              long &lBottomRightLat,
                              long &lBottomRightLon,
                              long &lLeft,
                              long &lTop,
                              long &lRight,
                              long &lBottom);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `pMsg` | The message buffer passed by the system to the user-specified callback function, set by Msg\_UpdateOptions(). |
| `lTopLeftLat` | Latitude of top left corner of the CoPilot map. Expressed as an integer value in millionths of a degree. |
| `lTopLeftLon` | Longitude of top left corner of the CoPilot map. Expressed as an integer value in millionths of a degree. |
| `lBottomRightLat` | Latitude of bottom left corner of the CoPilot map. Expressed as an integer value in millionths of a degree. |
| `lBottomRightLon` | Longitude of bottom left corner of the CoPilot map. Expressed as an integer value in millionths of a degree. |
| `lLeft` | Value of zero (0) is returned in this |
| `lTop` | Value of zero (0) is returned in this |
| `lRight` | Width of the CoPilot window in pixels |
| `lBottom` | Height of the CoPilot window in pixels |

**Return Value**

-   ≤ 0 - Failed
-   > 0 - Success

---
title: "Navigation & Display Settings"
source_url: "https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/settings/navigation-and-display/"
section: "sdk-app"
fetched_at: "2026-11-03T23:34:36.899Z"
---

# Navigation & Display Settings

## Msg\_SendGenericData

Sends a generic data message Msg\_ID\_GenericData to CoPilot. It will to use set/get the settings and request some generic operation.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```c
long Msg_SendGenericData(long lIdentifier,
long lPayload,
long lDestID = CONN_ID_NONE,
long lSrcID = CONN_ID_NONE);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `lIdentifier` | Unique identifier whose value is being sent. |
| `lPayload` | Payload of the identifier. |
| `lDestID` | Destination ID received in the callback function established for handling connection event change messages (this callback function is the first parameter passed to **Msg\_Startup** call). Omit or set to CONN\_ID\_NONE when sending CoPilot control commands to same local machine. |
| `lSrcID` | Unique ID of the sender of the message. Omit or set to CONN\_ID\_NONE when sending CoPilot control commands to same local machine. |

**Return Value**

-   ≤ 0 - Failed

-   Greater than 0 = Successful

* * *

## Msg\_GenericDataGet

Decodes and retrieves requested information through Msg\_ID\_GenericData. It is used to receive various types of information from CoPilot, for example, a start/stop trip message, various settings, geocoding result of a stop sent to CoPilot etc.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```c
long Msg_GenericDataGet(void *pBuffer,
   long &lIdentifier,
   long &lPayload);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `pBuffer` | Raw pointer to the buffer received by your callback function (previously set by Msg\_UpdateOptions). |
| `lIdentifier` | Unique identifier whose value is being extracted. |
| `lPayload` | Payload of the identifier. |

**Return Value**

-   ≤ 0 - Failed

-   Greater than 0 - Successful

* * *

## GenericData Identifier Details

The following is a list of identifiers that can be used with this API:

```bash
#define MSG_ID_GenericData              0xf1000115
#define MSG_IDT_STARTTRIP               0x0002L
#define MSG_IDT_STOPTRIP                0x0003L
#define MSG_IDT_GEORESULT               0x0004L
#define MSG_IDT_REQMAPONCE              0x0005L
#define MSG_IDT_ZOOM                    0x0006L
#define MSG_IDT_REQDISTUNIT             0x0007L
#define MSG_IDT_DISTUNIT                0x0008L
#define MSG_IDT_LANGCHNG                0x0009L
#define MSG_IDT_LANG                    0x000AL
#define MSG_IDT_SPEECHCHNG              0x000BL
#define MSG_IDT_SPEECH                  0x000CL
#define MSG_IDT_VIEWMODE                0x000EL
#define MSG_IDT_ITINCLR                 0x0012L
#define MSG_IDT_MUTEALERTCHNG           0x0014L
#define MSG_IDT_ALRTSTATUS              0x0015L
#define MSG_IDT_MAPHEADINGCHNG          0x0016L
#define MSG_IDT_MAPHEADING              0x0017L
#define MSG_IDT_GPSCHNG                 0x001AL
#define MSG_IDT_GPS                     0x001BL
#define MSG_IDT_UICONTROLCHNG           0x001CL
#define MSG_IDT_UICONTROL               0x001DL
#define MSG_IDT_NAVMODECHNG             0x001EL
#define MSG_IDT_NAVMODE                 0x001FL
#define MSG_IDT_APPALERTOPTIONS         0x0022L
#define MSG_IDT_INFOBARCHNG             0x0025L
#define MSG_IDT_INFOBAR                 0x0026L
#define MSG_IDT_REPEATSPOKENINST        0x0028L
#define MSG_IDT_VOLUMECHNG              0x0029L
#define MSG_IDT_VOLUME                  0x002AL
#define MSG_IDT_DAYNIGHTMODECHNG        0x002DL
#define MSG_IDT_DAYNIGHTMODE            0x002EL
#define MSG_IDT_MAXTYPEAHEADCHNG        0x0035L
#define MSG_IDT_MAXTYPEAHEAD            0x0036L
#define MSG_IDT_CLEARPOISEARCH          0x0037L
#define MSG_IDT_CLEARADDRESSSEARCH      0x0038L
#define MSG_IDT_ROUTEFERRYAVOIDCHNG     0x003AL
#define MSG_IDT_ROUTEFERRYAVOID         0x003BL
#define MSG_IDT_VIEWEXTENDED2DMODE      0x003CL
#define MSG_IDT_SIPCONTROLCHNG          0x003EL
#define MSG_IDT_SIPCONTROL              0x003FL
#define MSG_IDT_RESETSPEEDVARZOOM       0x0040L
#define MSG_IDT_ROUTINECOMPLETED        0x0041L
#define MSG_IDT_TRIP_RESULT             0x0043L
#define MSG_IDT_SHOW_GUI                0x0044L
#define MSG_IDT_RELEASE_CACHEMEMORY     0x0045L
#define MSG_IDT_TOGGLESTOPORWAYPOINT    0x0046L
#define MSG_IDT_BACKLIGHT               0x0047L
#define MSG_IDT_SCREENORIENTATION       0x0048L
#define MSG_IDT_SPEEDLIMIT              0x004CL
#define MSG_IDT_COMPASS                 0x004DL
#define MSG_IDT_LIVELINK                0x004EL
#define MSG_IDT_REOPENGPSPORT           0x0050L
#define MSG_IDT_RESIZEMAP_COMPLETED     0x005CL
#define MSG_IDT_TRUCKWARNING            0x005DL
#define MSG_IDT_TRUCKWARNING_LOOKAHEAD  0x005FL
#define MSG_IDT_UTURNCOST               0x0060L
#define MSG_IDT_POIDISPLAY_OPTION       0x0061L
#define MSG_IDT_SHOWDESPITEDIST         0x0062L
#define MSG_IDT_TRUCKALERTS_TO_SDKONLY  0x0063L
#define MSG_IDT_ERASETRIP_ONEXIT        0x0064L
#define MSG_IDT_SETMAPDRAG              0x0072L
#define MSG_IDT_TURNINSTRUCTIONALERT    0x0073L
#define MSG_IDT_LOADPROFILE_RESULT      0x0074L
#define MSG_IDT_FAVORITES_SET_RESULT    0x0080L
```

* * *

### Msg\_IDT\_GEORESULT

Returns result for geocoding success, including error codes for destination details that have failed to geocode. To be used following Msg\_SendTrip

```c
#define Msg_IDT_GEORESULT = 0x0004L
```

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

**Request**

-   No Request.

-   It will return as Geocoding result for each stop, once you use Msg\_SendTrip function.

Response (Msg\_IDT\_GEORESULT):

-   lPayload will contain error code results of stop geocoding

| Identifier | Error code | Description |
| --- | --- | --- |
| #define Msg\_GEORESULT\_GENERAL | 0x0000L | No error |
| #define Msg\_GEORESULT\_NODATA | 0x0001L | No data found |
| #define Msg\_GEORESULT\_INSUFPARAM | 0x0002L | Insufficient parameter |
| #define Msg\_GEORESULT\_INVLDOSGRDPARAM | 0x0003L | Invalid OS grid parameter |
| #define Msg\_GEORESULT\_INVLDSTRTNAME | 0x0004L | Invalid street name |
| #define Msg\_GEORESULT\_INVLDSTRTTYP | 0x0005L | Invalid street type |
| #define Msg\_GEORESULT\_INVLDSTRTDIR | 0x0006L | Invalid street direction |
| #define Msg\_GEORESULT\_INVLDSTABRV | 0x0007L | Invalid state abbreviation |
| #define Msg\_GEORESULT\_INVLDSTZIP | 0x0008L | Invalid state/zip code |
| #define Msg\_GEORESULT\_INVLDCITYZIP | 0x0009L | Invalid city/zip code |
| #define Msg\_GEORESULT\_NOTEXCTMATCH | 0x000AL | No exact match found |
| #define Msg\_GEORESULT\_NOMAPDATA | 0x000BL | No map data for given lat/long |
| #define Msg\_GEORESULT\_STATEONLY | 0x000CL | No city/zip |
| #define Msg\_GEORESULT\_BADZIP | 0x000DL | Postal code mismatch/parse error |
| #define Msg\_GEORESULT\_UNKNOWNERROR | 0x000EL | Unknown error |
| #define Msg\_GEORESULT\_BADCITY | 0x000FL | Bad City |
| #define Msg\_GEORESULT\_DIFFADDRLATLONG | 0x0010L | Given Lat/long and address are > 0.5 mile and CoPilot geocoded based on lat/long |
| #define Msg\_GEORESULT\_MULTIPLEMATCH | 0x00FFL | Multiple match found, however CoPilot has chosen the best stop |

* * *

## Trip Planning and Options

### Msg\_IDT\_TOGGLESTOPORWAYPOINT

Use this function to toggle a Stop to a Waypoint and vice versa. Only intermediate Stops can be marked as a Waypoint so it is not possible to toggle the first or the last Stop in a Trip. Therefore, this API should only be used when more than two Stops exist in the Trip. This API should be used after a Stop has been added via Msg\_AddStop() and Msg\_TripSend().

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

```c++
#define Msg_IDT_TOGGLESTOPORWAYPOINT = 0x0046L
```

Request (Msg*IDT* TOGGLESTOPORWAYPOINT):

-   Pass lPayload equal to the zero-based index of the Stop to toggle. The first Stop in the Trip has index 0, so the index passed should be greater than or equal to 1.

Response (Msg\_IDT\_TOGGLESTOPORWAYPOINT):

-   Return value = 1

* * *

### Msg\_IDT\_ITINCLR

Returns identifier once trip itinerary is cleared.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

**Response** Response is received as generic identifier once trip itinerary is cleared.

* * *

## Routing Profile

### MSG\_IDT\_ADDROUTINGPROFILE

This identifier will provide a callback with the routing profile that has been added to CoPilot. This will include attributes such as vehicle type and profile name. The routing profile will be provided in a JSON format which can be modified and returned to amend the routing profile.

Msg\_SetFlexCallback can be used to set the callback and Msg\_SendGenericTextData should be used with MSG\_IDT\_ADDROUTINGPROFILE to create the profile within CoPilot.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 10.9.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```java
public static native int Msg_SendGenericTextData(int lIdentifier, int lPayload, String strPayload, int lStringLen, int lRequestID, int lDestID, int lSrcID, boolean bAck);
```

```c++
int Msg_SendGenericTextData(int lIdentifier, int lPayload, char *strPayload = 0, int stringLen = 0, int lRequestID = 0, int lDestID = CONN_ID_NONE, int lSrcID = CONN_ID_NONE, bool bAck = false);
```

```c#
public static extern int Msg_SendGenericTextData(int lIdentifier, int lPayload, byte[] strPayload, int stringLen, int lRequestID, int lDestID, int lSrcID, bool bAck);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| lIdentifier | MSG\_IDT\_ADDROUTINGPROFILE |
| lPayload | Profile vehicle type from the enum [EVehicleType](../../routing/index.md#evehicletype) |
| strPayload | String that represents the name of the new profile |
| iStringLen | Length of the profile name |
| iRequestID | Not necessary for this call, send in -1 |
| iDestID | Not necessary for this call, send in -1 |
| iSrcID | Not necessary for this call, send in -1 |
| bAck | Not necessary for this call, send in 0 |

**Return Value**

| Value | Result |
| --- | --- |
| 0 | Indicates a general connection failure |
| Greater than 0 | Success and indicated the number of bytes sent successfully to CoPilot |

**Callback Function** The function set in Msg\_SetFlexCallback receives the newly created profile in JSON format

**Return Codes**

| Code | Description |
| --- | --- |
| MSG\_ROUTINGPROFILERESULT\_SUCCESS | successfully set RoutingProfile |
| MSG\_ROUTINGPROFILERESULT\_FAIL | Internal Unknown Failure |
| MSG\_ADDROUTINGPROFILERESULT\_UNLICENSED\_VEHICLE\_EXCEPTION | Cannot Profile due to Licensing (generally trying to add a truck profile when only licensed for auto) |
| MSG\_ADDROUTINGPROFILERESULT\_INVALID\_PROFILE\_NAME\_EXCEPTION | Invalid Name |
| MSG\_ADDROUTINGPROFILERESULT\_DUPLICATE\_PROFILE\_NAME\_EXCEPTION | name already exists |
| MSG\_ADDROUTINGPROFILERESULT\_CREATION\_FAILED | Internal Failure |
| MSG\_MODIFYROUTINGPROFILERESULT\_FAILED\_CANNOT\_MODIFY\_DEFAULT | Cannot Add Profile with default profile name |
| MSG\_ROUTINGPROFILERESULT\_INVALID\_VEHICLETYPE | User sent in an invalid Vehicle Type. |
| MSG\_ROUTINGPROFILERESULT\_REGION\_NOT\_SET | Can occur if a profile is sent in the API prior to downloading and setting the default region |

**Sample Code**

```c#
Msg.Msg_SetFlexCallback(Util.ConvertString("TSdkRoutingProfileJsonRsp"), delOnRoutingProfileResponseCB);
  Msg.Msg_SendGenericTextData(Msg.MSG_IDT_ADDROUTINGPROFILE,
  ConvertVehicleTypeDropBoxIndexToVehicleType(),
  strProfileName,
  strProfileName.length(), -1, -1, -1, false);
```

### MSG\_IDT\_ROUTINGPROFILE\_ACTION

#### MSG\_IDT\_ROUTINGPROFILE\_REQUEST

This Identifier (MSG\_IDT\_ROUTINGPROFILE\_ACTION) and Payload (MSG\_IDT\_ROUTINGPROFILE\_REQUEST) pair requests the details of a specific routing profile, this identifier together with a string detailing the requested routing profile name should be passed. CoPilot routing profiles can be added, returned or amended by passing the routing profile JSON file.

To ensure this identifier is returned, Msg\_SetFlexCallback should be set to ensure that a response is received.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 10.9.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```java
public static native int Msg_SendGenericTextData(int lIdentifier, int lPayload, String strPayload, int lStringLen, int lRequestID, int lDestID, int lSrcID, boolean bAck);
```

```C++
int Msg_SendGenericTextData(int lIdentifier, int lPayload, char *strPayload = 0, int stringLen = 0, int lRequestID = 0, int lDestID = CONN_ID_NONE, int lSrcID = CONN_ID_NONE, bool bAck = false);
```

```c#
public static extern int Msg_SendGenericTextData(int lIdentifier, int lPayload, byte[] strPayload, int stringLen, int lRequestID, int lDestID, int lSrcID, bool bAck);
```

**Parameters**

| Parameter | Descriptions |
| --- | --- |
| lIdentifier | MSG\_IDT\_ROUTINGPROFILE\_ACTION |
| lPayload | MSG\_IDT\_ROUTINGPROFILEREQUEST - the action being executed |
| strPayload | The name of the profile being requested |
| strLen | The string length of the profile name |
| iRequestID | Not necessary for this call, send in -1 |
| iDestID | Not necessary for this call, send in -1 |
| iSrcID | Not necessary for this call, send in -1 |
| bAck | Not necessary for this call, send in 0 |

**Return Value**

| Value | Result |
| --- | --- |
| 0 | Indicates a general connection failure |
| Greater than 0 | Success and indicated the number of bytes sent successfully to CoPilot |

**Callback Function** The function set in Msg\_SetFlexCallback receives the newly created profile in JSON format

**Return Codes**

| Return Code | Description |
| --- | --- |
| MSG\_ROUTINGPROFILERESULT\_FAILED\_PROFILE\_NOT\_FOUND | Profile not found |

**Sample Code**

```c#
 Msg.Msg_SetFlexCallback(Util.ConvertString("TSdkRoutingProfileJsonRsp"), delOnRoutingProfileResponseCB);
  Msg.Msg_SendGenericTextData(Msg.MSG_IDT_ROUTINGPROFILE_ACTION,
    Msg.MSG_IDT_ROUTINGPROFILE_REQUEST,
    Util.ConvertString(txtBoxProfileName.Text),
    txtBoxProfileName.TextLength, -1, -1, -1, false);
```

#### MSG\_IDT\_REQUESTACTIVEPROFILE

* * *

This identifier (MSG\_IDT\_ROUTINGPROFILE\_ACTION) and payload (MSG\_IDT\_REQUESTACTIVEPROFILE) pair requests the details of the active routing profile. CoPilot routing profiles can be added, returned or amended by passing the routing profile JSON file.

To ensure this identifier is returned, Msg\_SetFlexCallback should be set to ensure that a response is received.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 10.9.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```java
public static native int Msg_SendGenericTextData(int lIdentifier, int lPayload, String strPayload, int lStringLen, int lRequestID, int lDestID, int lSrcID, boolean bAck);
```

```c++
int Msg_SendGenericTextData(int lIdentifier, int lPayload, char *strPayload = 0, int stringLen = 0, int lRequestID = 0, int lDestID = CONN_ID_NONE, int lSrcID = CONN_ID_NONE, bool bAck = false);
```

```c#
public static extern int Msg_SendGenericTextData(int lIdentifier, int lPayload, byte[] strPayload, int stringLen, int lRequestID, int lDestID, int lSrcID, bool bAck);
```

**Parameters**

| Parameters | Description |
| --- | --- |
| lIdentifier | MSG\_IDT\_ROUTINGPROFILE\_ACTION |
| lPayload | MSG\_IDT\_ROUTINGPROFILEREQUEST - the action being executed |
| strPayload | Not necessary for this call, send in null |
| strLen | Not necessary for this call, send in 0 |
| iRequestID | Not necessary for this call, send in -1 |
| iDestID | Not necessary for this call, send in -1 |
| iSrcID | Not necessary for this call, send in -1 |
| bAck | Not necessary for this call, send in 0 |

**Return Value**

| Value | Result |
| --- | --- |
| 0 | Indicates a general connection failure |
| Greater than 0 | Success and indicated the number of bytes sent successfully to CoPilot |

**Callback Function** The function set in Msg\_SetFlexCallback receives the active profile in JSON format

| Return Code | Description |
| --- | --- |
| MSG\_ROUTINGPROFILERESULT\_FAILED\_PROFILE\_NOT\_FOUND | Routing Profile Not Found |

**Sample Code**

```c#
 Msg.Msg_SetFlexCallback(Util.ConvertString("TSdkRoutingProfileJsonRsp"), delOnRoutingProfileResponseCB);
  Msg.Msg_SendGenericTextData(Msg.MSG_IDT_ROUTINGPROFILE_ACTION,
    Msg.MSG_IDT_REQUESTACTIVEPROFILE,
    (byte[])null,0, -1, -1, -1, false);
```

#### MSG\_IDT\_ROUTINGPROFILE\_DELETE

This identifier (MSG\_IDT\_ROUTINGPROFILE\_ACTION) and payload (MSG\_IDT\_ROUTINGPROFILE\_DELETE) pair, when passed with the name of a specific routing profile name will delete the specified routing profile.

To ensure this identifier is returned, Msg\_SetFlexCallback should be set to ensure that a response is received.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 10.9.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```java
public static native int Msg_SendGenericTextData(int lIdentifier, int lPayload, String strPayload, int lStringLen, int lRequestID, int lDestID, int lSrcID, boolean bAck);
```

```c++
int Msg_SendGenericTextData(int lIdentifier, int lPayload, char *strPayload = 0, int stringLen = 0, int lRequestID = 0, int lDestID = CONN_ID_NONE, int lSrcID = CONN_ID_NONE, bool bAck = false);
```

```c#
public static extern int Msg_SendGenericTextData(int lIdentifier, int lPayload, byte[] strPayload, int stringLen, int lRequestID, int lDestID, int lSrcID, bool bAck);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| lIdentifier | MSG\_IDT\_ROUTINGPROFILE\_ACTION |
| lPayload | MSG\_IDT\_ROUTINGPROFILE\_DELETE - the action being executed |
| strPayload | The name of the profile to be deleted |
| strLen | The string length of the profile name |
| iRequestID | Not necessary for this call, send in -1 |
| iDestID | Not necessary for this call, send in -1 |
| iSrcID | Not necessary for this call, send in -1 |
| bAck | Not necessary for this call, send in 0 |

**Return Value**

| Value | Result |
| --- | --- |
| 0 | Indicates a general connection failure |
| Greater than 0 | Success and indicated the number of bytes sent successfully to CoPilot |

| Return Code | Description |
| --- | --- |
| MSG\_ROUTINGPROFILERESULT\_SUCCESS | Successfully deleted RoutingProfile |
| MSG\_ROUTINGPROFILERESULT\_FAILED\_PROFILE\_NOT\_FOUND | Profile not found |
| MSG\_DELETEROUTINGPROFILERESULT\_FAILED\_NAME\_EMPTY | Cannot Delete a Profile without a name |
| MSG\_DELETEROUTINGPROFILERESULT\_FAILED\_CANNOT\_DELETE\_DEFAULT | Cannot delete a default vehicle profile |
| MSG\_DELETEROUTINGPROFILERESULT\_FAILED\_DB\_ERROR | failed to delete profile from database |

**Sample Code**

```c#
Msg.Msg_SendGenericTextData(Msg.MSG_IDT_ROUTINGPROFILE_ACTION,
  Msg.MSG_IDT_ROUTINGPROFILE_DELETE,
  Util.ConvertString(txtBoxProfileName.Text),
  txtBoxProfileName.TextLength, -1, -1, -1, false);
```

#### MSG\_IDT\_ROUTINGPROFILE\_SETASACTIVE

This identifier/payload, when passed with a specific routing profile name, will set that profile as the active profile.

To ensure this identifier is returned, Msg\_SetFlexCallback should be set to ensure that a response is received.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 10.9.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```java
public static native int Msg_SendGenericTextData(int lIdentifier, int lPayload, String strPayload, int lStringLen, int lRequestID, int lDestID, int lSrcID, boolean bAck);
```

```c++
int Msg_SendGenericTextData(int lIdentifier, int lPayload, char *strPayload = 0, int stringLen = 0, int lRequestID = 0, int lDestID = CONN_ID_NONE, int lSrcID = CONN_ID_NONE, bool bAck = false);
```

```c#
public static extern int Msg_SendGenericTextData(int lIdentifier, int lPayload, byte[] strPayload, int stringLen, int lRequestID, int lDestID, int lSrcID, bool bAck);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| lIdentifier | MSG\_IDT\_ROUTINGPROFILE\_ACTION |
| lPayload | MSG\_IDT\_ROUTINGPROFILE\_SETASACTIVE - the action being executed |
| strPayload | The name of the profile to be set as active |
| strLen | The string length of the profile name |
| iRequestID | Not necessary for this call, send in -1 |
| iDestID | Not necessary for this call, send in -1 |
| iSrcID | Not necessary for this call, send in -1 |
| bAck | Not necessary for this call, send in 0 |

**Return Value**

| Value | Result |
| --- | --- |
| 0 | Indicates a general connection failure |
| Greater than 0 | Success and indicated the number of bytes sent successfully to CoPilot |

| Return Code | Description |
| --- | --- |
| MSG\_ROUTINGPROFILERESULT\_SUCCESS | Successfully set Routing Profile as Active Profile |
| MSG\_ROUTINGPROFILERESULT\_FAIL | General Set As Active Profile failure |

**Sample Code**

```c#
Msg.Msg_SendGenericTextData(Msg.MSG_IDT_ROUTINGPROFILE_ACTION,
  Msg.MSG_IDT_ROUTINGPROFILE_SETASACTIVE,
  Util.ConvertString(txtBoxProfileName.Text),
  txtBoxProfileName.TextLength, -1, -1, -1, false);
```

* * *

## Street and POI Search

### Msg\_IDT\_MAXTYPEAHEADCHNG

### Msg\_IDT\_MAXTYPEAHEAD

Use this function in conjunction with Msg\_SearchCity / Msg\_SearchPostcode/Msg\_SearchCityAndPostcode to set the number of results returned.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```txt
#define Msg_IDT_MAXTYPEAHEADCHNG = 0x0035L
#define Msg_IDT_MAXTYPEAHEAD = 0x0036L
```

Request (Msg\_IDT\_MAXTYPEAHEADCHNG):

-   Pass lPayload = any positive value

-   Pass lPayload = -1 to get current max type ahead value

Response (Msg\_IDT\_MAXTYPEAHEAD):

-   lPayload will contain current maximum type ahead value

* * *

### Msg\_IDT\_CLEARPOISEARCH

To be used in conjunction with Msg\_SearchPOIEx, to clear the CoPilot cache memory. We recommend that you use Msg\_ClearPOIResults.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```c++
#define Msg_IDT_CLEARPOISEARCH = 0x0037L
```

Request (Msg\_IDT\_CLEARPOISEARCH):

-   lPayload = Any.

-   Once received this message, CoPilot will free up POI search resources. This should be used once SDK client completes POI search functionality via SDK.

* * *

### Msg\_IDT\_CLEARADDRESSSEARCH

To be used in conjunction with Msg\_SearchCityAndPostcode, to clear the CoPilot cache memory. We recommend that you use Msg\_ClearSearchResults

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```txt
#define Msg_IDT_CLEARADDRESSSEARCH = 0x0038L
```

Request (Msg\_IDT\_CLEARADDRESSSEARCH):

-   lPayload = Any.

-   Once received this message, CoPilot will free up address search resources. This should be use once SDK client complete searching functionality via SDK.

* * *

## Guidance Map

### Msg\_IDT\_REQMAPONCE

To be used in conjunction with Msg\_ID\_GuidanceMap to provide the map image once.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10 |

```c++
#define Msg_IDT_REQMAPONCE = 0x0005L
```

Request (Msg\_IDT\_REQMAPONCE):

-   Once received request, CoPilot will send the current guidance map through Msg\_ID\_GuidanceMap message.

* * *

## Zoom levels and Settings

### Msg\_IDT\_ZOOM

This API enables the client application to zoom in and out of the map image.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```c++
#define Msg_IDT_ZOOM = 0x0006L
```

Request (Msg\_IDT\_ZOOM):

-   Pass lPayload = integer value

-   When using Msg\_IDT\_ZOOM, the payload must be specified in the percentage format. For example, the following call would zoom in the map by 60%:

-   Msg\_SendGenericData(Msg\_IDT\_ZOOM, 40);

-   Whereas, the following call would zoom out the map by 100%:

-   Msg\_SendGenericData(Msg\_IDT\_ZOOM, 200);

-   Please note that the % zooming = (the zoom factor that you passed in) – 100, factors greater than 100 would zoom out the map and factors less than 100 would zoom in the map. A factor equal to 100 would do nothing.

* * *

### Msg\_IDT\_RESETSPEEDVARZOOM

CoPilot in 3D mode will automatically zoom in and out of the map details based upon vehicle speed. Autozoom is currently switched on by default, until the user touches the zoom buttons, this then switches off the autozoom. Use this function to re-enable the autozoom.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```c
#define Msg_IDT_RESETSPEEDVARZOOM = 0x0040L
```

Request (Msg*IDT* RESETSPEEDVARZOOM): - lPayload = Any value - It will reset the speed variable zoom.

Response (Msg\_IDT\_RESETSPEEDVARZOOM): - lPayload = Not applicable (Any value) - Once reset routine is completed, it will send the confirmation back to the calling application.

* * *

## Distance Unit setting

### Msg\_IDT\_REQDISTUNIT

Use to set and get the distance measurement unit set in CoPilot.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```c
#define Msg_IDT_REQDISTUNIT = 0x0007L
```

Enum

```c
enum TUnitsType

{
UT_Miles,
UT_KMs
};
```

Request (Msg\_IDT\_REQDISTUNIT):

-   Pass lPayload = -1 to get distance unit used in CoPilot
-   Pass lPayload = any of the value (Kms/Miles)

Response (Msg\_IDT\_DISTUNIT):

-   lPayload will contain current distance unit used by CoPilot

* * *

## Audio settings

### Msg\_IDT\_MUTEALERTCHNG

Can be used to mute or unmute all audio alerts in CoPilot, including speech. To mute only speech, use *Msg\_IDT\_SPEECHCHNG.*

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```txt
#define Msg_IDT_MUTEALERTCHNG = 0x0014L
#define Msg_ALERT_MUTE = 0
#define Msg_ALERT_UNMUTE = 1
```

Request (*Msg\_IDT\_MUTEALERTCHNG):*

-   Set lPayload = -1 to check if alerts are currently muted or not. Set lPayload = *Msg\_ALRT\_MUTE* to mute alerts in CoPilot.

-   Set lPayload = *Msg\_ALRT\_UNMUTE* to unmute alerts in CoPilot.

Response (*Msg\_IDT\_ALRTSTATUS):*

-   *lPayload* will indicate whether sounds are muted in CoPilot or not.

* * *

### Msg\_IDT\_ALRTSTATUS

Received from CoPilot in response to a *Msg\_IDT\_MUTEALRTCHNG* request to mute or unmute alerts including speech. The payload indicates whether alters are currently muted or not. This refers to all alerts including speech, for speech only use *Msg*IDT* SPEECHCHNG.*

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```txt
#define MSG_IDT_ALRTSTATUS = 0x0015L
#define MSG_ALERT_MUTE       0
#define MSG_ALERT_UNMUTE     1
```

Response (Msg\_IDT\_ALRTSTATUS): lPayload will contain current status of the alert.

* * *

### Msg\_IDT\_REPEATSPOKENINST

CoPilot will play the last spoken instruction.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```txt
#define Msg_IDT_REPEATSPOKENINST = 0x0028L
```

Request(Msg\_IDT\_REPEATSPOKENINST):

-   lPayload = Unused

-   CoPilot will play the last spoken instruction

* * *

### Msg\_IDT\_VOLUMECHNG

### Msg\_IDT\_VOLUME

This will change the volume setting within CoPilot. We recommend using Msg\_IDT\_VOLUME instead of Msg\_IDT\_SPEECH . For Android, CoPilot also update the system volume while all other platform volume is independent of system volume.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```txt
#define MSG_IDT_VOLUMECHNG = 0x0029L
#define MSG_IDT_VOLUME = 0x002AL
```

Request (Msg\_IDT\_VOLUMECHNG): - Pass lPayload = 0 to 5 (0-Mute, 5-Max) + 1 (if device can vibrate) - Pass lPayload = -1 to get current volume level

**Example:**

```txt
if (device can vibrate)
    if (lPayload >= 1)
        Volume = lpayload - 1
        Vibration is on
    else if (lPayload == 0)
        Volume = 0
        Vibration is off
else if (device cannot vibrate)
    Volume = lPayload
```

Response (Msg\_IDT\_VOLUME):

-   lPayload will contain current volume level of CoPilot

* * *

### Msg\_IDT\_TURNINSTRUCTIONALERT

This identifier enables CoPilot to send an event notification to the client application to provide a pre-notification of a navigational audio alert (this will not include any user interaction or menu selection audio) but does include all turn instructions and other notifications provided to the driver from the navigation. The pre-notification alert time is configurable to milliseconds. Once set, the CoPilot SDK will provide a notification that in X time an audio notification will play. Once CoPilot finishes playing the voice instruction, it again sends a notification to the client application that the instruction is finished.

This identifier is useful if playing CoPilot audio instructions via the vehicle audio system and requires this to be muted, enabling the instruction to be heard. Or if multiple applications share the audio output this notification can ensure there is no conflict.

CoPilot will signal the following event. As global event is being used, it will only support the Win32 platform.

Event Name: **CoPilotAudioStart**

Description When CoPilot is about to play an instruction, it will signal this event. The event is auto reset so client application does not need to reset it.

Event Name: **CoPilotAudioCompleted**

Description When CoPilot has finished playing the instruction, it will signal this event. The event is auto reset so client application does not need to reset it.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10 |

```c++
#define Msg_IDT_TURNINSTRUCTIONALERT = 0x00073L
```

Request (Msg\_IDT\_TURNUINSTRUCTIONALERT):

-   lPayload > 0, values are in milliseconds. CoPilot provides notification based upon the *lPayload* value in milliseconds before playing the instruction. CoPilot pre-notification is based upon logic to look ahead on the current route and provide notification based upon current speed and velocity to calculate the pre-notification time. This may mean in some instances, the timing may not be 100% accurate.

-   lPayload = 0 to disable the turn instruction alert notification

-   lPayload = -1 to request current value set for turn instruction alert notification

Response (Msg\_IDT\_TURNUINSTRUCTIONALERT):

-   Payload will contain current setting in Milliseconds

**Using Msg\_IDT\_TURNUINSTRUCTIONALERT in SDK Sample Application**

User can change the Turn Instruction Alert using the SDK Sample Application by using OptionsSettings Turn Audio Alert.

![settings](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image14.png)

settings

![Alert Settings](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image15.png)

Alert\_Settings

User can monitor the audio notification by using OptionsEventsAudio Alert Recorder

![Audio Alert](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image16.png)

Audio\_Alert

![Audio Notification](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image17.png)

AudioNotification

* * *

## View / Day and Night mode

### Msg\_IDT\_VIEWMODE

Changes the current view mode within CoPilot.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```c++
#define Msg_IDT_VIEWMODE = 0x000EL
```

```json
 enum ENavView
 {
    CV_Nav = 0,        // Safety View
    CV_Map_WAMI,       // 2D view and snaps to current location
    CV_Map_NextTurn,   // Next Turn view
    CV_Map_NextStop,   // Next stop view
    CV_Map_3D,         // 3D view
    CV_Map_LastStop,   // Last stop view
    CV_Map_StartStop,  // Start stop view
    CV_Map_Trip,       // Trip view
    CV_Itinerary,      // Itinerary view
    CV_Nav_Map,        // Map view
    V_Map_Hybrid,      // Map and Only for wide screen
    CV_LaneAssist,     // Shows the LaneAssist View
    CV_MapViewer       // Show Map Viewer mode
 };
```

Request (Msg\_IDT\_VIEWMODE):

-   Pass lPayload = Any of the above enum value to set the navigation view
-   CV\_Map\_Hybrid will only support in Wide and Extra Wideorientation
-   CV\_LaneAssist will only support in Wide, Extra Wide & Landscapemode.
-   **Note** Please note that existing popup message in front of nav dialog will get closed when client application requests change view mode.

* * *

### Msg\_IDT\_MAPHEADINGCHNG

### Msg\_IDT\_MAPHEADING

Changes the current heading setting within the view, north up or heading up.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```txt
#define MSG_IDT_MAPHEADINGCHNG = 0x0016L
#define MSG_IDT_MAPHEADING     = 0x0017L
```

```txt
#define  MSG_MAPHEADING_NORTHUP    0
#define MSG_MAPHEADING_DIRUP      1
```

Request (Msg\_IDT\_MAPHEADINGCHNG):

-   Pass lPayload = any of the value(Northup/Up) while setting the option (you must be in 2D map mode as 3D map view does not support this feature)
-   Pass lPayload = -1 to get current map rotation

Response (Msg\_IDT\_MAPHEADING): - lPayload will contain current map rotation value

* * *

### Msg\_IDT\_VIEWEXTENDED2DMODE

Extends the 2D view to include current or last known position and next stop within the stop list.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```c++
#define Msg_IDT_VIEWEXTENDED2DMODE = 0x003CL
```

Request (Msg*IDT* VIEWEXTENDED2DMODE):

-   Pass lPayload = Not applicable
-   It will show the 2D map with the current or last known position and next stop in the itinerary.

* * *

### Msg\_IDT\_DAYNIGHTMODECHNG

### Msg\_IDT\_DAYNIGHTMODE

Changes the setting of day and night mode within CoPilot.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```txt
#define Msg_IDT_DAYNIGHTMODECHNG = 0x002DL
#define Msg_IDT_DAYNIGHTMODE = 0x002EL
```

```txt
enum EMapDayNightMode

{
EDay = 0,
ENight,
EAuto
};
```

Request (Msg\_IDT\_DAYNIGHTMODECHNG):

-   Pass lPayload = any of the EMapDayNightMode while setting the option
-   Pass lPayload = -1 to get current DayNightMode value

Response (Msg\_IDT\_DAYNIGHTMODE):

-   lPayload will contain current status of DayNightMode

* * *

## UI / Information Bar / SIP Control

### Msg\_IDT\_UICONTROLCHNG

### Msg\_IDT\_UICONTROL

Enables the client application to lock the menu within CoPilot, so that the user is not able to access menu options. Often used in conjunction with monitoring vehicle movement to enhance driver safety. To monitor vehicle movement, use Msg\_SendGPSPositionRequest.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```txt
#define Msg_IDT_UICONTROLCHNG = 0x001CL
#define Msg_IDT_UICONTROL = 0x001DL
```

```txt
#define Msg_COPILOT_LOCK_CONTROL 0
#define Msg_COPILOT_UNLOCK_CONTROL 1
```

Request (Msg\_IDT\_UICONTROLCHNG):

-   Pass lPayload = 0/1 to lock/unlock the menu button. Once lock only “Hide” button is enabled on the CoPilot menu.

-   Pass lPayload = -1 to get current status of the UI Control

Response (Msg\_IDT\_UICONTROL):

-   lPayload will contain current status of the UI control

Please note that CoPilot has a feature for Motion Lock, which is handled directly by CoPilot without the need for the SDK. CoPilot will monitor the speed and when above the required threshold will disable interaction with the UI for the user similar to the above description.

* * *

## GPS

### Msg\_IDT\_GPSCHNG

### Msg\_IDT\_GPS

Provides the ability to disable / enable GPS within CoPilot.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10 |

```c++
#define Msg_IDT_GPSCHNG = 0x001AL
#define Msg_IDT_GPS = 0x001BL

#define Msg_GPS_OFF 0
#define Msg_GPS_ON 1
```

Request (Msg\_IDT\_GPSCHNG):

-   Pass lPayload = 0/1 to disable/enable the GPS connection
-   Pass lPayload = -1 to get current status of the GPS connection

Response (Msg\_IDT\_GPS):

-   lPayload will contain current GPS connection status

* * *

### Msg\_IDT\_REOPENGPSPORT

Re-open GPS port to be used in after Msg\_SendNMEA if you want to re-use the default GPS port.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```txt
#define Msg_IDT_REOPENGPSPORT = 0x0050L
```

Request (Msg\_IDT\_REOPENGPSPORT):

-   lPayload = Any value
-   This message must send after client application stops to send NMEA message and wants to use the GPS receiver which is already configured in CoPilot. If user will not send this message, then CoPilot is always waiting for NMEA message via SDK.

Response (Msg\_IDT\_REOPENGPSPORT):

-   lPayload = Not applicable
-   Once message is received by CoPilot, it will send back Msg\_IDT\_REOPENGPSPORT as a confirmation.

* * *

## Navigation Mode

### Msg\_IDT\_NAVMODECHNG

### Msg\_IDT\_NAVMODE

Provides the ability to change the routing type. We recommend using Msg\_SendRoutingProfile API instead.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```c++
#define Msg_IDT_NAVMODECHNG = 0x001EL
#define Msg_IDT_NAVMODE = 0x001FL
```

enum RoutingType

```c++
{
   RTE_Quickest = 0,
   RTE_Shortest,
   RTE_AvoidMajorRoads,
   RTE_Scenic
};
```

Request (Msg\_IDT\_NAVMODECHNG):

-   Pass lPayload = Any of the value from the Routing Type
-   Pass lPayload = -1 to get current routing type

Response (Msg\_IDT\_NAVMODE):

-   lPayload will contain current routing type

* * *

## Routing / Ferry

### Msg\_IDT\_ROUTEFERRYAVOIDCHNG

### *Msg\_IDT\_ROUTEFERRYAVOID*

Ability to avoid Ferries.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```c++
#define Msg_IDT_ROUTEFERRYAVOIDCHNG = 0x003AL
#define Msg_IDT_ROUTEFERRYAVOID     = 0x003BL
```

Request (Msg*IDT* ROUTEFERRYAVOIDCHNG):

-   Pass lPayload = 0 to make routing avoid ferry to false
-   Pass lPayload = 1 to make routing avoid ferry to true
-   Pass lPayload = -1 to get avoid ferry value

Response (Msg*IDT* ROUTEFERRYAVOID):

-   lPayload will contain current avoid ferry value

* * *

## Window and Screen Orientation

### Msg\_IDT\_ROUTINECOMPLETED

To be used in conjunction with Msg\_ID\_WindowMode and Msg\_ID\_ResizeCoPilot to return when the function has completed.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10 |

```c++
#define Msg_IDT_ROUTINECOMPLETED = 0x0041L
```

Response (Msg\_IDT\_ROUTINECOMPLETED):

-   lPayload = 0 once Msg\_ID\_WindowMode routine completed.
-   lPayload = 1 once Msg\_ID\_ResizeCoPilot routine completed.
-   lPayload = 2 once Msg\_Subscribe with Msg\_ID\_GuidanceMap routine completed.
-   lPayload = 3 once Msg\_Unsubscribe with Msg\_ID\_GuidanceMap routine completed.

* * *

### Msg\_IDT\_SCREENORIENTATION

Toggles the screen orientation from Portrait to Landscape and vice versa.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```c++
#define Msg_IDT_SCREENORIENTATION = 0x0048L
```

Request (Msg\_IDT\_SCREENORIENTATION):

-   Pass lPayload = -1 to query current screen orientation
-   0 = Portrait
-   1 = Landscape
-   2 = Use Device’s Settings

Response (Msg\_IDT\_SCREENORIENTATION):

-   lPayload will contain value of current setting

* * *

### Memory

### Msg\_IDT\_RELEASE\_CACHEMEMOR

If the hardware requires more memory, you can call this to free up all cache memory of CoPilot.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```c++
#define Msg_IDT_RELEASE_CACHEMEMORY = 0x0045L
```

Response (Msg\_IDT\_RELEASE\_CACHEMEMORY):

-   lPayload = Ignore, Once received CoPilot will free up cache memory.

* * *

## Backlight

### Msg\_IDT\_BACKLIGHT

Sets the backlight status.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```c++
#define Msg_IDT_BACKLIGHT = 0x0047L
```

Request (Msg\_IDT\_BACKLIGHT):

-   Pass lPayload = -1 to return current settings
-   Pass lPayload = 0 to make backlight “On With GPS”
-   Pass lPayload = 1 to set backlight as “Always On”
-   Pass lPayload = 2 to set backlight as “On Near Turn”
-   Pass lPayload = 3 to set backlight as “Use Device’s Settings”

Response (Msg\_IDT\_BACKLIGHT):

-   lPayload will contain current status of the backlight.

* * *

## Truck Warning

### Msg\_IDT\_TRUCKWARNING

Controls the setting for truck warning and alerts.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```c++
#define Msg_IDT_TRUCKWARNING = 0x005DL
```

Request (Msg\_IDT\_TRUCKWARNING):

-   lPayload = -1 \[Query Current Setting\]
-   lPayload = 0 \[Disable Current Setting\]
-   lPayload = 1 \[Enable Current Setting\]

Response (Msg\_IDT\_TRUCKWARNING):

-   lPayload = Contains Current Setting.

* * *

### Msg\_IDT\_TRUCKWARNING\_LOOKAHEAD

Controls the setting for the lookahead distance for truck warning.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```c++
#define Msg_IDT_TRUCKWARNING_LOOKAHEAD= 0x005FL
```

Request (Msg\_IDT\_TRUCKWARNING\_LOOKAHEAD):

-   lPayload = 0 Off
-   lPayload = 1 Distance set to 250
-   lPayload = 2 Distance set to 500
-   lPayload = 3 Distance set to 750
-   lPayload = 4 Distance set to 1000
-   lPayload = 5 Distance set to 1250

These distances are set in the unit set within CoPilot. For example if CoPilot units of measurements are set to Meters, these distances will be meters. The default is set to IPayload = 4.

Response (Msg\_IDT\_TRUCKWARNING\_LOOKAHEAD):

-   lPayload = Contains Current Setting.

* * *

## Miscellaneous

### Msg\_IDT\_UTURNCOST

Provides the ability to amend the cost associated with u-turns.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10 |

```c++
#define Msg_IDT_UTURNCOST = 0x0060L
```

Request (Msg\_IDT\_UTURNCOST):

-   Pass lPayload = any positive value
-   Pass lPayload = -1 to request current cost for U-Turn for all modes
-   Pass lPayload = any negative value other than -1, to force CoPilot to use default values.

Response (Msg\_IDT\_UTURNCOST):

-   Payload will contain current cost for U-Turn for all modes

**Notes**

-   Please note the cost of 1000 is approximately equal to 1 mile, 500 = half a mile, etc. The cost of 1 mile means that if CoPilot cannot find a suitable alternative route which is less than 1 mile around the block it will instruct the driver to turn around.

-   Setting the value to -2, will force CoPilot to use the default values.

-   Setting the value to any positive value will change the u-turn cost associated with all vehicles.

-   If this value is modified, please modify u-turn cost value to a suitable value when changing vehicle type.

### Msg\_IDT\_POIDISPLAY\_OPTION

Provides the ability to display or remove PO’s from the screen.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```c++
#define Msg_IDT_POIDISPLAY_OPTION = 0x0061L
```

Request (Msg\_IDT\_POIDISPLAY\_OPTION):

-   lPayload = -1 \[Query Current Setting\]
-   lPayload = 0 \[Never show POI on map\]
-   lPayload = 1 \[Show POI on Map when stopped\]
-   lPayload = 2 \[Always show POI on Map\]

Response (Msg\_IDT\_POIDISPLAY\_OPTION):

-   lPayload = Contains Current Setting.

* * *

### Msg\_IDT\_TRUCKALERTS\_TO\_SDKONLY

Use this to enable / disable truck alerts from the CoPilot application and to provide them only to the client application.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```c++
#define Msg_IDT_TRUCKALERTS_TO_SDKONLY = 0x00063L
```

Request (Msg\_IDT\_TRUCKALERTS\_TO\_SDKONLY):

-   Pass lPayload = -1 to get current status

-   Pass lPayload = 1/0

    -   1 (Truck alerts are passing to SDK client only if it subscribes for truck alert. It will not display alerts to CoPilot)

    -   0 (Truck alerts are passing to SDK client only if it subscribes for truck alerts. It will also display alerts in CoPilot)

Response (Msg\_IDT\_TRUCKALERTS\_TO\_SDKONLY):

-   lPayload will contain current status of the flag

**Note**

This flag only usable of Msg\_IDT\_TRUCKWARNING is 1. If Msg\_IDT\_TRUCKWARNING is false then then this flag will be unavailable to use.

* * *

### Msg\_IDT\_ERASETRIP\_ONEXIT

This will ensure that all trip/destination information is deleted each time CoPilot is exited.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```c++
#define Msg_IDT_ERASETRIP_ONEXIT = 0x00064L
```

Request (Msg\_IDT\_ERASETRIP\_ONEXIT):

-   Pass lPayload = -1 to get current status

-   Pass lPayload = 1/0

    -   1 (CoPilot erase the trip before exit )
    -   0 (CoPilot does not erase the trip so same trip will be available after CoPilot starts)

Response (Msg\_IDT\_ERASETRIP\_ONEXIT):

-   lPayload will contain current status of the flag

* * *

### Msg\_IDT\_SETMAPDRAG

CoPilot automatically moves the position to the current GPS location. To disable this and allow the user to drag the map and view other locations, this is usually required when using Msg\_SetMapPan and Msg\_ZoomToStop.

Allows the toggling between enabling and disabling the ability to drag the map during active guidance. CoPilot default will not allow the user to move around the map while an active moving guidance is running.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```c++
#define Msg_IDT_SETMAPDRAG= 0x0072L
```

Request (Msg\_IDT\_SETMAPDRAG):

-   Pass lPayload = 0 to disable the map dragging
-   Pass lPayload = -1 to request current information
-   Pass lPayload = 1 to allow map dragging.

Response (Msg\_IDT\_SETMAPDRAG):

-   Payload will contain current setting (either 0 or 1)

* * *

### Msg\_IDT\_LOADPROFILE\_RESULT

This message provides acknowledgement for Msg\_IDT\_LOADPROFILE message. Client can load the profile using Msg\_SendGenericTextData with identifier (Msg\_IDT\_LOADPROFILE) and this message will provide acknowledgement.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```c++
#define Msg_IDT_LOADPROFILE_RESULT = 0x0075L
```

Response (Msg\_IDT\_LOADPROFILE\_RESULT):

-   Payload will contain 0 or 1.

-   0 indicates that CoPilot failed to load the profile as CoPilot could not find it.

-   1 indicates that CoPilot loaded profile successfully.

* * *

### Msg\_IDT\_FAVORITES\_SET\_RESULT

This message provides acknowledgement for Msg\_SetFavoritesStopInfo API. Following is the success and failure code.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```c++
#define Msg_IDT_FAVORITES_SET_RESULT = 0x0080L
```

Response (*Msg\_IDT\_FAVORITES\_SET\_RESULT*):

-   It will contain one of the following return code.

```c++
#define Msg_FAVORITES_SET_SUCCESS 0 // Success
#define Msg_FAVORITES_SET_FAILED -1 // Standard failed
#define Msg_FAVORITES_SET_GEOCODE_ERROR 1 // Stop failed due to geocode
```

* * *

### Msg\_IDT\_HIDE

This message provides notification when CoPilot is hidden. This is a notification only message and will be sent by CoPilot when the user presses the hide button.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2 | Windows 10, Android 7 |

```txt
#define Msg_IDT_HIDE = 0x000DL
```

Response (Msg\_IDT\_HIDE):

-   Ignore payload

**Comment:**

Instead of relying on this notification, the following can use the platform API to check whether CoPilot is hidden or not. It is only available for Windows 10 platform.

```c
bool IsCoPilotInForeground()
{
  return (HWND)ALK_GetCoPilotWindow() == GetForegroundWindow();
}
```

* * *

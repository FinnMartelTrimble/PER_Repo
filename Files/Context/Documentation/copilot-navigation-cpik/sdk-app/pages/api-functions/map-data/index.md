---
title: "Map Data"
source_url: "https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/map-data/"
section: "sdk-app"
fetched_at: "2026-11-03T23:34:54.882Z"
---

# Map Data

## Map Data Download - Overview

This section outlines a use case of CPIK Map Downloads, which illustrates how the APIs can be used to download data over the air via Wi-Fi or a wireless internet connection.

![OTA Map Download](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/ota-map-download.png)

Note: To limit map downloads to only take place when connected to Wi-Fi the following config should be set within the [user.cfg](https://developer.trimblemaps.com/copilot-navigation/feature-guide/operating-features/configuration-options/#usercfg). This can be manually copied into the user.cfg file or passed via the configuration APIs. ***Note: This setting does not apply to Windows laptop versions of CoPilot, which cannot detect if a device is connected to the internet via Wi-Fi or a cellular network.***

```
`[Download]` <br>
`"WiFiOnly"=1`
```

Tip: If you wish to blocklist or allowlist certain Wi-Fi hotspots these should be set under [the configuration setting](https://developer.trimblemaps.com/copilot-navigation/feature-guide/operating-features/configuration-options/#settings):
`[User Settings]`
“WifiFilterType”=#
“WifiHotSpotToken”=XX
“WifiAllowListToken”=XX
Further details on setting configuration values can be found under the Msg\_ConfigSetIntVal API details.

**Download a Map using CoPilot SDK APIs**

Before you start the download of map data, be sure the **device has enough storage for the download**. When unpacking the installation files, CoPilot requires at least 1.5 times as much free disk space as the size of a map download. (For example, a 2.7 GB download of CoPilot map data for all of North America would require 4.05 GB of free space). After the installation of CoPilot, the unused space is released again.

We recommended that you initially download map data via [Msg\_MapActionRequestSpecific](#msg_mapactionrequestspecific) as this allows a specific data version to be requested, ensuring consistent map data is downloaded throughout all CoPilot deployments. It is also possible to use [Msg\_MapActionRequestGeneric](#msg_mapactionrequestgeneric) to download the latest map data. The current download status can be found by passing RequestDownloadStatus via either of the above listed map download APIs.

Subsequent map updates should be completed using [Msg\_DownloadMap](#msg_downloadmap). [Msg\_DownloadMap](#msg_downloadmap) overwrites the existing map data with new data, while [Msg\_MapActionRequestSpecific](#msg_mapactionrequestspecific) and [Msg\_MapActionRequestGeneric](#msg_mapactionrequestgeneric) download new data into a separate folder.

Before a download is requested, we also recommend that you perform one of the following checks using the [Msg\_MapActionRequestSpecific](#msg_mapactionrequestspecific) or [Msg\_MapActionRequestGeneric](#msg_mapactionrequestgeneric).

*If this is the first installation of map data*

-   In this scenario it is recommended that RequestLicensedMaps is called to check the map data sets that are licensed on CoPilot. From this list the desired region should be requested for download.

*If this is an update to existing map data*

-   RequestInstalledMaps to receive the list of installed map data
-   Then follow up with RequestUpdate to check if map data is available for update.
-   If an update is available, RequestDownload should then be called to download the desired region and version.

Note: When updating map data for a single region, once locked to this region you can only update that data which is already present on the device and cannot be used in conjunction with other map regions.

*If there is a download currently being processed*

-   Pause a download by using RequestPause. This will stop the download with the given MapSetID, but will not terminate it.
-   Resume a download by using RequestResume. This will resume a paused download. For overwrite requests, resuming any of the downloads in the set, will resume the entire set.
-   Cancel a download by using RequestCancel. This will stop the download and remove it from the download queue. For overwrite requests, cancelling any of the downloads in the set, will cancel the entire set.
-   Get the status of a download by using RequestDownloadStatus. This will return the current status of a specified dataset.
    -   DLStatusUnknown - Error Case
    -   DLDownloading - Currently Downloading
    -   DLSucceeded - Download finished successfully
    -   DLFailed - Download Failed
    -   DLPaused - Download is currently paused
    -   DLNotInitiated - Download has not been started

* * *

## Msg\_MapActionRequestSpecific

| *Overview* |  |
| --- | --- |
| Description | This API can be used to download a specific version (denoted by a quarter and year) of map data. The device will need an internet connection for the downloading process. Please note this API should not be used to download the latest map data. To download the latest map data, please use Msg\_MapActionRequestGeneric. Also, data downloaded using this API is downloaded into the root folder of CoPilot. It will not overwrite existing data. If you want map updates to overwrite existing data, please use [Msg\_DownloadMap](#msg_downloadmap). |
| Supported Since Version | 10.4.0 |
| Platforms Supported | Android, Windows 10 |

**Syntax** (Prototyped in alkmsg.h)

```java
Int Msg_MapActionRequestSpecific (EMapRequestType eType, EMapRegion iMapID,
                                  int iYear, int iQuarter);
enum EMapRequestType {
      RequestUnknown,       //Should not be used
      RequestPause,         //Used to request a map be paused
      RequestDownload,      //Request a map to start downloading
      RequestCancel,        //Request a map download to cancel
      RequestDelete,        //Request a map to be deleted
      RequestUpdate,        //Request to query for a map update
      RequestInstalledMaps, //Request to received installed maps
      RequestLicensedMaps,  //Request to received licensed maps
      RequestDownloadStatus //Request to receive a map download status
};
```

This API can be used to do send the following requests.

1.  Checking the availability of a specific map

-   Msg\_ MapActionRequestSpecific(RequestUpdate, ENORTH\_AMERICA\_South, 2014, 4);

2.  Start/Pause/Resume/Cancel – download process

-   Msg\_ MapActionRequestSpecific(RequestDownload, ENORTH\_AMERICA\_South, 2014, 4);

-   Msg\_ MapActionRequestSpecific(RequestPause, ENORTH\_AMERICA\_South, 2014, 4);

**Parameters**

| Parameter | Description |
| --- | --- |
| `EMapRequestType` | Should be one of the values of enum EMapRequestType |
| `EMapRegion` | Should be one of the values of enum EMapRegion. |
| `iYear` | Should be a valid four digit year, e.g. 2014. |
| `iQuarter` | Should be a valid quarter e.g. 4 |

**Return Value**

-   Will be -1 or some other positive value. Return value of -1 signifies that the API failed and message was not sent to CoPilot. Positive value signifies that the APIs executed successfully and request was sent.

-   This does not verify that the client app is connected to CoPilot. Please use Msg\_IsConnected to verify that you are connected.

Note: This API is to be used with Msg\_MapAddActionRequestCallback to receive the notifications.

EMapRequestType Values

> -   RequestPause Pause a map download.
> -   RequestDownload Start downloading a map.
> -   RequestCancel Cancel a currently downloading map.
> -   RequestDelete Delete a non-downloading map.
> -   RequestUpdate Query if a map is available.
> -   RequestInstalledMaps Query for a list of installed maps.
> -   RequestLicensedMaps Query for a list of licensed maps.
> -   RequestDownloadStatus Query a map download status.

* * *

## Msg\_MapActionRequestGeneric

| *Overview* |  |
| --- | --- |
| Description | This API can be used to download the most current map data available for the specified region. The device will need an internet connection for the downloading process. Also, data downloaded using this API is downloaded into the root folder of CoPilot. It will not overwrite existing data. If you want map updates to overwrite existing data, please use [Msg\_DownloadMap](#msg_downloadmap). |
| Supported Since Version | 10.4.0 |
| Platforms Supported | Android, Windows 10 |

This API can be used to do send the following requests.

1.  Checking the availability of a specific map. Since the year and quarter are not required, the latest available will be requested

-   Msg\_ MapActionRequestGeneric (RequestUpdate, ENORTH\_AMERICA\_South);

2.  Start/Pause/Resume/Cancel download process. This will download the latest version map, if available.

    -   Msg\_ MapActionRequestGeneric (RequestDownload, ENORTH\_AMERICA\_South);
    -   Msg\_ MapActionRequestGeneric (RequestPause, ENORTH\_AMERICA\_South);
    -   Msg\_ MapActionRequestGeneric (RequestDownload, ENORTH\_AMERICA\_South);
    -   Msg\_ MapActionRequestGeneric (RequestCancel, ENORTH\_AMERICA\_South);

**Syntax** (Prototyped in alkmsg.h)

```java
int Msg_MapActionRequestGeneric (EMapRequestType eType, EMapRegion iMapID);
enum EMapRequestType {
 RequestUnknown,       //Should not be used
 RequestPause,         //Used to request a map be paused
 RequestDownload,      //Request a map to start downloading
 RequestCancel,        //Request a map download to cancel
 RequestUpdate,        //Request to query for a map update
 RequestInstalledMaps, //Request to received installed maps
 RequestLicensedMaps,  //Request to received licensed maps
 RequestDownloadStatus //Request to receive a map download status
 RequestResume         //Request to resume a paused map download
};
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `EMapRequestType` | Should be one of the values of enum EMapRequestType |
| `EMapRegion` | Should be one of the values of enum EMapRegion |

**Return Value**

-   Will be -1 or some other positive value. Return value of -1 signifies that the API failed and message was not sent to CoPilot. Positive value signifies that the APIs executed successfully and request was sent.

-   This does not verify that the client app is connected to CoPilot. Please use Msg\_IsConnected to verify that you are connected.

Note: - *This API is to be used with [Msg\_MapAddActionRequestCallback](#msg_mapaddactionrequestcallback) to receive the notifications.* - *Enum RequestDelete should not be used with this API, use MapActionRequestSpecific instead. It requires a specific quarter and year to be deleted.* - *Since the quarter and year are not required, the latest version will be requested for types RequestDownload and RequestUpdate.* - *If request type RequestInstalledMaps or RequestLicensedMaps is used, the remaining parameter, EMapRegion, is ignored, as it is unnecessary for this request type.*

EMapRequestType Values

> RequestPause Used to pause a map download. RequestDownload Used to have a map start downloading. RequestCancel Used to cancel a currently downloading map. RequestUpdate Used to query if a map is available. RequestInstalledMaps Used to query for a list of installed maps. RequestLicensedMaps Used to query for a list of licensed maps. RequestDownloadStatus Used to query a map download status. RequestResume Used to resume a paused map download

* * *

## Msg\_MapActionRequestDataList

| *Overview* |  |
| --- | --- |
| Description | This is designed to retrieve the currently installed or licensed list of maps for CoPilot. The only parameters for the request types that should be used for this API are: **RequestInstalledMaps** and **RequestLicensedMaps.** |
| Supported Since Version | 10.4.0 |
| Platforms Supported | Android, Windows 10 |

Requests not related to RequestInstalledMaps and RequestLicensedMaps sent through this API will fail, as they require at least an eRegion to perform the request.

This API can be used to do send the following requests:

1.  Get the currently installed maps.

-   Msg\_MapActionRequestDataList (RequestInstalledMaps);

2.  Get the currently licensed maps.

-   Msg\_MapActionRequestDataList (RequestLicensedMaps);

**Syntax** (Prototyped in alkmsg.h)

```java
Int Msg_MapActionRequestDataList (EMapRequestType eType);
enum EMapRequestType {
RequestUnknown,       //Should not be used
RequestInstalledMaps, //Request to received installed maps
RequestLicensedMaps,  //Request to received licensed maps
};
```

**Parameters**

-   EMapRequestType - Should be one of **RequestLicensedMaps** or **RequestInstalledMaps**.

**Return Value**

-   Will be -1 or some other positive value. Return value of -1 signifies that the API failed and message was not sent to CoPilot. Positive value signifies that the APIs executed successfully and request was sent.

-   This does not verify that the client app is connected to CoPilot. Please use Msg\_IsConnected to verify that you are connected.

**Note**

-   *This API is to be used with Msg\_MapAddActionRequestCallback to receive the notifications.*

-   *Any other request type other than RequestLicensedMaps or RequestInstalledMap will fail.*

    EMapRequestType Values

> -   RequestInstalledMaps Used to query for a list of installed maps.
> -   RequestLicensedMaps Used to query for a list of licensed maps

* * *

## Msg\_MapAddActionRequestCallback

| *Overview* |  |
| --- | --- |
| Description | This API is used to receive the notification sent by CoPilot while processing the requests sent using the [Msg\_MapActionRequestSpecific](#msg_mapactionrequestspecific), [Msg\_MapActionRequestGeneric](#msg_mapactionrequestgeneric), or [Msg\_MapActionRequestDataList](#msg_mapactionrequestdatalist) APIs. |
|  | The parameter defines the function that will be called when the notification is received from CoPilot. Client Application will need to write its implementation of the callback function of the type [MapActionRequestCB](#mapactionrequestcb). |
| Supported Since Version | 10.4.0 |
| Platforms Supported | Android, Windows 10 |

**Syntax** (Prototyped in alkmsg.h)

```java
long Msg_MapAddActionRequestCallback (void *fnProcessMsg, callingConvention
convention = convention_default);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `fnProcessMsg` | Type call back function. `typedef int (_CONVENTION * MapActionRequestCB)` `(EMapRequestType eType, EDataRequestResult e` `Status,const char* pMap, int numBytes);` |
| `Convention` | Calling convention – Managed Apps should use convention\_stdcall |

**Return Value**

-   \-1 - Signifies that there was an error
-   ≤0 - Signifies that value is set successfully

**Enum**

```java
enum callingConvention {
convention_default,
convention_cdecl,
convention_stdcall
};
```

* * *

##### MapActionRequestCB

| *Overview* |  |
| --- | --- |
| Description | This API is used to receive the notification sent by CoPilot while processing the requests sent using the [Msg\_MapActionRequestSpecific](#msg_mapactionrequestspecific), [Msg\_MapActionRequestGeneric](#msg_mapactionrequestgeneric), or [Msg\_MapActionRequestDataList](#msg_mapactionrequestdatalist) APIs. This will return an array or single struct of type MapInfo, depending upon the request type. See Notes. |
| Supported Since Version | 10.4.0 |
| Platforms Supported | Android, Windows 10 |

Note: In order to get more details about implementation of MapInfo, please refer to the SDK Sample Application. Implementation of .NET can be found in C# sample application.

**Syntax** (Prototyped in alkmsg.h)

```java
typedef int (_CONVENTION * MapActionRequestCB) (EMapRequestType eType,
EDataRequestResult eStatus,const char* pMap, int numBytes);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `eType` | This is just the echoed back request sent in from either of the Msg\_MapActionRequestSpecific, Msg\_MapActionRequestGeneric, Msg\_MapActionRequestDataList APIs. |
| `eStatus` | Will be an error status for the request. One of the values in EDataRequestResult. |
| `pMap` | For RequestInstalledMaps and RequestLicensedMaps, this should be an array of MapInfo structs. For every other request type, this should be a maximum of one MapInfo struct. |
| `numBytes` | The size of the MapInfo object or array from above. |

```java
enum EMapRequestType {
  RequestUnknown,       //Should not be used
  RequestPause,         //Used to request a map be paused
  RequestDownload,      //Request a map to start downloading
  RequestCancel,        //Request a map download to cancel
  RequestUpdate,        //Request to query for a map update
  RequestInstalledMaps, //Request to received installed maps
  RequestLicensedMaps,  //Request to received licensed maps
  RequestDownloadStatus, //Request to receive a map download status
  RequestResume,         //Request to resume a paused map download
};

enum EDataRequestResult {
  DRM_REQUEST_UNKNOWN,
  DRM_REQUEST_SUCCESS,
  DRM_REQUEST_FAILURE_PREPROCESSING,
  DRM_REQUEST_FAILURE_VALIDATION,
  DRM_REQUEST_FAILURE_VERSION,
  DRM_REQUEST_FAILURE_INSTALLED,
  DRM_REQUEST_FAILURE_DOWNLOADING,
  DRM_REQUEST_FAILURE_DOWNLOADED,
  DRM_REQUEST_FAILURE_PAUSED,
  DRM_REQUEST_FAILURE_CANCELLED,
  DRM_REQUEST_FAILURE_UNLICENSED,
  DRM_REQUEST_FAILURE_ENQUEUE,
  DRM_REQUEST_FAILURE_INSUFFICIENT_DISK_SPACE,
  DRM_REQUEST_FAILURE};
}
```

**Note**

-   Client Application will need to define its own callback function of the type “MapActionRequestCB”

-   MAP\_SUCCESS should be used as a general success case.

-   If the request of either, **RequestInstalledMaps** or **RequestLicensedMaps** is sent, parameter **const char\* pMap** will be an array of MapInfo structs. All other request types will return a single MapInfo struct.

* * *

## Msg\_MapAddDownloadStatusCallback

| *Overview* |  |
| --- | --- |
| Description | This API is used to receive the current download status generated by CoPilot while processing the download requests sent using the [Msg\_MapActionRequestSpecific](#msg_mapactionrequestspecific), [Msg\_MapActionRequestGeneric](#msg_mapactionrequestgeneric), or [Msg\_MapActionRequestDataList](#msg_mapactionrequestdatalist) APIs. |
|  | The parameter defines the function that will be called when the notification is received from CoPilot. Client Application will need to write its implementation of the callback function of the type [MapDownloadStatusCB](#mapdownloadstatuscb). |
| Supported Since Version | 10.4.0 |
| Platforms Supported | Android, Windows 10 |

**Syntax** (Prototyped in alkmsg.h)

```java
long Msg_MapAddDownloadStatusCallback (void *fnProcessMsg, callingConvention
convention = convention_default);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `fnProcessMsg` | Type call back function. typedef long (\_CONVENTION \* MapDownloadStatusCB) (EDownloadStatus eStatus, const char\* pMap, int numBytes); |
| `Convention` | Calling convention – Managed Apps should use convention\_stdcall |

**Return Value**

> -   \-1 - Signifies that there was an error
> -   ≤0 - Signifies that value is set successfully

**Enum**

```java
enum callingConvention {
convention_default,
convention_cdecl,
convention_stdcall
};
```

* * *

##### MapDownloadStatusCB

| *Overview* |  |
| --- | --- |
| Description | This API is used to receive the notification sent by CoPilot while processing specific version map downloads. This will return a struct of type MapInfo and a status for that map. |
| Supported Since Version | 10.4.0 |
| Platforms Supported | Android, Windows 10 |

Notes: In order to get more details about implementation of MapInfo, please refer to the SDK Sample Application. Implementation of .NET can be found in C# sample application

**Syntax** (Prototyped in alkmsg.h)

```csharp
typedef long (_CONVENTION * 0.122805StatusCB) (EDownloadStatus eStatus, const
char* pMap, int numBytes);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `eStatus` | This will be the download status for the map requested. One of the values in EDownloadStatus. |
| `pMap` | This should be a single MapInfo struct of the map that was requested. |
| `numBytes` | The size of the MapInfo object above. |

```java
enum EDownloadStatus {
DLStatusUnknown //Error case
DLDownloading   //Currently downloading
DLSucceeded     //Download finished successfully
DLCanceled      //Download was canceled
DLFailed        //Download failed
DLPaused        //Download is currently paused
DLNotInitiated  //Download has no been started
DLWaitingOnStorageSpace  //Download idled due to storage
DLInstallationStarted	 //Download finished, map installation started. First available in CoPilot 10.28.2.484.
DLInstallationFinished  //Map installation finished. First available in CoPilot 10.28.2.484.
};
```

Note: \* Client Application will need to define its own callback function of the type [MapDownloadStatusCB](#mapdownloadstatuscb)

* * *

## Msg\_DownloadMap

| *Overview* |  |
| --- | --- |
| Description | This API downloads map data for CoPilot. The device will need an internet connection for the downloading process. Starting with CoPilot 10.9.0.1385, map updates downloaded via this API will overwrite existing map data for the specified region. |
| Supported Since Version | 10.4.0 |
| Platforms Supported | Android, Windows 10 |

**Syntax** (Prototyped in alkmsg.h)

```java
Int Msg_DownloadMap (EMapRegion[] mapRegionList, int mapRegionListLen, EMapDataComponent[] disabledComponentList, int disabledComponentListLen, int iYear, int iQuarter, byte[] mapDataVersionString, bool bOverwriteExistingMaps);
```

enum EMapDataComponent

```c
{
  COMPONENT_POI,
  COMPONENT_TRAFFIC,
  COMPONENT_SPEEDLIMIT
};
```

**Parameters**

-   mapRegionList - List of map regions to include in the download.

-   mapRegionListLen – The length of the map region list.

-   disabledComponentList – A list of components NOT to download with the map data.

-   disabledComponentListLen – The length of the disabled component list.

-   iYear – A specific year to download. If this is included, the quarter must also be included. To get the most recent maps, rather than specifying a specific version, pass -1.

-   iQuarter – A specific quarter tpo download. If this is included, the year must also be included. To get the most recent maps, rather than specifying a specific version, pass -1.

-   mapDataVersionString – A specific grid version to download. If this parameter is used, both year and quarter must also be used. To get the most recent maps, pass empty string for this parameter.

-   bOverwriteExistingMaps – If this is true, the currently installed maps will be overwritten by the downloaded maps when the download completes. If false, the newly downloaded maps will be installed alongside any existing maps.

**Return Value**

-   Will be -1 or some other positive value. Return value of -1 signifies that the API failed and message was not sent to CoPilot. Positive value signifies that the APIs executed successfully and request was sent.

-   This does not verify that the client app is connected to CoPilot. Please use Msg\_IsConnected to verify that you are connected.

**Note**

*This API is to be used with Msg\_MapAddActionRequestCallback to receive the notifications.*

* * *

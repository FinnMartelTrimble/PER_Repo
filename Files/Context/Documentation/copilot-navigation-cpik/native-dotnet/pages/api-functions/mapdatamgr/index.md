---
title: "MapDataMgr (CPIK Libraries)"
source_url: "https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/mapdatamgr/"
section: "native-dotnet"
fetched_at: "2026-11-03T23:33:05.832Z"
---

# MapDataMgr (CPIK Libraries)

This class details APIs available to Trimble Maps partners and customers to manage the Map Data on a device. The map data that will be available to you is linked to the license that is active on the device.

## MapDataMgr

**Overview**

A class that helps determine what, if any, map data is installed or licensed. It also processes map download requests. The list of Map regions can be found by using the Enum MapRegion.

Android Support

\>=9.6.8.645

iOS Support

\>=10.9

Type
`Class`

Package
`com.alk.cpik.mapdata`

**Methods**

| Method Name | Return Type | Description |
| --- | --- | --- |
| getInstalledMaps() | `List<MapInfo>` | Returns a list of the map data sets that are currently installed on the device. |
| getLicensedMapList () | `List< MapRegion >` | Returns a list of Map Regions that are currently licensed on a device. |
| checkMapUpdate(MapRegion set, int year, int quarter) | `MapInfo` | A check performed to see if there is a download available for a specific map data set, year, and quarter. |
| checkMapUpdate(MapRegion set) | `MapInfo` | Checks if there is a download available for a specific map region. |
| downloadMap(List mapRegionList, List disabledComponents, int year, int quarter, String mapDataVersionString, boolean bOverwriteExistingMaps) | `MapDownloadResponse` | This API will allow users to download a map set based on a specified list of map regions, years and quarters, and disabled components |
| downloadMap(List mapRegionList, List disabledComponents, boolean bOverwriteExistingMaps) | `MapDownloadResponse` | This API will allow users to download a map set based on a specified list of map regions and a list of disabled components. |
| pauseMapDownload (MapRegion set) | `MapDownloadResponse` | Pauses the map download of a specific MapRegion once its download has begun. |
| resumeMapDownload(MapRegion set) | `MapDownloadResponse` | Resumes a paused map download of a specific MapRegion. |
| cancelMapDownload (MapRegion set) | `MapDownloadResponse` | This API cancels the active download of the specific MapRegion. |
| deleteMap (MapRegion set) | `MapDownloadResponse` | This API deletes a specific installed MapRegion from the device. |

* * *

## Map Download Overview

This section outlines a use case of CPIK Map Downloads, which illustrates how the APIs can be used to download data over the air via Wi-Fi or a wireless internet connection.

The process flow below indicates the logic present within CoPilot for map downloads.

![OTA Map Download](https://developer.trimblemaps.com/copilot-navigation/img/cpik-libraries/ota-map-download.png)

When a map download is requested, notifications become available. To receive the callback notifications, **registerForMapDataUpdates** must be used to register for the callbacks. This returns relevant information regarding the download request’s status. The statuses that may be returned are:

-   Downloading
-   Cancelled
-   Paused

To limit map downloads to only take place when connected to Wi-Fi the following configuration setting should be set within the [user.cfg](https://developer.trimblemaps.com/copilot-navigation/feature-guide/operating-features/configuration-options/#usercfg). This can be manually copied into the [user.cfg](https://developer.trimblemaps.com/copilot-navigation/feature-guide/operating-features/configuration-options/#usercfg) file or the configuration setting APIs can be used with the value *MAP\_DOWNLOADS\_WIFI\_ONLY*. ***Note: This setting does not apply to Windows laptop versions of CoPilot, which cannot detect if a device is connected to the internet via Wi-Fi or a cellular network.***

```txt
[Download]
"WiFiOnly"=1
```

Please note the default value for this setting will allow for download of map data over Wi-Fi or mobile data connection.

CoPilot can blocklist or allowlist certain Wi-Fi hotspots. These should be set under the configuration setting `WIFI_HOTSPOT_TOKEN` for blocklisted hotspots and `WIFI_ALLOWLIST_TOKEN` for allowlisted hotspots. The type of Wi-Fi SSID filtering must be specified in the configuration setting `WIFI_FILTER_TYPE` with the values `WIFI_FILTER_NOT_CONFIGURED`, `WIFI_FILTER_HOTSPOT_TOKEN` (Default value), or `WIFI_FILTER_ALLOWLIST_TOKEN`. Only one of these filters can be enabled at a time.

### Use Case

Before you start the download of map data, be sure the **device has enough storage for the download**. When unpacking the installation files, CoPilot requires at least 1.5 times as much free disk space as the size of a map download. (For example, a 2.7 GB download of CoPilot map data for all of North America would require 4.05 GB of free space). After the installation of CoPilot, the unused space is released again.

The following steps should also be performed to check if the map data should be overwritten or downloaded alongside the current map data. To carry out these functions [MapDataMgr.downloadMap](#mapdatamgrdownloadmap-specific-map-data) should be used.

**Step 1:** Determine if a map data download should overwrite existing data or add to it. In the case where existing maps should be overwritten, *bOverwriteExistingMaps* should be set to **true**; if the downloaded maps should add to the existing map data this flag should be set to **false**.

This setting depends on what map data you have on a device and what you plan to download. For example:

-   If you have New Jersey maps on a device and want to add Pennsylvania maps, set *bOverwriteExistingMaps* to `false`. (Maps of both states must be the same data version.)
-   If you have New Jersey maps on a device and want to replace them with Pennsylvania maps, set *bOverwriteExistingMaps* to `true.`
-   If you have New Jersey maps and want to replace them with a newer version of New Jersey maps, set *bOverwriteExistingMaps* to `true.`

**Note:** `MapDataMgr.DownloadMap` will not download existing map data on a device if it is provided as part of the Arraylist for download, the overwrite flag is set to **true**, and it is the same year and quarter as the existing data. For example, if New Jersey 2022 Q2 is on a device and New Jersey 2022 Q2 + Pennsylvania 2022 Q2 + New York 2022 Q2 are the map regions requested for download, CoPilot will recognize NJ 2022 Q2 is installed and proceed to download and then install only PA and NY 2022 Q2.

**Step 2:** Determine components to be disabled for the transaction. Components that currently support disabling are POIs, Speed Limit data, and Traffic data.

**Step 3:** Perform Download. Depending on the setting of *bOverwriteExistingMaps* there can be a series of outcomes.

1.  **bOverwriteExistingMaps** set to true:

    1.  If there is a map currently downloading with bOverwriteExistingMaps set to true, the current map download is canceled and replaced with the new request, also with bOverwriteExistingMaps set to true.

    2.  If there is a map currently downloading with bOverwriteExistingMaps set to false, the new request with bOverwriteExistingMaps set to true fails. All requests must be processed before continuing.

2.  **bOverwriteExistingMaps** set to false:

    1.  If there is a map currently downloading with bOverwriteExistingMaps set to true, the new request with bOverwriteExistingMaps set to false fails. All requests must be processed before continuing.

    2.  If there is a map currently downloading with bOverwriteExistingMaps set to false, the new request with bOverwriteExistingMaps set to false is placed into a queue and will download after the current download finishes.

**Step 4:** Once the set finishes download and the device is in an idle state, CoPilot will perform the data switch. CoPilot is in an idle state when there is no active route and it is on the navigation window or on the download page.

Note that once an overwrite request has been committed it has to be finished before any other download action can be taken. This includes downloading without overwriting, pausing, resuming or deleting any maps.

**Network Detection**

The network a device is connected to may be switched during the map data download. Depending on the connection speed and the size of the file, the download may take some time. If the network does change during the download the behavior is detailed below.

| Network Switch (From – To) | Behavior |
| --- | --- |
| Wi-Fi to Cellular Data | If WiFiOnly = 1, pause download, else continue |
| MiFi to Cellular Data | If WiFiOnly = 1, pause download, else continue |
| Cellular Data to Wi-Fi | Continue downloading |
| Cellular Data to MiFi | If WiFiOnly = 1, pause download, else continue |
| Wi-Fi to MiFi | If WiFiOnly = 1, pause download, else continue |
| MiFi to Wi-Fi | Continue downloading |
| WiFi to Wi-Fi | Continue downloading |
| MiFi to MiFi | If WiFiOnly = 1, pause download, else continue |

**Map Download controls**

If there is a download currently processing, the following actions can be performed:

-   Pause a download using **pauseMapDownload**. This will stop the download with the given MapSetID but will not terminate it.

-   Resume a download by using **resumeMapDownload**. This will resume a paused download.

-   Cancel a download by using **cancelMapDownload**. This will stop the download and remove it from the download queue.

Note: Previous to version 9.6.8.1451 these actions are disabled for instances where the download overwrite flag is set to true.

| Return Code | Description |
| --- | --- |
| **SUCCESS** | Request successfully enqueued. |
| **FAILURE\_INVALID\_CONNECTION** | Device is using cellular data, but the “WiFiOnly” option is enabled. |
| **FAILURE\_INVALID\_ARGUMENT** | Arguments are invalid. Either the map set IDs are not valid, URL doesn’t exist or the input list is empty. |
| **FAILURE\_MANAGER\_BUSY** | Limitations of certain operations allow for only one request to be processed at a time. |
| **FAILURE\_PREPROCESSING** | Dialed to retrieve URL, inputs were invalid, the connection was invalid, or the manager is handling an operation. Check log for details. |
| **FAILURE\_VALIDATION** | Failed to validate request. This flag gets expanded on the codes below. |
| **FAILURE\_VERSION** | There was a version mismatch with what is being downloaded and the new request, or if performing a map addition, what is already installed. |
| **FAILURE\_INSTALLED** | The requested set is already installed. Please note this is only returned if all members of a set are installed. |
| **FAILURE\_DOWNLOADING** | The requested set is already downloading. |
| **FAILURE\_DOWNLOADED** | The requested set is already downloaded, pending installation. |
| **FAILURE\_PAUSED** | The requested set is paused. |
| **FAILURE\_CANCELLED** | The requested set is cancelled. |
| **FAILURE\_UNLICENSED** | The requested set is unlicensed for the user. |
| **FAILURE\_ENQUEUE** | Failed to add download to the download queue. |
| **FAILURE\_INSUFFICIENT\_DISK\_SPACE** | Insufficient disk space for the triggered download. |
| **FAILURE\_PREINSTALLED** | Attempted download request with pre-installed data. |
| **FAILED\_GENERIC\_ERROR** | Generic error, which should not be triggered unless no additional information could be collected. |
| **WAITING\_ON\_STORAGE\_SPACE** | This response is returned when: -   A map download is initiated. -   The user copies additional files to the device that reduce the available storage space to less than what is needed to complete the map download. -   The map download fails. |

* * *

## MapDataMgr.getInstalledMaps

| Overview |  |
| --- | --- |
| Description | This method returns a list the map data sets that are currently installed on a device. All information will be displayed within a list. If no data is provided this indicates that no maps are currently installed on the device. |
| Supported on **Android** Since Version | 9.6.8.645 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik.mapdata |

**Syntax**

```java
List <MapInfo> getInstalledMaps()
```

```objective-c
NSArray *List = [MapDataMgr getInstalledMaps]
```

**Return Value**

Returns a List object of *MapInfo* which contains *MapInfo* details year, quarter, filename, download size, etc.

**Sample Code**

### Java

```java
// Print all map data sets that are currently installed
List<MapInfo> mapList = MapDataMgr.getInstalledMaps();
for (MapInfo dataSet : mapList) {
  System.out.println("Map Name " + dataSet.getName());
  System.out.println("Map Version " + dataSet.getVersion());
  System.out.println("Map Region " + dataSet.getRegion());
  System.out.println("Map Year " + dataSet.getYear());
  System.out.println("Map Quarter " + dataSet.getQuarter());
  //to print full information about the map. we can use below code
  System.out.println("Map full Information " + dataSet.toString());
}
```

### Objective C

```objective-c
NSArray *mapList = [MapDataMgr getInstalledMaps];
MapInfo *mapInfo = [[MapInfo alloc] init];
for(mapInfo in mapList)
{
//do something
}
```

* * *

## MapDataMgr.getLicensedMapList

| Overview |  |
| --- | --- |
| Description | This method returns a list of Map Regions currently licensed on a device. If the list is empty, licensing for maps has not been set. |
| Supported on **Android** Since Version | 9.6.8.645 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik.mapdata |

**Syntax**

```java
List<MapRegion> getLicensedMapList ()
```

```objective-c
(NSArray*) getLicensedMapList
```

**Return Value**

Returns a List of MapRegion.

**Sample Code**

### Java

```java
// Print all map data sets that are currently licensed
List<MapRegion> mapList = MapDataMgr. getLicensedMapList();
for (MapRegion dataSet : mapList) {
  System.out.println("LicenseMap set " + dataSet.toString());
  System.out.println("LicenseMap Description " + dataSet.getDescription());
}
```

### Objective C

```objective-c
NSArray *mapList = [MapDataMgr getLicensedMapList];
MapRegion *mapRegion = [[MapRegion alloc] init];
for(mapRegion in mapList)
{
//do something
}
```

* * *

## MapDataMgr.checkMapUpdate (Specific map data)

Note: This call performs a synchronous web call and should be done on a separate thread so execution is not halted.

| Overview |  |
| --- | --- |
| Description | Calling this method performs a check to see if there is a download available for a specific map data set, year, and quarter. If the specified data set is available, a MapInfo object containing the details is returned. If the data is not available, null will be returned. This action can only be performed if there is sufficient storage space on the device. If a user does not have sufficient space, we recommend manually removing the data folders from the device and then using the API to download the maps. |
| Supported on **Android** Since Version | 9.6.8.645 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik.mapdata |

**Syntax**

```java
MapInfo checkMapUpdate(MapRegion set, int year, int quarter)
```

```objective-c
(MapInfo*) checkMapUpdate:(MapRegion*)set withyear:(int)year withquarter:(int)quarter
```

**Parameters**

| Parameter | Description |
| --- | --- |
| set | MapRegion to query for update. |
| year | The specific map set year to check for update. |
| quarter | The specific map set quarter to check for update. |

**Return Value**

Returns a MapInfo object if there is an update, null otherwise. This API will also return null if the specified year and quarter is not newer than the map data already installed on the device.

**Sample Code**

### Java

```java
int mYear = 2022;// Year 2022
int mQuarter = 4; // 4th quarter
MapInfo response = MapDataMgr.checkMapUpdate(MapRegion.NORTH_AMERICA_Eastern, mYear, mQuarter);
if(response != null)
  System.out.println("Map Available");
else
  System.out.println("Map Unavailable");
```

### Objective C

```objective-c
MapRegion *set =
[[MapRegion alloc] initWithMapId:NORTH_AMERICA_Eastern];
MapInfo *response =
[MapDataMgr checkMapUpdate:set withyear:2022, withquarter:4];
if(response != nil)
 NSLog(@"Map Available ");
else
 NSLog(@"Map Unavailable");
```

* * *

## MapDataMgr.checkMapUpdate

Note: This call performs a synchronous web call and should be done on a separate thread so execution is not halted.

| Overview |  |
| --- | --- |
| Description | This method checks if there is a download available for a map region. It returns the latest version of the map if it is available, but will not initiate a download. If a map region update is available, information about the region including the map data year, and quarter can be provided. This action can only be performed if there is sufficient storage space on the device. If a user does not have sufficient space, we recommend manually removing the data folders from the device and then using the API to download the maps. |
| Supported on **Android** Since Version | 9.6.8.645 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik.mapdata |

**Syntax**

```java
MapInfo checkMapUpdate (MapRegion set)
```

```objective-c
(MapInfo*) checkMapUpdate:(MapRegion *)set
```

**Parameters**

| Parameter | Description |
| --- | --- |
| set | The object of MapRegion to query for update. |

**Return Value**

MapInfo containing the newest year and quarter available will be returned. If there is no map data available for the specified region, null will be returned. Prior to CoPilot 10.14.0.368, this API would also return null if the device did not already have map data installed.

**Sample Code**

### Java

```java
MapInfo response = MapDataMgr.checkMapUpdate(MapRegion.NORTH_AMERICA_Eastern);
if(response != null)
  System.out.println("Map Available");
else
  System.out.println("Map Unavailable");
```

### Objective C

```objective-c
MapRegion *set =
[[MapRegion alloc] initWithMapId:NORTH_AMERICA_Eastern];
MapInfo *response = [MapDataMgr checkMapUpdate:set];
if(response != nil)
 NSLog(@"Map Available ");
else
 NSLog(@"Map Unavailable");
else
 NSLog(@"Map could not be downloaded");
```

* * *

## MapDataMgr.pauseMapDownload

| Overview |  |  |
| --- | --- | --- |
| Description | If the download of a specific MapRegion is in currently in progress, this API can be used to pause the download. If the download is not in progress, calling this API will have no effect. |  |
| Supported on **Android** Since Version | 9.6.8.645 |  |
| Supported on **iOS** Since Version | 10.9 |  |
| Type | Method |  |
| Package | com.alk.cpik.mapdata |  |

**Syntax**

```java
MapDownloadResponse pauseMapDownload (MapRegion set)
```

```objective-c
(enum MapDownloadResponse)pauseMapDownload:(MapRegion *)set
```

**Parameters**

| Parameter | Description |
| --- | --- |
| set | Object of MapRegion to pause. |

**Return Value**

Returns a MapDownloadResponse object containing the map’s download status.

**Sample Code**

### Java

```java
MapDownloadResponse response = MapDataMgr.pauseMapDownload(MapRegion.NORTH_AMERICA_Eastern);
if(response == MapDownloadResponse.SUCCESS)
  System.out.println("Map paused");
else
  System.out.println("Map could not be paused");
```

### Objective C

```objective-c
MapRegion *set = [[MapRegion alloc] initWithMapId:NORTH_AMERICA_Eastern];
MapDownloadResponse response = [MapDataMgr pauseMapDownload:set];
if(response == CP_SUCCESS)
 NSLog(@“Map paused”);
else
 NSLog(@”Map could not be paused”);
```

* * *

## MapDataMgr.resumeMapDownload

| Overview |  |
| --- | --- |
| Description | Resumes a paused download of a specific MapRegion. |
| Supported on **Android** Since Version | 9.6.8.645 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik.mapdata |

**Syntax**

```java
MapDownloadResponse resumeMapDownload (MapRegion set)
```

```objective-c
(enum MapDownloadResponse)resumeMapDownload:(MapRegion *)set
```

**Parameters**

| Parameter | Description |
| --- | --- |
| set | Object of MapRegion |

**Return Value**

Returns a MapDownloadResponse object that contains a map download status.

**Sample Code**

### Java

```java
MapDownloadResponse response = MapDataMgr.resumeMapDownload(MapRegion.NORTH_AMERICA_Eastern);
if(response == MapDownloadResponse.SUCCESS)
  System.out.println("Map download resumed");
else
  System.out.println("Map download could not be resumed");
```

### Objective C

```objective-c
MapRegion *set =
[[MapRegion alloc] initWithMapId:NORTH_AMERICA_Eastern];
MapDownloadResponse response =
[MapDataMgr resumeMapDownload:set];
if(response == CP_SUCCESS)
 NSLog(@“Map download resumed”);
else
 NSLog(@”Map download could not be resumed”);
```

* * *

## MapDataMgr.cancelMapDownload

| Overview |  |
| --- | --- |
| Description | If a specific map region is downloading, this API can be used to cancel the download. It will only be successful if the correct map region is selected and the map is currently downloading. If the download has completed and needs to be deleted from the device, MapDataMgr.deleteMap should be used. |
| Supported on **Android** Since Version | 9.6.8.645 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik.mapdata |

**Syntax**

```java
MapDownloadResponse cancelMapDownload (MapRegion set)
```

```objective-c
(enum MapDownloadResponse) cancelMapDownload:(MapRegion *)set;
```

**Parameters**

| Parameter | Description |
| --- | --- |
| set | Object of MapRegion |

**Return Value**

Returns a MapDownloadResponse object that contains the map’s download status.

**Sample Code**

### Java

```java
MapDownloadResponse response = MapDataMgr.cancelMapDownload (MapRegion.NORTH_AMERICA_Eastern);
if(response == MapDownloadResponse.SUCCESS)
  System.out.println("Map cancelled");
else
  System.out.println("Map could not be cancelled");
```

### Objective C

```objective-c
MapRegion *set =
[[MapRegion alloc] initWithMapId:NORTH_AMERICA_Eastern];
MapDownloadResponse response =
[MapDataMgr cancelMapDownload:set];
if(response == CP_SUCCESS)
 NSLog(@"Map cancelled");
else
 NSLog(@"Map could not be cancelled");
```

* * *

## MapDataMgr.deleteMap

Note: This API is not useable when a download uses the bOverwriteExistingMaps parameter set to true. If this API is used when the parameter is set to true, the error *FAILURE\_MANAGER\_BUSY* will be returned.

| Overview |  |
| --- | --- |
| Description | This API can be used to delete a specific MapRegion from a device. If the selected MapRegion is currently downloading, the download will not be deleted or paused. If a download should be canceled, use MapDataMgr.cancelMapDownload instead. |
| Supported on **Android** Since Version | 9.6.8.645 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik.mapdata |

**Syntax**

```java
MapDownloadResponse deleteMap (MapRegion set)
```

```objective-c
(enum MapDownloadResponse) deleteMap:(MapRegion *)set
```

**Parameters**

| Parameter | Description |
| --- | --- |
| set | Object of MapRegion |

**Return Value**

Returns a MapDownloadResponse object containing the map’s download status.

**Sample Code**

### Java

```java
MapDownloadResponse response = MapDataMgr. deleteMap (MapRegion.NORTH_AMERICA_Eastern);
if(response == MapDownloadResponse.SUCCESS)
  System.out.println(“Map deleted”);
else
  System.out.println(“Map could not be deleted”);
```

### Objective C

```objective-c
MapRegion *set =
[[MapRegion alloc] initWithMapId:NORTH_AMERICA_Eastern];
MapDownloadResponse response =
[MapDataMgr deleteMap:set withyear:2022 withquarter:4];
if(response == CP_SUCCESS)
 NSLog(@"Map deleted");
else
 NSLog(@"Map could not be deleted");
```

* * *

## MapDataMgr.downloadMap (Specific Map Data)

Notes: This call performs a synchronous web call and should be done on a separate thread so execution is not halted.

If the bOverwriteExistingMaps parameter is false, the version of the new data to be downloaded alongside the existing map data must be identical to the version already installed on the device.

If the bOverwriteExistingMaps parameter is true, only one download request can be handled at a time.

| Overview |  |  |
| --- | --- | --- |
| Description | This API downloads a map set based on a list of MapRegions, list of components to disable, year, quarter, version string, and whether or not data should be overwritten. Beforehand, this API validates the request against the current license, and if there is enough space to download the specified map, it will initiate the download. This API should only be used when a specific year, quarter, or version string is required. Otherwise, use MapDataMgr.downloadMap(List, List, boolean) to obtain the latest map data. The version string should only be used when a specific version of a map data release is required. To download the latest version of a map set from a specific year and quarter, the version string is not required. |  |
| Supported on **Android** Since Version | 9.6.8.645 |  |
| Supported on **iOS** Since Version | 10.9 |  |
| Type | Method |  |
| Package | com.alk.cpik.mapdata |  |

**Syntax**

```java
MapDownloadResponse downloadMap(List<MapRegion> mapRegionList, List<MapDataComponent> disabledComponents, int year, int quarter, String mapDataVersionString, boolean bOverwriteExistingMaps)
```

**Parameters**

| Parameter | Description |
| --- | --- |
| mapRegionList | List of map regions to download. |
| disabledComponents | List of components to disable. These components will not be downloaded with the map data. |
| year | The year of the map to download. If this parameter is provided, the quarter must also be provided. If you do not want to specify the year, please use the API call MapDataMgr.downloadMap(List mapRegionList, List disabledComponents, boolean bOverwriteExistingMaps) to obtain the most recent maps. |
| quarter | The quarter of the map to download. If this parameter is provided, the year must also be provided. If you do not want to specify the quarter, please use the API call MapDataMgr.downloadMap(List mapRegionList, List disabledComponents, boolean bOverwriteExistingMaps) to obtain the most recent maps. |
| mapDataVersionString | A specific grid version string to download. If this parameter is provided, year and quarter must also be provided. Data version will be four numbers each separated by a decimal point, e.g 1.7.1.1. |
| bOverwriteExistingMaps | Whether to download the new maps in addition to the existing maps or to replace the existing maps with the new maps. |

**Return Value**

Return MapDownloadResponse object contains map download status

**Sample Code**

### Java

```java
int mYear = 2022;// Year 2022
int mQuarter = 4; // 4th quarter
String mapDataVersionString = "1.1.1.1";
boolean bOverwriteExistingMaps =true;

ArrayList<MapRegion> mapRegionList = new ArrayList<MapRegion>();
mapRegionList.add(MapRegion.NORTH_AMERICA_Eastern);
mapRegionList.add(MapRegion.NORTH_AMERICA_South);

ArrayList<MapDataComponent> disabledComponentsList = new ArrayList<MapDataComponent >();
disabledComponentsList.add(MapDataComponent.COMPONENT_POI);

MapDownloadResponse response = MapDataMgr.downloadMap(mapRegionList, disabledComponentsList, mYear, mQuarter, mapDataVersionString, bOverwriteExistingMaps);
if(response == MapDownloadResponse.SUCCESS)
  System.out.println("Map downloading");
else
  System.out.println("Map could not be downloaded");
```

### Objective C

```objective-c
NSMutableArray * maplist = [[NSMutableArray alloc] init];
MapRegion *set1 =
[[MapRegion alloc] initWithMapId:NORTH_AMERICA_Eastern];
MapRegion *set2 =
[[MapRegion alloc] initWithMapId:NORTH_AMERICA_South];
[maplist addObject:set1];
[maplist addObject:set2];
NSMutableArray * cpList = [[NSMutableArray alloc] init];
NSNumber *component = [[NSNumber alloc] initWithInt:COMPONENT_POI];
[cpList addObject:component];
enum MapDownloadResponse resp = [MapDataMgr downloadMap:maplist
withdisabledComponents:cpList withyear:2016 withquarter:2
withmapdataversion:@”1.1.1.1” withOverwriteExistingMaps:true];
if(response == CP_SUCCESS)
 NSLog(@“Map Downloading”);
else
 NSLog(@”Map could not be downloaded”);
```

* * *

## MapDataMgr.downloadMap

Note: This call performs a synchronous web call and should be done on a separate thread so execution is not halted. If the bOverwriteExistingMaps parameter is true, only one download request can be handled at a time. If the bOverwriteExistingMaps parameter is true, only one download request can be handled at a time.

| Overview |  |  |
| --- | --- | --- |
| Description | This API downloads a map set based on a list of MapRegions, list of components to disable, and whether or not data should be overwritten. Beforehand, this API validates the request against the current license, and if there is enough space to download the specified map, it will initiate the download. When this API is used, the most recent available map data will be downloaded. |  |
| Supported on **Android** Since Version | 9.6.8.645 |  |
| Supported on **iOS** Since Version | 10.9 |  |
| Type | Method |  |
| Package | com.alk.cpik.mapdata |  |

**Syntax**

```java
MapDownloadResponse downloadMap(List<MapRegion> mapRegionList, List<MapDataComponent> disabledComponents, boolean bOverwriteExistingMaps)
```

**Parameters**

| Parameter | Description |
| --- | --- |
| mapRegionList | List of map regions to download. |
| disabledComponents | List of components to disable. These components will not be downloaded with the map data. |
| bOverwriteExistingMaps | Whether to download the new maps in addition to the existing maps or to replace the existing maps with the new maps. |

**Return Value**

Return MapDownloadResponse object contains maps download status.

**Sample Code**

### Java

```java
boolean bOverwriteExistingMaps =true;
ArrayList<MapRegion> mapRegionList = new ArrayList<MapRegion>();
mapRegionList.add(MapRegion.NORTH_AMERICA_Eastern);
mapRegionList.add(MapRegion.NORTH_AMERICA_South);

ArrayList<MapDataComponent> disabledComponentsList = new ArrayList<MapDataComponent>();
disabledComponentsList.add(MapDataComponent.COMPONENT_POI);

MapDownloadResponse response = MapDataMgr.downloadMap(mapRegionList,disabledComponentsList, bOverwriteExistingMaps);

if(response == MapDownloadResponse.SUCCESS)
  System.out.println("Map downloading");
else
  System.out.println("Map could not be downloaded");
```

### Objective C

```objective-c
NSMutableArray * maplist = [[NSMutableArray alloc] init];
MapRegion *set1 =
[[MapRegion alloc] initWithMapId:NORTH_AMERICA_Eastern];
MapRegion *set2 =
[[MapRegion alloc] initWithMapId:NORTH_AMERICA_South];
[maplist addObject:set1];
[maplist addObject:set2];
NSMutableArray * cpList = [[NSMutableArray alloc] init];
NSNumber *component = [[NSNumber alloc] initWithInt:COMPONENT_POI];
[cpList addObject:component];
enum MapDownloadResponse resp = [MapDataMgr downloadMap:maplist
withdisabledComponents:cpList withOverwriteExistingMaps:true];
if(response == CP_SUCCESS)
 NSLog(@"Map Downloading");
else
 NSLog(@"Map could not be downloaded");
```

* * *

### MapRegion

| Overview |  |  |
| --- | --- | --- |
| Description | This is an enum that corresponds to a particular map data region. Once this information has been requested, the result can be used to identify a map data region. |  |
| Supported on **Android** Since Version | 9.6.8.645 |  |
| Supported on **iOS** Since Version | 10.9 |  |
| Type | Enum |  |
| Package | com.alk.cpik |  |

**Android Values**

| Values |
| --- |
| Error |
| AFRICA\_Southern\_Africa |
| ASIA\_Southeast\_Asia |
| ASIA\_India |
| AUSTRALASIA\_Australasia |
| AUSTRALASIA\_Australia |
| AUSTRALASIA\_New\_Zealand |
| CENTRAL\_AND\_SOUTH\_AMERICA\_Brazil |
| EUROPE\_Europe |
| EUROPE\_Eastern\_Europe |
| EUROPE\_Western\_Europe |
| EUROPE\_UK\_and\_Ireland |
| EUROPE\_Balkans |
| EUROPE\_BeNeLux |
| EUROPE\_Central\_Eastern\_Europe |
| EUROPE\_DACH |
| EUROPE\_France |
| EUROPE\_Greece |
| EUROPE\_Iberia |
| EUROPE\_Italy |
| EUROPE\_Nordics |
| EUROPE\_Poland |
| EUROPE\_Romania |
| EUROPE\_Russia |
| EUROPE\_Turkey |
| EUROPE\_Ukraine |
| MIDDLE\_EAST\_Middle\_East |
| NORTH\_AMERICA\_North\_America |
| NORTH\_AMERICA\_United\_States |
| NORTH\_AMERICA\_Canada |
| NORTH\_AMERICA\_Eastern |
| NORTH\_AMERICA\_South |
| NORTH\_AMERICA\_Midwest |
| NORTH\_AMERICA\_Plains\_and\_Rockies |
| NORTH\_AMERICA\_Southwest |
| NORTH\_AMERICA\_Northwest |
| NORTH\_AMERICA\_Alaska |
| NORTH\_AMERICA\_Hawaii |
| NORTH\_AMERICA\_New\_Jersey |
| NORTH\_AMERICA\_Puerto\_Rico |
| NORTH\_AMERICA\_California |
| NORTH\_AMERICA\_Alabama |
| NORTH\_AMERICA\_Arizona |
| NORTH\_AMERICA\_Arkansas |
| NORTH\_AMERICA\_Colorado |
| NORTH\_AMERICA\_Connecticut |
| NORTH\_AMERICA\_Delaware |
| NORTH\_AMERICA\_District\_of\_Columbia |
| NORTH\_AMERICA\_Florida |
| NORTH\_AMERICA\_Georgia |
| NORTH\_AMERICA\_Idaho |
| NORTH\_AMERICA\_Illinois |
| NORTH\_AMERICA\_Indiana |
| NORTH\_AMERICA\_Iowa |
| NORTH\_AMERICA\_Kansas |
| NORTH\_AMERICA\_Kentucky |
| NORTH\_AMERICA\_Louisiana |
| NORTH\_AMERICA\_Maine |
| NORTH\_AMERICA\_Maryland |
| NORTH\_AMERICA\_Massachusetts |
| NORTH\_AMERICA\_Michigan |
| NORTH\_AMERICA\_Minnesota |
| NORTH\_AMERICA\_Mississippi |
| NORTH\_AMERICA\_Missouri |
| NORTH\_AMERICA\_Montana |
| NORTH\_AMERICA\_Nebraska |
| NORTH\_AMERICA\_Nevada |
| NORTH\_AMERICA\_New\_Hampshire |
| NORTH\_AMERICA\_New\_Mexico |
| NORTH\_AMERICA\_New\_York |
| NORTH\_AMERICA\_North\_Carolina |
| NORTH\_AMERICA\_North\_Dakota |
| NORTH\_AMERICA\_Ohio |
| NORTH\_AMERICA\_Oklahoma |
| NORTH\_AMERICA\_Oregon |
| NORTH\_AMERICA\_Pennsylvania |
| NORTH\_AMERICA\_Rhode\_Island |
| NORTH\_AMERICA\_South\_Carolina |
| NORTH\_AMERICA\_South\_Dakota |
| NORTH\_AMERICA\_Tennessee |
| NORTH\_AMERICA\_Texas |
| NORTH\_AMERICA\_Utah |
| NORTH\_AMERICA\_Vermont |
| NORTH\_AMERICA\_Virginia |
| NORTH\_AMERICA\_Washington |
| NORTH\_AMERICA\_West\_Virginia |
| NORTH\_AMERICA\_Wisconsin |
| NORTH\_AMERICA\_Wyoming |
| NORTH\_AMERICA\_Alberta |
| NORTH\_AMERICA\_British\_Columbia |
| NORTH\_AMERICA\_Manitoba |
| NORTH\_AMERICA\_New\_Brunswick |
| NORTH\_AMERICA\_Newfoundland\_and\_Labrador |
| NORTH\_AMERICA\_Northwest\_Territories |
| NORTH\_AMERICA\_Nova\_Scotia |
| NORTH\_AMERICA\_Nunavut |
| NORTH\_AMERICA\_Ontario |
| NORTH\_AMERICA\_Prince\_Edward\_Island |
| NORTH\_AMERICA\_Quebec |
| NORTH\_AMERICA\_Saskatchewan |
| NORTH\_AMERICA\_Yukon |
| NORTH\_AMERICA\_US\_Virgin\_Islands |

**iOS Properties**

| Property | Type |
| --- | --- |
| Descriptions | NSString |
| mapid | Enum CPMapIDs |

* * *

## MapInfo

| Overview |  |  |
| --- | --- | --- |
| Description | This is an object that contains information about a particular set of map data. This includes the region, name, version, year and quarter that is currently downloaded and in use on a device. |  |
| Supported **Android** Since Version | 9.6.8.645 |  |
| Supported on **iOS** Since Version | 10.9 |  |
| Type | Object |  |
| Package | com.alk.cpik |  |

**Methods**

| Method Name | Return Type | Description |
| --- | --- | --- |
| getRegion() | [MapRegion](#mapregion) | Returns the MapRegion |
| getName() | `String` | Returns the name |
| getVersion() | `String` | Returns the version |
| getYear() | `int` | Returns the year |
| getMapFileSize() | `long` | Returns the map file size in bytes |
| getDownloadedCount() | `long` | Returns download count |
| getQuarter() | `int` | Returns quarter |

**Objective-C Properties**

| Property | Type | Description |
| --- | --- | --- |
| set | `MapRegion` | Returns the MapRegion |
| name | `NSString` | Returns the name |
| versionString | `NSString` | Returns the version |
| year | `int` | Returns the year |
| fileSize | `ulong` | Returns the map file size in bytes |
| downloadedSize | `ulong` | Returns download count |
| quarter | `int` | Returns quarter |

**Example Output**

Region: EUROPE Name: Europe Version: GRD\_NT.EU.2014.01.2.2.1.2 Year: 2014 Quarter: 2

**Sample Code**

### Java

```java

List<MapInfo> mapList = MapDataMgr.getInstalledMaps();
for(MapInfo dataSet : mapList) {
  MapRegion dataSetRegion = dataSet.getRegion();
  String dataSetName = dataSet.getName();
  String dataSetVersion = dataSet.getVersion();
  int dataSetYear = dataSet.getYear();
  int dataSetQuarter = dataSet.getQuarter();
  System.out.println("Data set info: " + "Region: " + dataSetRegion.toString() + "\\n" + "Name: " + dataSetName + "\\n" + "Version: " + dataSetVersion + "\\n" + "Release: Q" +String.valueOf(dataSetQuarter) + " " + String.valueOf(dataSetYear));
}
```

### Objective C

```objective-c
MapInfo *dataSet = [[MapDataMgr getInstalledMaps] objectAtIndex:0]
MapRegion *dataSetRegion = dataSet.set;
NSString *dataSetName = dataSet.name;
NSString *dataSetVersion = dataSet.versionString;
int dataSetYear = dataSet.year;
int dataSetQuarter = dataSet.quarter;
```

* * *

### MapDownloadResponse

| Overview |  |  |
| --- | --- | --- |
| Description | This is a response enum from a request to download, pause, cancel, or delete a map. Responses provide information about the request’s result including specific reasons if it fails. |  |
| Supported on **Android** Since Version | 9.6.8.645 |  |
| Supported on **iOS** Since Version | 10.9 |  |
| Type | Enum |  |
| Package | com.alk.cpik |  |

**Android Values**

| Return Code | *Description* |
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

**iOS Values**

| Value | Description |
| --- | --- |
| CP\_SUCCESS | The map download was successful. |
| CP\_FAILURE\_PREPROCESSING | Dialed to retrieve URL, inputs were invalid, the connection was invalid or the manager is handling an operation. Check log for details |
| CP\_FAILURE\_VALIDATION | Failed to validate request. This flag gets expanded on the codes below. |
| CP\_FAILURE\_VERSION | There was a version mismatch with what is being downloaded and the new request, or if performing a map addition, what is already installed. |
| CP\_FAILURE\_INSTALLED | Failed, already installed. |
| CP\_FAILURE\_DOWNLOADING | Failed, already downloading. |
| CP\_FAILURE\_DOWNLOADED | Failed, already downloaded. |
| CP\_FAILURE\_PAUSED | Failed download paused. |
| CP\_FAILURE\_CANCELLED | Failed, download canceled. |
| CP\_FAILURE\_UNLICENSED | Failed, not licensed for the requested map. |
| CP\_FAILURE\_ENQUEUE | Failed to add download to the download queue. |
| CP\_FAILED\_GENERIC\_ERROR | Failed, no specific error available. |

* * *

### MapDataComponent

| Overview |  |
| --- | --- |
| Description | This is an enum that represents a component for a set of map data to optionally disable features such as POIs, Traffic, and SpeedLimit. |
| Supported on **Android** Since Version | 9.6.8.645 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Enum |
| Package | com.alk.cpik.mapdata |

**Values**

| Value | Description |
| --- | --- |
| COMPONENT\_POI | Indicates POI component in map data. |
| COMPONENT\_TRAFFIC | Indicates TRAFFIC component in map data. |
| COMPONENT\_SPEEDLIMIT | Indicates SPEEDLIMIT component in map data. |

* * *

### DownloadStatus

| Overview |  |
| --- | --- |
| Description | An enum that represents the status of a current download. This can be used to identify the status at any stage through the download map status process. |
| Supported on **Android** Since Version | 9.6.8.645 |
| Type | Enum |
| Package | com.alk.cpik.mapdata |

**Values**

| Value | Description |
| --- | --- |
| STATUS\_UNKNOWN | Indicates map download status is unknown. |
| DOWNLOADING | Indicates the map is currently downloading. |
| SUCCEEDED | Indicates map download succeeded. |
| CANCELLED | Indicates map download has been cancelled. |
| FAILED | Indicates map download failed. |
| PAUSED | Indicates map download is currently paused. |
| NOT\_INITIATED | Indicates map download wasn’t started yet. |
| WAITING\_ON\_STORAGE\_SPACE | Indicates map download idled due to running out of storage space. |
| INSTALLATION\_STARTED | Indicates that map download finished and map installation has begun. |
| INSTALLATION\_FINISHED | Indicates that map installation has finished. |

* * *

### MapDataMgr.setAutomaticUpdateRequest

| Overview |  |
| --- | --- |
| Description | This API will enable automatic map updates for defined map sets. Within this APIs additional map data components should also be defined. |
| Supported on **Android** Since Version | 10.9.0.530 |
| Type | Method |
| Package | com.alk.cpik.mapdata |

**Syntax**

```java
void  setAutomaticUpdateRequest (List<MapRegion> mapRegionList, List<MapDataComponent> disabledComponents)
```

**Parameters**

| Parameter | Description |
| --- | --- |
| mapRegionList | List of map regions to download automatically. |
| disabledComponents | List of components to disable. These components will not be downloaded with the map data. |

**Sample Code**

```java
// Add two map regions to automatically download
ArrayList<MapRegion> mapRegionList = new ArrayList<MapRegion>();
mapRegionList.add(MapRegion.NORTH_AMERICA_Eastern);
mapRegionList.add(MapRegion.NORTH_AMERICA_South);
// Add pois as a disabled component
ArrayList<MapDataComponent> disabledComponents = new ArrayList< MapDataComponent >();
disabledComponents .add(MapDataComponent.COMPONENT_POI);

MapDataMgr. setAutomaticUpdateRequest (mapRegionList, disabledComponents );
```

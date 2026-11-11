---
title: "CoPilotMgr - CoPilot Cell Data and POIs (CPIK Libraries)"
source_url: "https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/data-and-pois/"
section: "native-dotnet"
fetched_at: "2026-11-03T23:33:17.735Z"
---

# CoPilotMgr - CoPilot Cell Data and POIs (CPIK Libraries)

### CopilotMgr.allowCellularDataForGlobalUsage

| Overview |  |
| --- | --- |
| Description | Sets the global configuration for the use of cellular data for CoPilot services that require an internet connection, such as ActiveTraffic. This configuration setting needs to be true before any other cellular data configuration settings can be changed. These settings only configure cellular connections and do not affect the use of Wi-Fi for CoPilot services. Control over the use of cellular data for specific features can be set with the following APIs: [allowCellularDataForFeedback](#copilotmgrallowcellulardataforfeedback), [allowCellularDataForMapDownloads](#copilotmgrallowcellulardataformapdownloads), [allowCellularDataForNewsAndUpdates](#copilotmgrallowcellulardatafornewsandupdates), [allowCellularDataForSearch](#copilotmgrallowcellulardataforsearch), [allowCellularDataForSystemFiles](#copilotmgrallowcellulardataforsystemfiles), [allowCellularDataForTrafficServices](#copilotmgrallowcellulardatafortrafficservices) |
| Supported on **Android** Since Version | 9.6.0.821 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik |

**Syntax**

### Java

```java
void allowCellularDataForGlobalUsage(boolean bEnable)
```

### Objective C

```objective-c
+(void)allowCellularDataForGlobalUsage:(bool)bEnable
```

**Parameters**

bEnable – Enables or disables the global use of cellular data.

**Sample Code**

### Java

```java
try {
    boolean bEnable = true;
    CopilotMgr.allowCellularDataForGlobalUsage(bEnable);
    if(bEnable)
        System.out.println("allowCellularDataForGlobalUsage is set as enabled");
    else
        System.out.println("allowCellularDataForGlobalUsage is set as disabled");
} catch (CopilotException e) {
    e.printStackTrace();
}
```

### Objective C

```objective-c
[CopilotMgr allowCellularDataForGlobalUsage:true];
```

* * *

### CopilotMgr.isAllowingCellularDataForGlobalUsage

| Overview |  |
| --- | --- |
| Description | Retrieves the current setting for global cellular data usage, enabled or disabled. This needs to return true before any other cellular data configurations can be changed. |
| Supported on **Android** Since Version | 9.6.0.821 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik |

**Syntax**

### Java

```java
boolean isAllowingCellularDataForGlobalUsage ()
```

### Objective C

```objective-c
+(bool) isAllowingCellularDataForGlobalUsage
```

**Return Value**

Boolean - True if CoPilot is using cellular data, false otherwise.

**Sample Code**

### Java

```java
try {
    boolean bEnabled = CopilotMgr.isAllowingCellularDataForGlobalUsage();
    if(bEnabled)
        System.out.println("CellularDataForGlobalUsage is allowed.");
    else
        System.out.println("CellularDataForGlobalUsage is not allowed. ");
} catch (CopilotException e) {
    e.printStackTrace();
}
```

### Objective C

```objective-c
bool b = [CopilotMgr isAllowingCellularDataForGlobalUsage];
```

* * *

### CopilotMgr.allowCellularDataForFeedback

| Overview |  |
| --- | --- |
| Description | Sets whether or not cellular data can be used when providing map data feedback to Trimble Maps. If disabled, users will only be able to provide map data feedback via a Wi-Fi connection. This feature is only available for Trimble’s own data for North America. |
| Supported on **Android** Since Version | 9.6.0.821 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik |

**Syntax**

### Java

```java
void allowCellularDataForFeedback (boolean bEnable)
```

### Objective C

```objective-c
+(void)allowCellularDataForFeedback:(bool)bEnable
```

**Parameters**

bEnable – Enables or disables the use of cellular data for feedback.

**Sample Code**

### Java

```java
try {
    boolean bEnable = true;
    CopilotMgr.allowCellularDataForFeedback(bEnable);
    if(bEnable)
        System.out.println("allowCellularDataForFeedback is set as enabled" );
    else
        System.out.println("allowCellularDataForFeedback is set as disabled" );

} catch (CopilotException e) {
    e.printStackTrace();
}
```

### Objective C

```objective-c
[CopilotMgr allowCellularDataForFeedback:true];
```

* * *

### CopilotMgr.isAllowingCellularDataForFeedback

| **Overview** |  |
| --- | --- |
| Description | Retrieves the current setting from CoPilot of whether or not cellular data is enabled for providing map data feedback to Trimble Maps. This feature is only available for Trimble’s own data for North America. |
| Supported on **Android** Since Version | 9.6.0.821 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik |

**Syntax**

### Java

```java
boolean isAllowingCellularDataForFeedback ()
```

### Objective C

```objective-c
+(bool) isAllowingCellularDataForFeedback
```

**Return Value**

Boolean - True if CoPilot is using cellular data for feedback, false otherwise.

**Sample Code**

### Java

```java
try {
    boolean bEnabled = CopilotMgr.isAllowingCellularDataForFeedback();
    if(bEnabled)
        System.out.println("CellularDataForFeedback is allowed." );
    else
        System.out.println("CellularDataForFeedback is not allowed. ");
} catch (CopilotException e) {
    e.printStackTrace();
}
```

### Objective C

```objective-c
bool b = [CopilotMgr isAllowingCellularDataForFeedback];
```

* * *

### CopilotMgr.allowCellularDataForMapDownloads

| **Overview** |  |
| --- | --- |
| Description | Sets whether or not cellular data can be used to download map data to the device. CoPilot map data is stored locally on a device. Due to the potential size of map data, it is recommended that cellular data use should not be allowed for map downloads without considering the monthly cellular data limits for the device. |
| Supported on **Android** Since Version | 9.6.0.821 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik |

Note: Map data sizes vary per region, but can be up to 5 GB.

**Syntax**

### Java

```java
void allowCellularDataForMapDownloads(boolean bEnable)
```

### Objective C

```objective-c
+(void)allowCellularDataForMapDownloads:(bool)bEnable
```

*Parameters*

Boolean - Set to true to use cellular data for map data downloads, false otherwise.

**Sample Code**

### Java

```java
try {
    boolean bEnable = true;
    CopilotMgr.allowCellularDataForMapDownloads(bEnable);
    if(bEnable)
        System.out.println("allowCellularDataForMapDownloads is set as enabled" );
    else
        System.out.println("allowCellularDataForMapDownloads is set as disabled" );

} catch (CopilotException e) {
    e.printStackTrace();
}
```

### Objective C

```objective-c
[CopilotMgr allowCellularDataForMapDownloads:true];
```

* * *

### CopilotMgr.isAllowingCellularDataForMapDownloads

| **Overview** |  |
| --- | --- |
| Description | Retrieves the current setting from CoPilot of whether or not map data can be downloaded using the cellular network. |
| Supported on **Android** Since Version | 9.6.0.821 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik |

**Syntax**

### Java

```java
boolean isAllowingCellularDataForMapDownloads()
```

### Objective C

```objective-c
+(bool) isAllowingCellularDataForMapDownloads
```

**Return Value**

Boolean - True if CoPilot is using cellular data for map downloads, false otherwise.

**Sample Code**

### Java

```java
try {
    boolean bEnabled = CopilotMgr.isAllowingCellularDataForMapDownloads();
    if(bEnabled)
        System.out.println("CellularDataForMapDownloads is allowed." );
    else
        System.out.println("CellularDataForMapDownloads is not allowed. ");
} catch (CopilotException e) {
    e.printStackTrace();
}
```

### Objective C

```objective-c
bool b = [CopilotMgr isAllowingCellularDataForMapDownloads];
```

* * *

### CopilotMgr.allowCellularDataForNewsAndUpdates

| **Overview** |  |
| --- | --- |
| Description | Sets whether or not cellular data can be used to retrieve news and updates. News and Updates can be found within the MyCoPilot Menu. |
| Supported on **Android** Since Version | 9.6.0.821 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik |

**Syntax**

### Java

```java
void allowCellularDataForNewsAndUpdates(boolean bEnable)
```

### Objective C

```objective-c
+(void)allowCellularDataForNewsAndUpdates:(bool)bEnable
```

**Parameters**

bEnable – Enables or disables the use of cellular data for news and updates.

**Sample Code**

### Java

```java
try {
    boolean bEnable = true;
    CopilotMgr.allowCellularDataForNewsAndUpdates(bEnable);
    if(bEnable)
        System.out.println("allowCellularDataForNewsAndUpdates is set as enabled" );
    else
        System.out.println("allowCellularDataForNewsAndUpdates is set as disabled" );
} catch (CopilotException e) {
    e.printStackTrace();
}
```

### Objective C

```objective-c
[CopilotMgr allowCellularDataForNewsAndUpdates:true];
```

* * *

### CopilotMgr.isAllowingCellularDataForNewsAndUpdates

| **Overview** |  |
| --- | --- |
| Description | Retrieves the current setting in CoPilot for whether or not cellular data can be used for news and updates. |
| Supported on **Android** Since Version | 9.6.0.821 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik |

**Syntax**

### Java

```java
boolean isAllowingCellularDataForNewsAndUpdates()
```

### Objective C

```objective-c
+(bool) isAllowingCellularDataForNewsAndUpdates
```

**Return Value**

Boolean - True if CoPilot is using cellular data for news and updates, false otherwise.

**Sample Code**

### Java

```java
try {
  boolean bEnabled = CopilotMgr.isAllowingCellularDataForNewsAndUpdates();
  if(bEnabled)
  System.out.println("CellularDataForNewsAndUpdates is allowed.");
  else
  System.out.println("CellularDataForNewsAndUpdates is not allowed.");
} catch (CopilotException e) {
  e.printStackTrace();
}
```

### Objective C

```objective-c
bool b = [CopilotMgr isAllowingCellularDataForNewsAndUpdates];
```

* * *

### CopilotMgr.allowCellularDataForSearch

| **Overview** |  |
| --- | --- |
| Description | Sets whether or not cellular data can be used for destination searches using third-party suppliers. Address and point of interest (POI) search is managed locally on the device using the onboard maps, but CoPilot also has plug-ins to third-party suppliers for extra locations and information. These third-party searches require an internet connection. If you disable cellular data for Address and POI searches, it would also be advisable to disable that search menu option in CoPilot. (The feature is likely to be required while the driver is **not connected** to Wi-Fi.) To do this, please see additional documentation for customizing the CoPilot user interface. |
| Supported on **Android** Since Version | 9.6.0.821 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik |

**Syntax**

### Java

```java
void allowCellularDataForSearch(boolean bEnable)
```

### Objective C

```objective-c
+(void)allowCellularDataForSearch:(bool)bEnable
```

**Parameters**

bEnable – Enables or disables the use of cellular data for searches.

**Sample Code**

### Java

```java
try {
  boolean bEnable = true;
  CopilotMgr.allowCellularDataForSearch(bEnable);
  if(bEnable)
  System.out.println("allowCellularDataForSearch is set as enabled");
  else
  System.out.println("allowCellularDataForSearch is set as disabled");
} catch (CopilotException e) {
  e.printStackTrace();
}
```

### Objective C

```objective-c
[CopilotMgr allowCellularDataForSearch:true];
```

* * *

### CopilotMgr.isAllowingCellularDataForSearch

| **Overview** |  |
| --- | --- |
| Description | Retrieves the current setting in CoPilot of whether or not cellular data can be used for destination searches using third-party suppliers. |
| Supported on **Android** Since Version | 9.6.0.821 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik |

*Syntax*

### Java

```java
boolean isAllowingCellularDataForSearch()
```

### Objective C

```objective-c
+(bool) isAllowingCellularDataForSearch
```

**Return Value**

Boolean - True if CoPilot is using cellular data for searches, false otherwise.

**Sample Code**

### Java

```java
try {
  boolean bEnabled = CopilotMgr.isAllowingCellularDataForSearch();
  if(bEnabled)
  System.out.println("CellularDataForSearch is allowed.");
  else
  System.out.println("CellularDataForSearch is not allowed.");
} catch (CopilotException e) {
  e.printStackTrace();
}
```

### Objective C

```objective-c
bool b = [CopilotMgr isAllowingCellularDataForSearch];
```

*Related APIs*

-   [CopilotMgr.isActive()](../copilot-settings/index.md#copilotmgrisactive)
-   [CopilotMgr.allowCellularDataForGlobalUsage(boolean)](#copilotmgrallowcellulardataforglobalusage)
-   [CopilotMgr.allowCellularDataForSearch](#copilotmgrallowcellulardataforsearch)

* * *

### CopilotMgr.allowCellularDataForSystemFiles

| **Overview** |  |
| --- | --- |
| Description | Sets whether or not cellular data can be used to download the required system files. CoPilot system files include translated text languages as well as voice files used for guidance instructions. |
| Supported on **Android** Since Version | 9.6.0.821 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik |

*Syntax*

### Java

```java
void allowCellularDataForSystemFiles(boolean bEnable)
```

### Objective C

```objective-c
+(void)allowCellularDataForSystemFiles:(bool)bEnable
```

*Parameters*

bEnable – Enables or disables the use of cellular data for system files.

**Sample Code**

### Java

```java
try {
  boolean bEnable = true;
  CopilotMgr.allowCellularDataForSystemFiles(bEnable);
  if(bEnable)
  System.out.println("allowCellularDataForSystemFiles is set as enabled");
  else
  System.out.println("allowCellularDataForSystemFiles is set as disabled");
} catch (CopilotException e) {
  e.printStackTrace();
}
```

### Objective C

```objective-c
[CopilotMgr allowCellularDataForSystemFiles:true];
```

* * *

### CopilotMgr.isAllowingCellularDataForSystemFiles

| **Overview** |  |
| --- | --- |
| Description | Retrieves the current setting in CoPilot of whether or not cellular data can be used for downloading required system files. |
| Supported Since Version | 9.6.0.821 |
| Platforms Supported | Android |
| Type | Method |
| Package | com.alk.cpik |

*Syntax*

### Java

```java
boolean isAllowingCellularDataForSystemFiles()
```

### Objective C

```objective-c
+(bool) isAllowingCellularDataForSystemFiles
```

*Return Value*

Boolean - True if CoPilot is using cellular data for system files, false otherwise.

**Sample Code**

### Java

```java
try {
  boolean bEnabled = CopilotMgr.isAllowingCellularDataForSystemFiles();
  if(bEnabled)
  System.out.println("CellularDataForSystemFiles is allowed.");
  else
  System.out.println("CellularDataForSystemFiles is not allowed. ");
} catch (CopilotException e) {
  e.printStackTrace();
}
```

### Objective C

```objective-c
bool b = [CopilotMgr isAllowingCellularDataForSystemFiles];
```

*Related APIs*

-   [CopilotMgr.isActive()](../copilot-settings/index.md#copilotmgrisactive)
-   [CopilotMgr.allowCellularDataForGlobalUsage(boolean)](#copilotmgrallowcellulardataforglobalusage)
-   [CopilotMgr.allowCellularDataForSystemFiles()](#copilotmgrallowcellulardataforsystemfiles)

* * *

### CopilotMgr.allowCellularDataForTrafficServices

| **Overview** |  |
| --- | --- |
| Description | Sets whether or not cellular data can be used for the CoPilot [ActiveTraffic](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/feature-guide/operating-features/activetraffic/#activetraffic) service. CoPilot’s ActiveTraffic service requires a regular connection to the internet. If ActiveTraffic is enabled but this setting is disabled, it will make using the live traffic service inconsistent and unreliable. Using Wi-Fi only is likely to cause breaks in the communication, and traffic data that is older than 15 minutes since the last synchronization is flushed as expired. |
| Supported on **Android** Since Version | 9.6.0.821 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik |

**Syntax**

### Java

```java
void allowCellularDataForTrafficServices(boolean bEnable)
```

### Objective C

```objective-c
+(void)allowCellularDataForTrafficServices:(bool)bEnable
```

**Parameters**

bEnable – Enables or disables the use of cellular data for traffic services.

**Sample Code**

### Java

```java
try {
  boolean bEnable = true;
  CopilotMgr.allowCellularDataForTrafficServices(bEnable);
  if(bEnable)
  System.out.println("allowCellularDataForTrafficServices is set as enabled");
  else
  System.out.println("allowCellularDataForTrafficServices is set as disabled" );
} catch (CopilotException e) {
  e.printStackTrace();
}
```

### Objective C

```objective-c
[CopilotMgr allowCellularDataForTrafficServices:true];
```

* * *

### CopilotMgr.isAllowingCellularDataTrafficServices

| **Overview** |  |
| --- | --- |
| Description | Retrieves the current setting in CoPilot of whether or not cellular data can be used for the ActiveTraffic service. |
| Supported on **Android** Since Version | 9.6.0.821 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik |

**Syntax**

### Java

```java
boolean isAllowingCellularDataForTrafficServices()
```

### Objective C

```objective-c
+(bool) isAllowingCellularDataForTrafficServices
```

**Return Code** Boolean value to retrieve the setting being used for cellular data for traffic services

**Sample Code**

### Java

```java
try {
  boolean bEnabled = CopilotMgr.isAllowingCellularDataForTrafficServices();
  if(bEnabled)
  System.out.println("CellularDataForTrafficServices is allowed.");
  else
  System.out.println("CellularDataForTrafficServices is not allowed. ");
} catch (CopilotException e) {
  e.printStackTrace();
}
```

### Objective C

```objective-c
bool b = [CopilotMgr isAllowingCellularDataForTrafficServices];
```

*Related APIs*

-   [CopilotMgr.isActive()](../copilot-settings/index.md#copilotmgrisactive)
-   [CopilotMgr.allowCellularDataForTrafficServices()](#copilotmgrallowcellulardatafortrafficservices)

* * *

### CopilotMgr.getPOICategories

| **Overview** |  |
| --- | --- |
| Description | Returns a list of all of the point of interest (POI) categories in CoPilot. |
| Supported on **Android** Since Version | 9.6.4. |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik |

**Syntax**

### Java

```java
List getPOICategories()
```

### Objective C

```objective-c
+(NSArray*) getPOICategories
```

**Return Value**

List \- The list of CoPilot’s POI categories.

**Sample Code**

### Java

```java
List<POICategory> poiCategoryList = CopilotMgr.getPOICategories();
for (POICategory poiCategory : poiCategoryList)
  System.out.println("POI Category ID: " + String.valueOf(poiCategory.getID()) + "\n POI Category Name :" + poiCategory.getName());
```

* * *

### CopilotMgr.searchPOIsNearLocation

| Overview |  |
| --- | --- |
| Description | Searches for points of interest (POIs) in one or more specific categories (such as restaurant, fuel or hotels) near a location. The results of the search are sent to [POIListener.onPOISearchResult](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/hooks-and-callbacks/#poilistener) for each listener passed in and registered with [POIListener](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/hooks-and-callbacks/#poilistener). |
| Supported on **Android** Since Version | 9.6.8 |
| Type | Method |
| Package | com.alk.cpik |

**Syntax**

### Java

```java
void searchPOIsNearLocation(String poiSearchName, ArrayList<Integer> typeIDs, Stop stopToSearchNear, int radius, int maxResults, List<POIListener> resultCallbacks)
```

**Parameters**

poiSearchName - The text name of the POI to search for. If left blank, will search all POIs meeting the other criteria.

typeIDs - One or more categories in which to search. IDs can be obtained via [CopilotMgr.getPOICategories](#copilotmgrgetpoicategories)

stopToSearchNear - A stop representing the location to search near.

radius - The radius around the location for which to search within. Units are miles or kilometers, depending on CoPilot’s unit setting.

maxResults - The maximum number of results to return.

resultCallbacks - A List of [POIListener](http://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/hooks-and-callbacks/#poilistener) for which to send the [onPOISearchResults](http://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/hooks-and-callbacks/#poilistener) callback as search results are found.

**Sample Code**

### Java

```java
List<POIListener> listenerList = new ArrayList<POIListener>();
POIListener mPOIListener = new POIListener() {
  @Override
  public void onPOISearchResults(List<POISearchResult> poiSearchResult, boolean bSearchComplete) {
  }
};
POIListener.registerListener(mPOIListener);
listenerList.add(mPOIListener);
int allCategoryID = 2;
int radius = 5;
int maxResults = 5;
try {
  double latitude = 40.368420;
  double longitude = -74.655036;
  StopBuilder stopBuilder = StopBuilder.fromLatLon(new Coordinate(latitude, longitude));
  Stop stop = stopBuilder.setName("Trimble Maps").geocode(GeocodeSearchType.BEST_MATCH).get(0);
  ArrayList<Integer> poiCatList = new ArrayList<Integer>();
  poiCatList.add(allCategoryID);
  CopilotMgr.searchPOIsNearLocation("", poiCatList, stop, radius, maxResults, listenerList);
}
catch(GeocodingException e){
  e.printStackTrace();
}
```

* * *

### CopilotMgr.searchPOIsAlongRoute

| Overview |  |
| --- | --- |
| Description | Searches for points of interest (POIs) in one or all categories (such as restaurant, fuel or hotels) along the planned route. CoPilot will search for POIs up to 5 miles away from the planned route. The results of the search are sent to [POIListener.onPOISearchResult](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/hooks-and-callbacks/#poilistener) for each listener passed in and registered with [POIListener](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/hooks-and-callbacks/#poilistener). |
| Supported on **Android** Since Version | 9.6.4 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik |

**Syntax**

### Java

```java
void searchPOIsAlongRoute(String poiSearchName, int typeID, int maxResults,List resultCallbacks)
```

### Objective C

```objective-c
+(void)searchPOIsAlongRoute: (NSString *)poiName poiTypeID:(int)typeID maxNumberOfResults:(int)maxResults;
```

**Parameters**

String searchName - The text name of the POI to search for. If left blank, will search all POIs meeting the other criteria.

typeID - The category in which to search. IDs can be obtained via [CopilotMgr.getPOICategories](#copilotmgrgetpoicategories)

maxResults - The maximum number of results to return.

resultCallbacks - A List of [POIListener](../../../hooks-and-callbacks/index.md#poilistener) for which to send the [onPOISearchResults](../../../hooks-and-callbacks/index.md#poilistener) callback as search results are found.

**Sample Code**

### Java

```java
List<POIListener> listenerList = new ArrayList<POIListener>();
POIListener mPOIListener = new POIListener() {
  @Override
  public void onPOISearchResults(List<POISearchResult> poiSearchResult, boolean bSearchComplete) {
  }
};
POIListener.registerListener(mPOIListener);
listenerList.add(mPOIListener);
int allCategoryID = 2;
int maxResults = 10;

// Support only in 9.6.8 version
CopilotMgr.searchPOIsAlongRoute("All Categories", allCategoryID, maxResults, listenerList);
```

* * *

### CopilotMgr.cancelPOISearch

| Overview |  |
| --- | --- |
| Description | Cancels the point of interest (POI) search that is running following the initial request. |
| Supported Since Version | 9.6.4. |
| Platforms Supported | Android, Linux |
| Type | Method |
| Package | com.alk.cpik |

**Syntax**

### Java

```java
 void cancelPOISearch()
```

### Objective C

```objective-c
+(void)cancelPOISearch;
```

**Sample Code**

### Java

```java
List<POIListener> listenerList = new ArrayList<POIListener>();
POIListener mPOIListener = new POIListener() {
  @Override
  public void onPOISearchResults(List<POISearchResult> poiSearchResult, boolean bSearchComplete) {
  }
};
int allCategoryID = 2;
int maxResults = 20;
CopilotMgr.searchPOIsAlongRoute("All Categories", allCategoryID, maxResults, listenerList);
CopilotMgr.cancelPOISearch();
  CopilotMgr.searchPOIsAlongRoute("All Categories", poiCatList, maxResults, listenerList);
  CopilotMgr.cancelPOISearch();
```

* * *

### CopilotMgr.setPOIAlertSettings

| **Overview** |  |
| --- | --- |
| Description | Enables or disables point of interest (POI) alerts, see [POI Settings](../configs-and-stops/index.md#poisettings). POI alerts are provided to the driver during guidance to inform him or her of specific POI categories. These alerts are received via POIListener.onPOIAlert. |
| Supported on **Android** Since Version | 9.6.0. |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik |

**Syntax**

### Java

```java
void setPOIAlertSettings(POIAlertSettings poiSettings)
```

### Objective C

```objective-c
+(void)setPOIAlertSettings: (POISettings*) settingsToSet;
```

**Parameters**

poiSettings - The **POISettings** to set in CoPilot.

**Sample Code**

### Java

```java
//for disable POI alerts
POISettings disablePOIAlerts = new POISettings();
disablePOIAlerts.setPOIAlertEnabled(false);
CopilotMgr.setPOIAlertSettings(disablePOIAlerts);
System.out.println("POIAlert disabled.");

//for enable POI alerts
POISettings enablePOIAlerts = new POISettings();
enablePOIAlerts.setPOIAlertEnabled(true);
CopilotMgr.setPOIAlertSettings(enablePOIAlerts);
System.out.println("POI Alerts Enabled");
```

* * *

### CopilotMgr.getPOIAlertSettings

| **Overview** |  |
| --- | --- |
| Description | Gets settings in relation to POI alerts, see [POISettings](../configs-and-stops/index.md#poisettings). These alerts are received via POIListener.onPOIAlert(List). |
| Supported on **Android** Since Version | 9.6.0. |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik |

*Syntax*

### Java

```java
POISettings getPOIAlertSettings()
```

### Objective C

```objective-c
+(POISettings*)getPOIAlertSettings;
```

**Return Value**

POISettings - representing current CoPilot POI alert settings.

**Sample Code**

### Java

```java
POISettings currentSettings = CopilotMgr.getPOIAlertSettings();

System.out.println("POI Alerts " + (currentSettings.getPOIAlertEnabled()? "Enabled":"Disabled"));
System.out.println("Location " + currentSettings.getPOIAlertLocation());
System.out.println("Distance " + currentSettings.getPOIAlertDistance());
System.out.println("Category " + currentSettings.getPOIAlertCategories());

//and to print all at the same time we can use
System.out.println("POI Alerts all values " + currentSettings.getPOIAlertCategories());
```

* * *

### CopilotMgr.updatePOICategoriesDisplayStatus

| Overview |  |
| --- | --- |
| Description | This API should be used to select the POI categories displayed on the map, for instance, Restaurant, or Gas/Fuel, etc. This has the same function as the tick boxes present on the Currently Displayed POIs screen available through the CoPilot UI. This API should be used in conjunction with UIMgr.setPOIDisplaySetting to manage when these POI categories are displayed. Please note when using this API all POIs are defaulted to be displayed on the map. As a result, the first call to CoPilot needs to include the categories that you wish to hide. Within POICategory, isDisplayedOnMap can be used to identify the categories that are being shown on the map to determine those which you wish to hide. This can be returned via CopilotMgr.getPOICategories. |
| Supported on Android Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik |

**Syntax**

### Java

```java
static void updatePOICategoriesDisplayStatus(List<POICategory> categories)
```

**Parameters**

List<POICategory - a list of POICategories that is going to be updated

**Sample Code**

### Java

```java
 // Hide a POI Category in CoPilot UI
List<POICategory> poiCates = CopilotMgr.getPOICategories();
List<POICategory> poiCatesToUpdate = new List<POICategory>();
POICategory cat = poiCates.get(0);
cat.setDisplayOnMap(false);
poiCatesToUpdate.add(cat);
CopilotMgr.updatePOICategoriesDisplayStatus(poiCatesToUpdate);
```

* * *

### POICategory

| Overview |  |
| --- | --- |
| Description | Object representing a POI category in CoPilot. Examples of POI categories would be Restaurant, Gas/Fuel, Hotel & Accommodation etc. |
| Supported on **Android** Since Version | 10.9 |
| Type | Object |
| Package | com.alk.cpik |

**Methods**

| Method Name | Return Type | Description |
| --- | --- | --- |
| getID() | `int` | Integer ID for the POI category. This is needed for CopilotMgr.searchPOIsNearLocation and CopilotMgr.searchPOIsAlongRoute |
| getName() | `String` | String description of the POI category |
| isDisplayedOnMap() | `boolean` | Indicate this POI category is displaying in CoPilot map or not |
| setDisplayOnMap(boolean) | `void` | Set this POI category to display or hide in CoPilot map |

* * *

### CopilotMgr.integrateCustomPOIs

| **Overview** |  |
| --- | --- |
| Description | This API is used to draw custom places of interest (POIs) on the map. POIs are grouped into sets and each set is described using the JSON format shown below. You can display POIs on the map using CoPilot’s default icons for each POI category or by adding your own custom icons in the `icon` field. |
| Supported on **Android** Since Version | 10.9 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik |

**JSON Example**

```json
[
  {
    "Name": "my set name",
    "Persist": false,
    "Replace": true,
    "Categories": [
      {
        "Name": "Custom Fuel",
        "MaxZoomLevel": 4,
        "Icon": "fuel", //The default CoPilot icon for fuel
        "Options": 21
      },
      {
        "Name": "Custom Restaurant",
        "MaxZoomLevel": 4,
        "Icon": "restaurant", //The default CoPilot icon for restaurant
        "Options": 21
      }
    ],
    "Places": [
      {
        "Address": {
          "StreetAddress": "14807 Crain Hwy",
          "City": "Clinton",
          "Zip": "20735",
          "State": "MD",
          "County": null
        },
        "Coords": {
          "Lat": "38.6825",
          "Lon": "-76.87278"
        },
        "PlaceName": "My Restaurant",
        "CategoryName": "Custom Restaurant",
        "Phone": ""
      },
      {
        "Address": {
          "StreetAddress": "1720 Route 309",
          "City": "Coopersburg",
          "Zip": "18036",
          "State": "PA",
          "County": null
        },
        "Coords": {
          "Lat": "40.50306",
          "Lon": "-75.38667"
        },
        "PlaceName": "My Fuel Stop",
        "CategoryName": "Custom Fuel",
        "Info": "",
        "Phone": ""
      }
    ]
  }
]
```

**JSON Field Explanation**

The JSON schema is defined below. All fields not marked as Optional are required.

-   **Set** *(array)*
    -   **Name** *(string)* - The unique set name; not visible anywhere in CoPilot, used for organizational purposes.
    -   **Persist** *(bool)* - Whether the place set and all its data will be serialized to disk and persist through a restart of the CoPilot application. Setting this to false will keep the set in-memory only, and significantly improve the performance of this API by eliminating disk I/O.
    -   **Replace** (bool) - Whether an existing set with this name will be replaced (all places will be deleted before adding the new places) or whether the new places will be appended to the current set.
    -   **Deleted** *(bool)* Will delete a current set with the same name.
    -   **Categories** *(array)*
        -   **Name** *(string)* The name of the POI category. Visible in CoPilot in the POI Search dialog as long as at least one place mapped to this category exists on the device.
        -   **Icon** *(string; optional)* The name of the POI category icon that will be displayed. To use a custom icon, import the image into the *Region/Save* folder and add the prefix “usr\_” to the value in the `icon` field. For example: To use an icon named `coolcustom.png`, the icon field should be `"Icon": "usr_coolcustom"`. Alternatively, you can leave this field blank and CoPilot will search for user-provided images within the *Region/Save* folder, looking for an icon name that matches the category name.
        -   **MaxZoomLevel** *(integer)* The maximum zoom level that POIs of this category will be visible on the map. Range is 0 (zoomed in to a very small portion of the map) to 7 (zoomed out to a much larger portion of the map.)
        -   **Options** *(integer)* Bitwise OR of three possible values. Use 21 to enable all options.
            -   1 - Display on Map
            -   4 - Searchable Whether this category appears in the POI search dialog
            -   16 - Alertable Whether this category appears in the POI alert settings
    -   **Places** *(array)*
        -   **Address** *(object)* Displayed when viewing the POI
        -   **StreetAddress** *(string; optional; 128 char max)*
        -   **City** *(string; optional; 128 char max)*
        -   **Zip** *(string; optional; 16 char max)*
        -   **State** *(string; optional; 4 char max)* State (US) or Country (EU) abbreviation
        -   **County** *(string; optional; 64 char max)*
        -   **Coords** *(object)* Used to draw the POI on the map, and when routing to the POI
        -   **Lat** *(string)* decimal degrees, positive for North, negative for South
        -   **Lon** *(string)* decimal degrees, positive for East, negative for West
    -   **CategoryName** *(string)* Assigns this POI to a category (category name must exist in the category array described above for this set).
    -   **PlaceName** *(string; 128 char max)*; Displayed when viewing the POI.
    -   **Phone** *(string; optional; 64 char max)* Displayed when viewing the POI.

**Syntax**

### Java

```java
static PoiIntegrationResult integrateCustomPOIs(String poiJSON)
```

### Objective C

```objective-c
+(enum PoiIntegrationResult ) integrateCustomPOIs:(NSString*)poiJSON
```

**Parameters**

String - A string in JSON format with custom POI information

**Return Value**

PoiIntegrationResult

**Sample Code**

### Java

```java
String poiJSON = “your custom poi json string”;
PoiIntegrationResult res = CopilotMgr.integrateCustomPOIs(poiJSON );
```

### Objective C

```objective-c
NSString *poiJSON = @“your custom poi json string”;
enum PoiIntegrationResult res = [CopilotMgr integrateCustomPOIs:poiJSON]
```

* * *

#### PoiIntegrationResult

| **Overview** |  |
| --- | --- |
| Description | This Enum is the return value of CopilotMgr.integrateCustomPOIs which provides the result of the API call |
| Supported on **Android** Since Version | 10.9 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik |

**Values**

| Values | Description |
| --- | --- |
| SUCCESS | POIs integration is successful |
| JSON\_PARSE\_ERROR | Cannot parse the JSON. The JSON is invalid |
| INVALID\_POI\_JSON | The JSON is not in a valid format for the integration of POIs, please review the format detailed within CopilotMgr.integrateCustomPOIs |
| UNKNOWN\_ERROR | Unknown Error, please contact ALK support |

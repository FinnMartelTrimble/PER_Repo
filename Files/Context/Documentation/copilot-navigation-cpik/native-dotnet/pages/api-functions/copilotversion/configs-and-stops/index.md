---
title: "CoPilotMgr - Configs and Stops (CPIK Libraries)"
source_url: "https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/configs-and-stops/"
section: "native-dotnet"
fetched_at: "2026-11-03T23:33:12.063Z"
---

# CoPilotMgr - Configs and Stops (CPIK Libraries)

## CopilotVersion

| **Overview** |  |
| --- | --- |
| Description | A class containing information about the version of CoPilot and map data that is currently loaded on a device. This includes software version, map data version, year and quarter. |
| Supported on **Android** Since Version | 9.6.0.821 |
| Type | Class |
| Package | com.alk.cpik |

**Methods**

| Method Name | Return Type | Description |
| --- | --- | --- |
| getAppVersion() | `string` | Returns the CoPilot application version. |
| getDataVersion() | `string` | Returns the CoPilot map data version. |
| getDataYear() | `Int` | Returns the year of the map data version. |
| getDataQuarter() | `Int` | Returns the quarter of the map data version. |

**Sample Code**

### Java

```java
// Print out information about a CopilotVersion.
try {
    CopilotVersion currVersion = CopilotMgr.getVersionInfo();
    System.out.println("Application version: " + currVersion.getAppVersion());
    System.out.println("Map data version: " + currVersion.getDataVersion());
    System.out.println("Map data year: " + String.valueOf(currVersion.getDataYear()));
    System.out.println("Map data quarter: " + String.valueOf(currVersion.getDataQuarter()));
} catch(CopilotException e) {
    System.out.println("Exception! : " + e.toString());
}
```

* * *

### CopilotVersion.getAppVersion

| Overview |  |
| --- | --- |
| Description | Returns the CoPilot application version currently installed on the device. |
| Supported Since CoPilot Version | 9.6.0.867 |
| Supported in following Platforms | Android |
| Type | Method |
| Package | com.alk.cpik |

**Syntax**

### Java

```java
String getAppVersion()
```

**Return Value**

String object containing the application version.

**Sample Code**

### Java

```java
// Print out CopilotVersion application version.
try {
  CopilotVersion currVersion = CopilotMgr.getVersionInfo();
  System.out.println("Application version: " + currVersion.getAppVersion());
} catch (CopilotException e) {
  System.out.println("Exception! : " + e.toString());
}
```

* * *

### CopilotVersion.getDataVersion

| **Overview** |  |
| --- | --- |
| Description | Returns the CoPilot map data version that is downloaded on the device. |
| Supported Since Version | 9.6.0.867 |
| Platforms Supported | Android |
| Type | Method |
| Package | com.alk.cpik |

**Syntax**

### Java

```java
String getDataVersion()
```

**Return Value**

String object containing the map data version.

**Sample Code**

### Java

```java
try {
  CopilotVersion currVersion = CopilotMgr.getVersionInfo();
  System.out.println("Application version: " + currVersion.getDataVersion());
} catch (CopilotException e) {
  System.out.println("Exception! : " + e.toString());
}
```

* * *

### CopilotVersion.getDataYear

| **Overview** |  |
| --- | --- |
| Description | Returns an integer representing the year of the map data version that is currently in use on the device (e.g. 2014). |
| Supported Since Version | 9.6.0.867 |
| Platforms Supported | Android |
| Type | Method |
| Package | com.alk.cpik |

**Syntax**

### Java

```java
int getDataYear()
```

**Return Value**

Integer value of the year of the map data version.

**Sample Code**

### Java

```java
// Print out CopilotVersion map data year.
try {
  CopilotVersion currVersion = CopilotMgr.getVersionInfo();
  System.out.println("Map data year: " + String.valueOf(currVersion.getDataYear()));
}catch(CopilotException e){
  System.out.println("Exception! : " + e.toString());
}
```

* * *

### CopilotVersion.getDataQuarter

| **Overview** |  |
| --- | --- |
| Description | Returns an integer representing the quarter that the map data version was released (1, 2, 3, or 4). |
| Supported Since Version | 9.6.0.867 |
| Platforms Supported | Android |
| Type | Method |
| Package | com.alk.cpik |

**Syntax**

### Java

```java
Int getDataQuarter()
```

**Return Value**

Integer value of the quarter of the map data version.

**Sample Code**

### Java

```java
// Print out CopilotVersion map data year.
try {
  CopilotVersion currVersion = CopilotMgr.getVersionInfo();
  System.out.println("Map data quarter: " + String.valueOf(currVersion.getDataQuarter()));
}catch(CopilotException e){
  System.out.println("Exception! : " + e.toString());
}
```

*Related APIs*

-   [CopilotVersion.getAppVersion()](#copilotversiongetappversion)
-   [CopilotVersion.getDataVersion()](#copilotversiongetdataversion)
-   [CopilotVersion.getDataYear()](#copilotversiongetdatayear)

* * *

### CopilotMgr.setConfigurationSetting

| **Overview** |  |
| --- | --- |
| Description | Applies a setting specified by the given [ConfigurationSetting](#configurationsetting) object. |
| Supported on **Android** Since Version | 9.6.0. |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik |

*Syntax*

### Java

```java
void setConfigurationSetting(ConfigurationSetting configurationSetting)
```

### Objective C

```objective-c
+(void)setConfigurationSetting: (ConfigurationSetting*) configurationSetting;
```

**Parameters**

configurationSetting - The ConfigurationSetting to apply in CoPilot.

**Sample Code**

### Java

```java
try {
  ConfigurationSetting settingToSet = ConfigurationSetting.*create*(ConfigurationSetting.FLOW_TRAFFIC_AVAILABILITY, ConfigurationSetting.FLOW_TRAFFIC_ENABLED);
  CopilotMgr.setConfigurationSetting(settingToSet);
  System.out.println("ConfigurationSetting is completed.");
} catch (ConfigurationSetting.ConfigurationException configCreationException) {
  System.out.println("Exception thrown while creating configuration: " + configCreationException.toString());
}
```

*Related APIs*

-   [CopilotMgr.isActive()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-xamarin/api-functions/copilotversion/copilot-settings/#copilotmgrisactive)
-   [CopilotMgr.getConfigurationSetting()](#copilotmgrgetconfigurationsetting)

* * *

### CopilotMgr.getConfigurationSetting

| **Overview** |  |
| --- | --- |
| Description | Get the current settings for the given configuration. |
| Supported on **Android** Since Version | 9.6.0. |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik |

**Syntax**

### Java

```java
ConfigurationSetting getConfigurationSetting(String configuration) throws ConfigurationSetting.ConfigurationException
```

### Objective C

```objective-c
+(ConfigurationSetting*)getConfigurationSetting: (NSString *)configuration withError: (NSError*)error
```

**Parameters**

configuration - The configuration name for which to retrieve the current settings.

**Return Value**

[ConfigurationSetting](#configurationsetting) object representing the current setting for the given configuration.

**Sample Code**

### Java

```java
try {
  ConfigurationSetting configSetting = CopilotMgr.getConfigurationSetting(ConfigurationSetting.FLOW_TRAFFIC_AVAILABILITY);
  if (configSetting.getBooleanValue())
    System.out.println("Flow traffic is enabled");
  else
    System.out.println("Flow traffic is not enabled");
} catch (ConfigurationSetting.ConfigurationException configCreationException) {
  System.out.println("Exception thrown while getting configuration: " + configCreationException.toString());
}
```

*Related APIs*

[CopilotMgr.isActive()](../copilot-settings/index.md#copilotmgrisactive) [CopilotMgr.setConfigurationSetting()](../copilot-settings/index.md#copilotmgrsetpoialertsettings)

* * *

### MotionLockSpeedThreshold

| **Overview** |  |
| --- | --- |
| Description | An enum of the possible values for the driving speed required to activate Motion Lock, which locks the navigation map when the vehicle is in motion. This is a required parameter for the [setMotionLockSpeedThreshold](../copilot-settings/index.md#copilotmgrsetmotionlockspeedthreshold) method. |
| Supported on **Android** Since Version | 9.6.0. |
| Type | Enum |
| Package | com.alk.cpik |

*Values*

| Value | Description |
| --- | --- |
| LEVEL\_NOT\_SET | The threshold is not set. |
| NO\_SPEED | Motion Lock is controlled by the integrated application. Once set and enabled, Motion Lock functionality will be enabled when static. The widget within the UI will also be disabled and only API calls can update the Motion Lock functionality. |
| LEVEL\_1 | Motion Lock enables at 5 mph. |
| LEVEL\_2 | Motion Lock enables at 10 mph. |
| LEVEL\_3 | Motion Lock enables at 15 mph. |
| LEVEL\_4 | Motion Lock enables at 20 mph. |

* * *

### MotionLockSpeedThreshold

| **Overview** |  |
| --- | --- |
| Description | An enum of the possible values for the driving speed required to activate Motion Lock, which locks the navigation map when the vehicle is in motion. This is a required parameter for the [setMotionLockSpeedThreshold](../copilot-settings/index.md#copilotmgrsetmotionlockspeedthreshold) method. |
| Supported on **iOS** Since Version | 10.9 |
| Type | Enum |
| Package | com.alk.cpik |

*Values*

| Value | Description |
| --- | --- |
| CP\_LEVEL\_NOT\_SET | The threshold is not set. |
| CP\_LEVEL\_1 | Motion Lock enables at 5 mph. |
| CP\_LEVEL\_2 | Motion Lock enables at 10 mph. |
| CP\_LEVEL\_3 | Motion Lock enables at 15 mph. |
| CP\_LEVEL\_4 | Motion Lock enables at 20 mph. |

* * *

### GeocodingError.PlaceError

| **Overview** |  |
| --- | --- |
| Description | An enum of the place error codes when geocoding a stop. Place errors deal with the city/state/postal code portion of the address. |
| Supported on **Android** Since Version | 9.6.0.821 |
| Type | Enum |
| Package | com.alk.cpik |

*Values*

| Value | Description |
| --- | --- |
| INVALID | Invalid error code. |
| PLACE\_PARSE\_NOTOKEN | Input place is empty |
| PLACE\_PARSE\_STATEONLY | Input is missing a city and/or postal code, only has a state |
| PLACE\_PARSE\_BADZIP | Postal code in an unknown format |
| PLACE\_CALC\_BADSTATE | State is in a bad format or not found in region |
| PLACE\_CALC\_BADZIP | Postal code is in a bad format or not found in region |
| PLACE\_CALC\_BADCITY | City is in a bad format or is not found in region |
| PLACE\_CALC\_STATEZIP | Postal code not found in input state |
| PLACE\_CALC\_CITYZIP | Postal code not found in input city |
| PLACE\_CALC\_NOEXACT | Exact match of city name not found |
| PLACE\_CALC\_NOZIPS | No postal code found for city, state |
| PLACE\_CALC\_NOGRIDS | No addresses found for input place |
| PLACE\_CALC\_POBOXNOADDR | Input has a P.O. Box postal code but no address. |
| PLACE\_CALC\_DIFFADDRLATLONG | Input latitude/longitude is far from input address. |
| PLACE\_CALC\_BADSPLC | Input SPLC is bad or not found in region. SPLC (Standard Point Location Code) is a 9-digit geographical code used in North America |

* * *

### GeocodingError.AddressError

| **Overview** |  |
| --- | --- |
| Description | An enum of address error codes when geocoding a stop. These error codes relate to the address position of the input. |
| Supported on **Android** Since Version | 9.6.0.821 |
| Type | Enum |
| Package | com.alk.cpik |

*Values*

| Value | Description |
| --- | --- |
| INVALID | Invalid error code. |
| ADDR\_PARSE\_NOTOKEN | Input address is empty. |
| ADDR\_PARSE\_NONUM | Input does not contain a house or building number. |
| ADDR\_PARSE\_NONAME | Input does not contain a street name. |
| ADDR\_CALC\_MULTOK | Multiple best matches for input. |
| ADDR\_CALC\_NAMEMATCH | No match found for input street name. |
| ADDR\_CALC\_NAMESPELL\_1 | Input street name spelling differs slightly from match. |
| ADDR\_CALC\_NAMESPELL\_2 | Input street name spelling differs somewhat from match. |
| ADDR\_CALC\_NAMESPELL\_3 | Input street name spelling differs significantly from match. |
| ADDR\_CALC\_NAMESPELL | Input street name spelling differs from match. |
| ADDR\_CALC\_ZIPMATCH | Postal code differs from match. |
| ADDR\_CALC\_ZIPCENT | Location is postal code centroid. |
| ADDR\_CALC\_AFXPARITY | Street name prefix/suffix differs from match. |
| ADDR\_CALC\_AFXNOINPUT | Input does not contain a street name prefix/suffix but match does. |
| ADDR\_CALC\_AFXNODATA | Input includes a street name prefix/suffix but name does not. |
| ADDR\_CALC\_AFXNOMATCH | Input street name prefix/suffix differed from match. |
| ADDR\_CALC\_AFXBAD | Multiple errors regarding street name prefix/suffix. |
| ADDR\_CALC\_NUMPAR | Side of street is uncertain in location returned. |
| ADDR\_CALC\_NUMUNKNOWN | Location along street returned is uncertain. |
| ADDR\_CALC\_NUMRANGE | Location along street is approximate. |
| ADDR\_CALC\_TYPBAD | Input street type differs from match. |

* * *

### TruckDimensions

| **Overview** |  |
| --- | --- |
| Description | An object representing the length, width, height and weight of a truck, used for setting a truck routing profile. |
| Supported on **Android** Since Version | 9.6.0.821 |
| Deprecated on **Android** in Version | 10.9 |
| Platforms Supported | Android, Linux |
| Type | Object |
| Package | com.alk.cpik |

**Constructor**

TruckDimensions(int lengthInches, int widthInches, int heightInches, int weightPounds, int nAxles)

**Fields**

| Field Name | Type | Units |
| --- | --- | --- |
| lengthInInches | int | Inches |
| widthInInches | int | Inches |
| heightInInches | int | Inches |
| weightInPounds | int | Pounds |
| numAxles | int | Count |
| maxWeightPerAxleGroupInPounds | Int | Pounds |

**Sample Code**

### Java

```java
// Set a truck that is 30' long, 8' wide, 12' high, and 26,500 lbs
TruckDimensions dim = new TruckDimensions(360, 96, 144, 26500, 2);

// Set a truck that is 53' long, 8.5' wide, 13.5' tall, and 80,000 lbs
TruckDimensions dim = new TruckDimensions(636, 102, 162, 80000, 5);
```

* * *

### POICategory

| **Overview** |  |
| --- | --- |
| Description | An object representing a POI category in CoPilot. Examples of POI categories would be food, airports, hotels, etc. |
| Supported Since Version | 9.6.4. |
| Platforms Supported | Android, Linux |
| Type | Object |
| Package | com.alk.cpik |

**Methods**

| Method Name | Return Type | Description |
| --- | --- | --- |
| getID() | `Int` | Integer ID for the POI category. This is needed for **CopilotMgr.searchPOIsNearLocation** and **CopilotMgr.searchPOIsAlongRoute.** |
| getName() | `string` | String description of the POI category. |

#### POI Category IDs

| Category Name | Category ID |
| --- | --- |
| Vehicle Dealership & Repair | 5006 |
| Truck Services | 48 |
| Truck Repair | 70 |
| Sport & Entertainment | 5004 |
| Retail | 42 |
| Restaurant | 41 |
| Recent Destination | 91 |
| Parking & Rest Area | 34 |
| Miscellaneous | 31 |
| Medical & Emergency | 5002 |
| Hotel & Accommodation | 5008 |
| Gas Station | 22 |
| Favorite | 90 |
| Company Places | 1803 |
| Commercial & Industrial | 60 |
| Bank & ATM | 5001 |
| Alternate Fuel | 4003 |
| Airport & Transportation | 5005 |

**Hooks and Callbacks**

Hooks and Callbacks related to POIs can be found below.

| LicenseListener |  |
| --- | --- |
| onPOISearchResults |  |
| onPOIAlert |  |

* * *

### POISearchResult

| **Overview** |  |
| --- | --- |
| Description | An object representing a result of a point of interest (POI) search. |
| Supported on **Android** Since Version | 9.6.4. |
| Type | Object |
| Package | com.alk.cpik |

**Methods**

| Method Name | Return Type | Description |
| --- | --- | --- |
| getCategoryID() | `Int` | Integer ID for the POI category. |
| getName() | `string` | String description of the POI name. |
| getDistanceAway() | `double` | The distance the POI is from the current location. This distance will be in either miles or kilometers, depending on CoPilot’s unit setting. |
| getPhoneNumber() | `string` | The phone number of the POI. |
| getMisc() | `string` | Miscellaneous information about the POI. |
| getStop() | `Stop` | A Stop representing the location of the POI |

* * *

### POISettings.POIAlertLocation

| **Overview** |  |
| --- | --- |
| Description | An enum of alerts for (points or interest) POIs on the route or near the route. |
| Supported on **Android** Since Version | 9.6.4. |
| Type | Enum |
| Package | com.alk.cpik |

*Values*

| Value | Description |
| --- | --- |
| ON\_ROUTE | Alert of POIs on the route. |
| NEAR\_ROUTE | Alert of POIs near the route. |

* * *

### POISettings.POIAlertDistance

| **Overview** |  |
| --- | --- |
| Description | An enum of how soon CoPilot will issue a point of interest (POI) alert. This is the distance away from the current location at which POI alerts will begin. |
| Supported on **Android** Since Version | 9.6.4. |
| Type | Enum |
| Package | com.alk.cpik |

*Values*

| Value | Description |
| --- | --- |
| TWOTENTHS\_MILE | Alert of POIs 2/10ths of a mile away. |
| HALF\_MILE | Alert of POIs ½ mile away. |
| ONE\_MILE | Alert of POIs 1 mile away. |
| THREE\_MILES | Alert of POIs 3 miles away. |
| TEN\_MILES | Alert of POIs 10 miles away. |
| TWENTYFIVE\_MILES | Alert of POIs 25 miles away. |
| HALF\_KILOMETER | Alert of POIs ½ km away. |
| ONE\_KILOMETER | Alert of POIs 1 km away. |
| TWO\_KILOMETERS | Alert of POIs 2 km away. |
| FIVE\_KILOMETERS | Alert of POIs 5 km away. |
| SIXTEEN\_KILOMETERS | Alert of POIs 16 km away. |
| FORTY\_KILOMETERS | Alert of POIs 40 km away. |

* * *

### POIAlert

| **Overview** |  |
| --- | --- |
| Description | An object representing a point of interest (POI) alert. |
| Supported on **Android** Since Version | 9.6.4. |
| Type | Object |
| Package | com.alk.cpik |

**Methods**

| Method Name | Return Type | Description |
| --- | --- | --- |
| getDistanceOffRoute() | `double` | The distance the POI is off of the route, in miles/km depending on CoPilot’s unit setting. |
| getDistanceToDestination() | `double` | The distance the POI is away from the destination, in miles/km depending on CoPilot’s unit setting. |
| getDescription() | `String` | A string description of the POI. |
| getCategoryID() | `Int` | The category ID representing the category to which this POI belongs. |
| getDistanceFromCurrent() | `double` | The distance the POI is away from the current location, in miles/km depending on CoPilot’s unit setting. |
| getLon() | `double` | The longitude of the POI. |
| getLat() | `double` | The latitude of the POI. |
| getHeading() | `long` | The heading of the POI. |

* * *

### POISettings

| Overview |  |
| --- | --- |
| Description | An object representing POI alert settings in CoPilot. The only fields that will be set are the fields whose corresponding method is called on. If the set for a particular field is not called, that field will remain unchanged after a [CopilotMgr.setPOIAlertSettings()](../copilot-settings/index.md#copilotmgrsetpoialertsettings) call. |
| Supported on **Android** Since Version | 9.6.4. |
| Type | Object |
| Package | com.alk.cpik |

**Methods**

| Method Name | Parameter | Return | Description |
| --- | --- | --- | --- |
| setPOIAlertEnabled | Boolean | `Void` | Sets whether or not POI alerts should be enabled. |
| setPOIAlertLocation | POIAlertLocation | `Void` | Sets whether or not to alert of POIs near route or on route. |
| setPOIAlertDistance | POIAlertDistance | `Void` | Sets the distance away for which to alert of POIs. |
| setPOIAlertCategories | List | `Void` | Sets which POI categories to alert. |
| getPOIAlertEnabled() | none | `Boolean` | Returns whether or not POI alerts should be enabled. |
| getPOIAlertLocation() | None | `POIAlertLocation` | Returns whether or not to alert of POIs near route or on route. |
| getPOIAlertDistance() | None | `POIAlertDistance` | Returns the distance away for which to alert of POIs. |
| getPOIAlertCategories() | None | `List<POICategory>` | Returns which POI categories to alert. |
| willPOIAlertEnabledBeSet() | None | `Boolean` | Returns whether or not alert enabled will be changed if **CopilotMgr.setPOIAlertSettings** is called with this object. |
| willPOIAlertLocationBeSet() | None | `Boolean` | Returns whether or not alert location will be changed if **CopilotMgr.setPOIAlertSettings** is called with this object. |
| willPOIAlertDistanceBeSet() | None | `Boolean` | Returns whether or not alert distance will be changed if **CopilotMgr.setPOIAlertSettings** is called with this object. |
| willPOIAlertCategoriesBeSet() | None | `Boolean` | Returns whether or not alert categories will be changed if **CopilotMgr.setPOIAlertSettings** is called with this object. |

* * *

## ConfigurationSetting

| Overview |  |
| --- | --- |
| Description | An object representing a configuration setting. Only certain configurations can be set or retrieved using this object. The configuration value must be created using the create method and passed in an accepted configuration name and valid value for that configuration. The below table provides explanations of the three create methods, and the table of valid values. |
| Supported on **Android** Since Version | 9.6.0. |
| Supported on **iOS** Since Version | 10.9 |
| Type | Object |
| Package | com.alk.cpik |

**Methods**

| Method Name | Parameter 1 | Parameter 2 | Return | Description |
| --- | --- | --- | --- | --- |
| Static create | *String config* | Int value | ConfigurationSetting | Creates a ConfigurationSetting with an int value. Will throw an exception if the value is invalid for the config, or if the config is not valid. |
| Static create | *String config* | Boolean value | ConfigurationSetting | Creates a ConfigurationSetting with a boolean value. Will throw an exception if the value is invalid for the config, or if the config is not valid. |
| Static create | *String config* | String value | ConfigurationSetting | Creates a ConfigurationSetting with a string value. Will throw an exception if the value is invalid for the config, or if the config is not valid. |
| getBooleanValue() | *None* |  | `Boolean` | Returns the boolean value associated with this configuration. If a boolean value is not associated with this configuration, will return null. |
| getIntegerValue() | *None* |  | Integer | Returns the integer value associated with this configuration. If an integer value is not associated with this configuration, will return null. |
| getStringValue() | *None* |  | String | Returns the string value associated with this configuration. If a string value is not associated with this configuration, will return null. |

## Configuration Settings

The following tables document configuration settings available through the Product.cfg/User.cfg files and accessible via the CPIK libraries API.

#### Settings

| Product.cfg/User.cfg Section Header | Product.cfg/User.cfg Name | Type | CPIK libraries Config Name and Description |
| --- | --- | --- | --- |
| FlowTraffic | FlowTrafficEnabled | `Bool` | FLOW\_TRAFFIC\_AVAILABILITY Whether or not traffic is enabled |
| FlowTraffic | DisplayTrafficBar | `Bool` | TRAFFIC\_BAR\_VISIBILITY Whether or not to show the traffic bar |
| FlowTraffic | EnableClosure `Available in CoPilot 10.27.0.2909 and Later` | `Bool` | When set to **1**, CoPilot retrieves information about major traffic closures, whether or not your devices are licensed for live traffic. CoPilot then avoids any closures when it calculates a route. This setting is **not necessary** if you are licensed for traffic and it is enabled. |
| FlowTraffic | ShowClosureAlertPopup `Available in CoPilot 10.28.2.406 and Later` | `Bool` | When set to **0**, CoPilot will not display a pop-up message that alerts the driver to a detour caused by a road closure. The pop-up message is on by default (a setting of **1**). |
| Application | PlayWelcome | `Bool` | PLAY\_WELCOME Whether or not to play the welcome greeting when starting CoPilot. SayWelcome must also be on. |
| Application | AllowEditTrip `Available in CoPilot 10.26.1.300 and Later` | `Bool` | Not available via CPIK API call. This setting allows you to prohibit drivers from editing trips that were sent to CoPilot via API or URL launch. This setting is 1 (trips can be edited) by default. It does not affect routes manually entered by a driver into CoPilot. Also, it will not affect RouteSync integrated routes, as those prevent drivers from editing a trip by default. |
| POI | ShowCustomPlacesOnly `Available in CoPilot 10.26.1.300 and Later` | `Bool` | Not available via CPIK API call. This allows you to limit the POIs available to add as stops in the **Find Location** screen to only your company’s custom places. Default is 0, show all places. |
| POI | DisplayPOICategoriesOnMap `Available in CoPilot 10.28.2.166 and Later` | `String` | Determines which category IDs to display on the map. By default, this configuration is set to “-1”, which means that the config is disabled, and CoPilot uses the categories set in the UI. When this configuration is set, the driver can still view the active selections in the UI, but will not be able to change them. The format of the configuration is to list the Category IDs, separated by semicolon. |
| POI | AlertPOICategories `Available in CoPilot 10.28.2.166 and Later` | `String` | Determines which category IDs to alert the driver while driving. By default, this configuration is set to “-1”, which means that the config is disabled, and CoPilot uses the categories set in the UI. When this configuration is set, the driver can still view the active selections in the UI, but will not be able to change them. The format of the configuration is to list the Category IDs, separated by semicolon. |
| Speech | VerboseSpeech | `Int` | VERBOSE\_SPEECH Whether or not to speak the full road name |
| Speech | SpeakCalculatingRoute | `Bool` | SPEAK\_CALCULATING\_ROUTE Speak calculating route |
| Traffic | TruckSelectFastestTrafficDuration `Available in CoPilot 10.28.2.264 and Later` | `Bool` | Sets whether CoPilot selects the route with the lowest traffic-based estimated time of travel (ETT) as the preferred route. By default (0-false), CoPilot gives preference to the primary practical route, whether or not it has the lowest traffic-based ETT. (The preferred route displays in the CoPilot UI as a blue route line.) |
| User Settings | PopupAutoCloseTime `Available in CoPilot 10.26.1.517 and Later` | `Int` | Sets how long pop-up messages are displayed in CoPilot before they automatically close without the driver tapping OK. You can set it to any length in seconds between 1 and 15. The default value (-1), leaves the closing time unchanged. The default time varies by pop-up if this value is not set. |
| User Settings | ChevronDisplaySetting | `Int` | CHEVRON\_DISPLAY The information displayed below the chevron |
| User Settings | InfobarRightSideIndex | `Int` | INFO\_BAR\_RIGHT The information to show in the right side info bar |
| User Settings | InfobarLeftSideIndex | `Int` | INFO\_BAR\_LEFT The information to show in the left side info bar |
| User Settings | SayWelcome | `Bool` | SAY\_WELCOME Whether or not to play the welcome greeting when starting CoPilot. PlayWelcome must also be on. |
| User Settings | ShowArrivalPopup | `Bool` | SHOW\_ARRIVAL\_POPUP Show a popup when arriving at your destination |
| User Settings | ApproachingStopDistHundredths | `Int` | APPROACHING\_STOP\_DIST\_HUNDREDTHS The distance at which to change the phrase “Arriving” to “Arrived” |
| User Settings | RouteSyncEnabled | `Bool` | ROUTE\_SYNC\_AVAILABILITY Whether or not routesync is enabled |
| User Settings | AllowEnableCompliance | `Bool` | ALLOW\_ENABLE\_COMPLIANCE Turn on route compliance |
| User Settings | WifiFilterType `Available in CoPilot 10.26.1.187 and Later` | `Int` | WIFI\_FILTER\_TYPE Choose a Wi-Fi SSID filter type for filtering out SSIDs that are not allowed to download map data. Only one filter type can be active at a time. 0 - WIFI\_FILTER\_NOT\_CONFIGURED - No Wi-Fi filtering. 1- WIFI\_FILTER\_HOTSPOT\_TOKEN - SSIDs listed will not be allowed to download maps (*Default*). 2 - WIFI\_FILTER\_ALLOWLIST\_TOKEN - Only SSIDs listed will be allowed to download maps. |
| User Settings | WifiHotSpotToken | `String` | WIFI\_HOTSPOT\_TOKEN An SSID token name or names for which to block map downloads. The string can be semicolon delimited to support multiple SSIDs. To enable this config, `WIFI_FILTER_TYPE` must be set to `WIFI_FILTER_HOTSPOT_TOKEN`. **Note:** We reserve the string value **“unknown ssid”**. Do not use that value for this config or CoPilot will not download map data. |
| User Settings | WifiAllowListToken `Available in CoPilot 10.26.1.187 and Later` | `String` | WIFI\_ALLOWLIST\_TOKEN An SSID token name or names for which to allow map downloads. The string can be semicolon delimited to support multiple SSIDs. To enable the config, `WIFI_FILTER_TYPE` must be set to `WIFI_FILTER_ALLOWLIST_TOKEN`. **Note:** We reserve the string value **“unknown ssid”**. Do not use that value for this config or CoPilot will not download map data. |
| User Settings | RoutingSideStreetMileCostX1000 | `Int` | ROUTING\_SIDE\_STREET\_MILE\_X1000 The cost to apply for side of street routing. See values in below table. |
| User Settings | ShowCompliancePopup `Deprecated in CoPilot 10.19.3.48` | `Bool` | SHOW\_COMPLIANCE\_POPUP Whether or not to show the compliance popup. |
| User Settings | EditAcctSettings | `Bool` | EDIT\_ACCOUNT\_SETTINGS Whether or not to display the Account IDs dialog. |
| User Settings | DisplayStopNameStyle | `Int` | DISPLAY\_STOP\_NAME\_STYLE How to display the stop name. Possible displays are name only - 1, address only - 2, or all information - 0 (Default). |
| User Settings | ShowStopSide | `Bool` | STOP\_SIDE\_DISPLAY Whether or not to display the stop side. |
| User Settings | EnableTurnAlert | `Int` | ENABLE\_TURN\_ALERT Provides alerts ahead of navigation turn instructions |
| User Settings | EraseTripOnExit | `Bool` | Set to 1 to have CoPilot clear the active trip when the user closes the app. |
| User Settings | SideOfStreetMatchType `Available in CoPilot 10.9.0.1180 and Later` | `Int` | SIDE\_OF\_STREET\_MATCH\_TYPE Determines whether to use the side of street provided by the address or by the latitude/longitude coordinates in the event that [they return conflicting information](https://developer.trimblemaps.com/copilot-navigation/feature-guide/advanced-features/side-of-street-routing/#side-of-street-tiebreak-configuration). |
| User Settings | [NavMessageDisplay](https://developer.trimblemaps.com/copilot-navigation/feature-guide/operating-features/navigation-view-improvements/#custom-navigation-banner) `Available in CoPilot 10.9.0.1180 and Later` | `Int` | NAV\_MESSAGE\_DISPLAY Sets the type of banner to include at the top of all navigation views. (Default is no banner.) |
| User Settings | AvoidCountry `Available in CoPilot 10.28.2.142 and Later` | `String` | A comma-separated list of ISO2 codes for countries that should be avoided when generating a route. |
| User Settings | AvoidState `Available in CoPilot 10.28.2.142 and Later` | `String` | A comma-separated list of ISO2 codes for states that should be avoided when generating a route. |
| User Settings | FavorCountry `Available in CoPilot 10.28.2.142 and Later` | `String` | A comma-separated list of ISO2 codes for countries that should be favored when generating a route. |
| User Settings | FavorState `Available in CoPilot 10.28.2.142 and Later` | `String` | A comma-separated list of ISO2 codes for states that should be favored when generating a route. |
| Fleet Portal | DriverID | `String` | DRIVER\_ID Driver identification |
| Fleet Portal | DeviceID | `String` | DEVICE\_ID Device identification |
| Fleet Portal | PartnerID | `String` | PARTNER\_ID Partner identification |
| Fleet Portal | PostToFleetPortal | `Bool` | POST\_TO\_FLEET\_PORTAL Whether or not to post to fleet portal |
| SpeedAlerts | EnableAdvancedAlerts | `Bool` | ENABLE\_ADVANCED\_ALERTS Enable advanced speed alerts |
| TruckWarnings | DrivexactEnabled | `Bool` | DRIVEXACT\_ALERTS Whether or not DrivExact alerts are enabled. |
| Graphics | UseCustomDPI `Deprecated in CoPilot 10.9.0.1049   Use [getDPI](./index.md#copilotstartupparamsgetdpi)` | `Bool` | USE\_CUSTOM\_DPI Whether or not to use custom DPI |
| Graphics | CustomDPI `Deprecated in CoPilot 10.9.0.1049   Use [getDPI](./index.md#copilotstartupparamsgetdpi)` | `Int` | CUSTOM\_DPI The value of custom DPI |
| GPS | NumExtrapolationPts | `Int` | NUM\_EXTRA\_POLATION\_PTS The number of extrapolation points |
| GPS | SpeakArrivedAtDestinationInstr | `Int` | SPEAK\_ARRIVED\_AT\_DESTINATION\_INSTR The value of speak arrived at destination |
| GPS | Frequency | `Int` | GPS\_FREQUENCY Change to -1 for GPS logging |
| GPS | Messages | `Int` | GPS\_MESSAGED Change for 255 GPS logging |
| GPSInfo | LogGPSTracks | `bool` | LOG\_GPS\_TRACKS Enable GPS logging |
| DataRequestManager | NotificationInterval | `Int` | NOTIFICATION\_INTERVAL The interval, in MB, at which notifications of download progress will be sent via the onMapdataUpdate callback |
| DataRequestManager | DownloadDataOnSDCard `Available in CoPilot 10.14.0.425 and Later` | `Bool` | DOWNLOAD\_DATA\_ON\_SD\_CARD When enabled, map data will be downloaded onto the device’s SD card. This setting will also prompt CoPilot to display “Processing” and “CoPilot is Ready!” messages during the download process. |
| Download | ResumeOnStartup | `Bool` | RESUME\_DOWNLOAD\_ON\_STARTUP Whether or not to resume partially complete map downloads on startup |
| Download | WiFiOnly | `Int` | MAP\_DOWNLOADS\_WIFI\_ONLY Setting to restrict map downloads to only take place over Wi-Fi. ***Note: This setting does not apply to Windows laptop versions of CoPilot, which cannot detect if a device is connected to the internet via Wi-Fi or a cellular network.*** |
| Optimization | UniqueClusterStrictness | `Int` | UNIQUE\_CLUSTER\_STRICTNESS Sets strictness for unique clustering within Optimization |
| HttpProxy | Port | `Int` | HTTP\_PROXY\_PORT Sets the port number of the http proxy setting. User can choose any port number to set. |
| HttpProxy | Host | `String` | HTTP\_PROXY\_HOST Sets the host IP address for the http proxy setting. |
| HttpProxy | UserName | `String` | HTTP\_PROXY\_USERNAME Sets the Username for the http proxy setting. Username will appear in the user.cfg file in the encrypted format. |
| HttpProxy | Password | `String` | HTTP\_PROXY\_PASSWORD Sets the password for the http proxy setting. Password will appear in the user.cfg file in the encrypted format. |
| HttpProxy | BypassProxyForCellularConnections `Available in CoPilot 10.28.2.174 and Later` | `Bool` | Sets whether CoPilot can bypass a company’s internet proxy settings while the device is connected to a cellular network. Set to `1` to bypass; `0` is the default setting. |
| MapDataDownloadPackage | MapDataNotificationInterval | `Int` | MAP\_DATA\_NOTIFICATION\_INTERVAL Sets the interval, in MB, at which download progress notifications will be sent via the [onMapdataUpdate](../../../hooks-and-callbacks/index.md#mapdatalistener) callback if the map download is initiated through the **My Maps** **screen**. |
| CellDataUsage | DisableCellUsagePrompt | `Bool` | Sets whether CoPilot prompts the user to select whether cellular data should be enabled for features that require data downloads, including map updates and traffic information. The prompt is shown by default, which is a “false” (0) value for this setting. |
| SingleSearchUI | ForceOfflineSearchWizard `Available in CoPilot 10.27.0.2909 and Later` | `Bool` | The default setting is **0**, which enables (online) single search. Switching it to **1** reverts to (offline) classic search. |
| Features | ChevronOneTouchToggle `Available in CoPilot 10.28.2.142 and Later` | `Bool` | Gives the driver the ability to tap the chevron that displays the truck’s location to toggle the information displayed below it. The toggle is off by default. Set this config to **1** to add the toggle. |
| Features | ChevronOneTouchToggleValue `Available in CoPilot 10.28.2.142 and Later` | `Int` | Sets what is displayed below the chevron when the driver taps it. The default value is `2` (Destination), but it can be set to [any of 10 values available for `ChevronDisplaySetting`.](https://developer.trimblemaps.com/copilot-navigation/feature-guide/operating-features/navigation-view-improvements/#custom-navigation-banner:~:text=the%20following%20values.-,display%20information,-Config%20Value) |
| Tooltip | Enabled `Available in CoPilot 11.3.0.2012 and Later` | `Bool` | Whether to display tooltips on map tap. |
| Map | EnableBuildingHighlight `Available in CoPilot 11.3.0.2012 and Later` | `Bool` | Whether to highlight buildings on map tap. |
| Map | MapLibreDisableDefaultPOIs `Available in CoPilot 11.3.0.2012 and Later` | `Bool` | MAPLIBRE\_DISABLE\_DEFAULT\_POIS Hide map display of all POIs except custom places. |
| SingleSearchClient | UsePointAddress `Available in CoPilot 11.3.0.2012 and Later` | `Bool` | Return point addresses in single search JSON response for improved accuracy. |

#### CPIK libraries string values

| Configuration Name | Description | Configuration Values |
| --- | --- | --- |
| SHOW\_3D\_BUILDINGS `Available in CoPilot 11.3.0.2012 and Later` | Turn on or off 3D building display. First available in CoPilot 11.3.0.2012 | SHOW\_3D\_BUILDINGS\_ENABLED, SHOW\_3D\_BUILDINGS\_DISABLED |
| WIFI\_FILTER\_TYPE `Available in CoPilot 10.26.1.187 and Later` | A Wi-Fi SSID filter type to filter out SSIDs that are not allowed to download map data. Only one filter type can be active at a time. | WIFI\_FILTER\_NOT\_CONFIGURED - No Wi-Fi filtering WIFI\_FILTER\_HOTSPOT\_TOKEN - SSIDs listed will not be allowed to download maps (*Default*). WIFI\_FILTER\_ALLOWLIST\_TOKEN - Only SSIDs listed will be allowed to download maps. |
| WIFI\_HOTSPOT\_TOKEN | An SSID token name or names for which to block map downloads. The string can be semicolon delimited to support multiple SSIDs. To enable this config, `WIFI_FILTER_TYPE` must be set to `WIFI_FILTER_HOTSPOT_TOKEN`. **Note:** We reserve the string value **“unknown ssid”**. Do not use that value for this config or CoPilot will not download map data. | A string with the token name or names. |
| WIFI\_ALLOWLIST\_TOKEN `Available in CoPilot 10.26.1.187 and Later` | An SSID token name or names for which to allow map downloads. The string can be semicolon delimited to support multiple SSIDs. To enable the config, `WIFI_FILTER_TYPE` must be set to `WIFI_FILTER_ALLOWLIST_TOKEN`. **Note:** We reserve the string value **“unknown ssid”**. Do not use that value for this config or CoPilot will not download map data. | A string with the token name or names. |
| SIDE\_OF\_STREET\_MATCH\_TYPE `Available in CoPilot 10.9.0.1180 and Later` | Determines whether to use the side of street provided by the address or by the latitude/longitude coordinates in the event that [they return conflicting information](https://developer.trimblemaps.com/copilot-navigation/feature-guide/advanced-features/side-of-street-routing/#side-of-street-tiebreak-configuration). | REQUIRE\_ADDRESS\_AND\_LAT\_LON\_MATCH PREFER\_ADDRESS PREFER\_LAT\_LON |
| FLOW\_TRAFFIC\_AVAILABILITY | Whether or not the traffic service is enabled on the device. | FLOW\_TRAFFIC\_ENABLED FLOW\_TRAFFIC\_DISABLED |
| TRAFFIC\_BAR\_VISIBILITY | Whether or not to show the traffic bar. | TRAFFIC\_BAR\_SHOW TRAFFIC\_BAR\_HIDE |
| PLAY\_WELCOME | Whether or not to play the welcome greeting when starting CoPilot. SAY\_WELCOME must also be on. | PLAY\_WELCOME\_TRUE DO\_NOT\_PLAY\_WELCOME |
| SAY\_WELCOME | Whether or not to play the welcome greeting when starting CoPilot. PLAY\_WELCOME must also be on. | SAY\_WELCOME\_TRUE DO\_NOT\_SAY\_WELCOME |
| SPEAK\_CALCULATING\_ROUTE | Whether to speak calculating route. | SPEAK\_CALCULATING\_ROUTE\_TRUE DO\_NOT\_SPEAK\_CALCULATING\_ROUTE |
| CHEVRON\_DISPLAY | The information displayed below the chevron. | CHEVRON\_DISPLAY\_NONE CHEVRON\_DISPLAY\_CURRENT\_ROAD CHEVRON\_DISPLAY\_DESTINATION CHEVRON\_DISPLAY\_NEAREST\_TOWN CHEVRON\_DISPLAY\_HEADING CHEVRON\_DISPLAY\_LAT\_LON CHEVRON\_DISPLAY\_NAME\_ADDRESS CHEVRON\_DISPLAY\_NAME\_ADDRESS CHEVRON\_DISPLAY\_NAME\_ZIPCODE CHEVRON\_DISPLAY\_INSIGHTSTOP\_NOTE CHEVRON\_DISPLAY\_INSIGHTSTOP\_CUSTOM |
| INFO\_BAR\_LEFT | The information to show in the left side info bar. | INFO\_BAR\_DISPLAY\_ELEVATION INFO\_BAR\_DISPLAY\_CURRENT\_TIME INFO\_BAR\_DISPLAY\_ETT INFO\_BAR\_DISPLAY\_HEADING INFO\_BAR\_DISPLAY\_SPEED INFO\_BAR\_DISPLAY\_ETA INFO\_BAR\_DISPLAY\_DISTANCE |
| INFO\_BAR\_RIGHT | The information to show in the right side info bar. | INFO\_BAR\_DISPLAY\_ELEVATION INFO\_BAR\_DISPLAY\_CURRENT\_TIME INFO\_BAR\_DISPLAY\_ETT INFO\_BAR\_DISPLAY\_HEADING INFO\_BAR\_DISPLAY\_SPEED INFO\_BAR\_DISPLAY\_ETA INFO\_BAR\_DISPLAY\_DISTANCE |
| SHOW\_ARRIVAL\_POPUP | Whether to show a popup when arriving at your destination. | SHOW\_ARRIVAL\_POPUP\_TRUE DO\_NOT\_SHOW\_ARRIVAL\_POPUP |
| ALLOW\_ENABLE\_COMPLIANCE | Whether to turn on route compliance. | ENABLE\_COMPLIANCE\_TRUE ENABLE\_COMPLIANCE\_FALSE |
| POST\_TO\_FLEET\_PORTAL | Whether or not CoPilot should communicate with Account Manager (formerly FleetPortal). | POST\_TO\_FLEET\_PORTAL\_TRUE POST\_TO\_FLEET\_PORTAL\_FALSE |
| ENABLE\_ADVANCED\_ALERTS | Whether to enable advanced speed alerts. | ENABLE\_ADVANCE\_ALERTS DISABLE\_ADVANCE\_ALERTS |
| ROUTING\_SIDE\_STREET\_MILE\_X100 | The cost to apply for [side of street routing](https://developer.trimblemaps.com/copilot-navigation/feature-guide/advanced-features/side-of-street-routing/#routing). | SIDEOFSTREET\_OFF SIDEOFSTREET\_MINIMAL SIDEOFSTREET\_MODERATE SIDEOFSTREET\_AVERAGE SIDEOFSTREET\_STRICT SIDEOFSTREET\_ADHERE SIDEOFSTREET\_STRONGADHERE |
| EDIT\_ACCOUNT\_SETTINGS | Whether or not to display the Account IDs dialog. | EDIT\_ACCOUNT\_SETTINGS\_ENABLE EDIT\_ACCOUNT\_SETTINGS\_DISABLE |
| DRIVEXACT\_ALERTS | Whether or not DriveExact alerts are enabled. | DRIVEXACT\_ALERTS\_ENABLE DRIVEXACT\_ALERTS\_DISABLE |
| DISPLAY\_STOP\_NAME\_STYLE | How to display the stop name. | STOP\_DISPLAY\_ALL\_INFORMATION STOP\_DISPLAY\_NAME\_ONLY STOP\_DISPLAY\_ADDRESS\_ONLY |
| STOP\_SIDE\_DISPLAY | Whether or not to display the stop side. | SHOW\_STOP\_SIDE HIDE\_STOP\_SIDE |
| RESUME\_DOWNLOAD\_ON\_STARTUP | Whether or not to resume partially complete map downloads on startup. | RESUME DO\_NOT\_RESUME |
| ENABLE\_TURN\_ALERT | Whether or not to provide alerts ahead of navigation turn instructions. | TURN\_ALERT\_ENABLED TURN\_ALERT\_DISABLED |
| MAP\_DOWNLOADS\_WIFI\_ONLY | Whether or not map downloads should be restricted to only take place over Wi-Fi | WIFI\_ONLY ALL\_CONNECTIONS\_ALLOWED |
| UNIQUE\_CLUSTER\_STRICTNESS | Sets strictness for unique clustering within Optimization. | UNIQUE\_CLUSTER\_OFF UNIQUE\_CLUSTER\_ON UNIQUE\_CLUSTER\_ONLY |
| [NAV\_MESSAGE\_DISPLAY](https://developer.trimblemaps.com/copilot-navigation/feature-guide/operating-features/navigation-view-improvements/#custom-navigation-banner) `Available in CoPilot 10.9.0.1180 and Later` | Sets the type of banner to include at the top of all navigation views. (Default is no banner.) | NAV\_MESSAGE\_DISPLAY\_NONE NAV\_MESSAGE\_DISPLAY\_CURRENT\_ROAD NAV\_MESSAGE\_DISPLAY\_DESTINATION NAV\_MESSAGE\_DISPLAY\_NEAREST\_TOWN NAV\_MESSAGE\_DISPLAY\_HEADING NAV\_MESSAGE\_DISPLAY\_LAT\_LON NAV\_MESSAGE\_DISPLAY\_NAME\_ADDRESS NAV\_MESSAGE\_DISPLAY\_NAME\_ZIPCODE NAV\_MESSAGE\_DISPLAY\_INSIGHTSTOP\_NOTE NAV\_MESSAGE\_DISPLAY\_INSIGHTSTOP\_CUSTOM NAV\_MESSAGE\_DISPLAY\_CUSTOM\_MESSAGE |
| ALTERNATE\_ROUTES\_ALLOWED | Set to DO\_NOT\_ALLOW\_ALTERNATE\_ROUTES if you do not want CoPilot to suggest any alternate routes to the driver when it plans a route. (For example, if you want CoPilot to match a route planned in the back office.) **Default is allow.** If you are licensed for ActiveTraffic, CoPilot will still provide detours to avoid heavy traffic if the traffic ahead is causing a significant delay of more than 10 minutes AND CoPilot finds an alternate route that is quicker. | ALLOW\_ALTERNATE\_ROUTES DO\_NOT\_ALLOW\_ALTERNATE\_ROUTES |
| SHOW\_COMPLIANCE\_POPUP `Deprecated in CoPilot 10.19.3.48` | Whether or not to show the compliance popup. | SHOW\_COMPLIANCE\_POPUP\_ENABLED SHOW\_COMPLIANCE\_POPUP\_DISABLED |
| EXTERNAL\_TRIP\_ID `Available in CoPilot 10.28.2.142 and Later` | Your own unique identifier for trips passed into CoPilot. That ID can then be used to help you better identify trips when reviewing them for safety and route compliance in RouteReporter. **Important**: You must call `RouteMgr.removeAllStops()` prior to setting EXTERNAL\_TRIP\_ID, which is then followed by the trip that should be integrated via API. | A string with the external ID. |

**Sample Code**

### Java

```java
try { // Create a Boolean configuration
  ConfigurationSetting boolConfig = ConfigurationSetting.create( ConfigurationSetting.FLOW_TRAFFIC_AVAILABILITY, ConfigurationSetting.FLOW_TRAFFIC_ENABLED);
  // Create an Integer configuration
  ConfigurationSetting intConfig = ConfigurationSetting.create( ConfigurationSetting.CHEVRON_DISPLAY, ConfigurationSetting.CHEVRON_DISPLAY_LAT_LON);
  // Create a String configuration
  ConfigurationSetting stringConfig = ConfigurationSetting.create( ConfigurationSetting.DRIVER_ID, "TestID");
  // Get the boolean value of a configuration
  System.out.println("Bool value for config: " + String.valueOf(boolConfig.getBooleanValue()));
  // Get the int value of a configuration
  System.out.println("Int value for config: " + String.valueOf(intConfig.getIntegerValue()));
  // Get the String value of a configuration
  System.out.println("String value for config: " + String.valueOf(stringConfig.getStringValue()));
} catch (ConfigurationSetting.ConfigurationException configCreationException) {
  System.out.println("Exception thrown while creating configuration: " + configCreationException.toString());
}
```

## Sample Code with External ID

```java
try {
  RouteMgr.removeAllStops();
} catch (CopilotException e) {
  e.printStackTrace();
}

ConfigurationSetting config = null;
try {
  config = ConfigurationSetting.create(ConfigurationSetting.EXTERNAL_TRIP_ID, "CPIK_StartingTrip");
} catch (ConfigurationSetting.ConfigurationException e) {
  e.printStackTrace();
}
CopilotMgr.setConfigurationSetting(config);

// Integrating a new trip with no trip preview
StopList stopList = new StopList();
RouteEnums.AddStopPurpose purpose = RouteEnums.AddStopPurpose.NEW_TRIP;
RouteEnums.RoutePreviewMode prevMode = RouteEnums.RoutePreviewMode.NO_PREVIEW;

Stop stop0;
StopBuilder stopbuilder0 = StopBuilder.fromLatLon(new Coordinate(40.361329, -74.59957));
stopbuilder0.setName("Trimble Maps");

Stop stop1;
StopBuilder stopBuilder1 = StopBuilder.fromLatLon(new Coordinate(40.435886, -74.507074));
stopBuilder1.setName("Costco Wholesale #1174");

Stop stop2;
StopBuilder stopBuilder2 = StopBuilder.fromLatLon(new Coordinate(40.556923, -74.263196));
stopBuilder2.setName("Grover Cleveland Service Plaza, I-95 North");

Stop stop3;
StopBuilder stopBuilder3 = StopBuilder.fromLatLon(new Coordinate(40.729399, -74.007169));
stopBuilder3.setName("395 Hudson Street, New York NY");

try {
  stop0 = stopbuilder0.geocode(GeocodeSearchType.BEST_MATCH).get(0);
  stop1 = stopBuilder1.geocode(GeocodeSearchType.BEST_MATCH).get(0);
  stop2 = stopBuilder2.geocode(GeocodeSearchType.BEST_MATCH).get(0);
  stop3 = stopBuilder3.geocode(GeocodeSearchType.BEST_MATCH).get(0);

  stopList.add(stop0);
  stopList.add(stop1);
  stopList.add(stop2);
  stopList.add(stop3);

} catch (GeocodingException e) {
  e.printStackTrace();
}

try {
  RouteMgr.addStops(purpose, stopList, prevMode);
} catch (RouteException e) {
  e.printStackTrace();
} catch (CopilotException e) {
  e.printStackTrace();
}
```

* * *

### ConfigurationSetting.ConfigurationException

| Overview |  |
| --- | --- |
| Description | Thrown if [ConfigurationSetting](#configurationsetting).create is called with an invalid config, or an invalid value for that config. |
| Supported on **Android** Since Version | 9.6.0. |
| Supported on **iOS** Since Version | 10.9 |
| Type | Object |
| Package | com.alk.cpik |

**Methods**

| Method Name | Parameter | Return | Description |
| --- | --- | --- | --- |
| getConfigurationError | *None* | [ConfigurationException.ConfigurationError](#configurationsettingconfigurationexceptionconfigurationerror) | A description of why the creation of the ConfigurationSetting failed. |

* * *

### ConfigurationSetting.ConfigurationException.ConfigurationError

| Overview |  |
| --- | --- |
| Description | An enum of error codes explaining why the creation of a [ConfigurationSetting](#configurationsetting) failed. |
| Supported on **Android** Since Version | 9.6.0. |
| Supported on **iOS** Since Version | Android, Linux |
| Type | Enum |
| Package | com.alk.cpik |

**Values**

| Value | Description |
| --- | --- |
| INVALID\_CONFIGURATION | The configuration is not valid. |
| INVALID\_SETTING\_FOR\_CONFIGURATION | The configuration is valid, but the value is not valid for that configuration. |

* * *

## CopilotStartupParams

| Overview |  |
| --- | --- |
| Description | Functions that can be overridden at CoPilot startup. |
| Supported on **Android** Since Version | 9.6.0. |
| Type | Class |
| Package | com.alk.cpik |

**Methods**

| Method Name | Return Type |
| --- | --- |
| useTabletLayout | `boolean` |
| getDPI | integer |

* * *

### CopilotStartupParams.useTabletLayout

| Overview |  |
| --- | --- |
| Description | An overridable method that can be implemented to determine if CoPilot should use a tablet layout for its views. |
| Supported on **Android** Since Version | 9.6.0. |
| Type | Method |
| Package | com.alk.cpik |

**Syntax**

### Java

```java
Boolean useTabletLayout
```

**Return Value**

boolean

**Sample Code**

### Java

```java
private CopilotStartupParams mStartupParams = new CopilotStartupParams() {
    @Override
    // This returns true when app is running on large screen device
    protected boolean useTabletLayout() {
        boolean xlarge = ((getApplicationContext().getResources().getConfiguration().screenLayout & Configuration.SCREENLAYOUT_SIZE_MASK) == Configuration.SCREENLAYOUT_SIZE_XLARGE);

        boolean large = ((getApplicationContext().getResources().getConfiguration().screenLayout & Configuration.SCREENLAYOUT_SIZE_MASK) == Configuration.SCREENLAYOUT_SIZE_LARGE);

        return (xlarge || large);
    }
}
```

* * *

### CopilotStartupParams.getDPI

| Overview |  |
| --- | --- |
| Description | An overridable method to set the dots per inch (DPI) value for the resolution of CoPilot on a device. |
| Supported on **Android** Since Version | 10.9.0.1049 |
| Type | Method |
| Package | com.alk.cpik |

**Syntax**

### Java

```java
int getDPI()
```

**Return Value**

integer

**Sample Code**

### Java

```java
private CopilotStartupParams mStartupParams = new CopilotStartupParams() {
    @Override
    // Returns the DPI value to use
    protected int getDPI() {
        // This would be the default DPI value CoPilot would use
        int defaultValueForDevice = super.getDPI();
        // Optionally, a multiplier can be applied here, or a custom value can be returned on a per device model basis.
        double multiplier = 1.0;
        return (int)(defaultValueForDevice * multiplier);
    }
}
```

* * *

## StopBuilder

| **Overview** |  |
| --- | --- |
| Description | Builds stops using some of the optional parameters for creating stops. |
| Supported on **Android** Since Version | 9.6.0.821 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Class |
| Package | com.alk.cpik |

*Methods*

| Method Name | Return Type | Description |
| --- | --- | --- |
| fromLatLon(Coordinate) | `StopBuilder` | Static method to create a StopBuilder from a latitude / longitude combination. |
| fromCountryAndPostalCode(String, String) | `StopBuilder` | Static method to create a StopBuilder from a country and postal code combination. |
| fromCityAndState (String, String) | `StopBuilder` | Static method to create a StopBuilder from a city and state combination. |
| setLatLong (Coordinate) | `StopBuilder` | Sets lat/long information for the stop to be created. |
| setPostalCode (String) | `StopBuilder` | Sets postal code for the stop to be created. |
| setStreetAddress (String) | `StopBuilder` | Sets street address for the stop to be created. |
| setCity (String) | `StopBuilder` | Sets city for the stop to be created. |
| setState (String) | `StopBuilder` | Sets state for the stop to be created. |
| setCountry(String) | `StopBuilder` | Sets country for the stop to be created. |
| setName(String) | `StopBuilder` | Sets optional name for the stop to be created. |
| setCounty(String) | `StopBuilder` | Sets optional county for the stop to be created. |
| setDestinationFlag(boolean) | `StopBuilder` | Sets optional flag to designate whether this stop is to be a waypoint. |
| setStopNumber(int) | `StopBuilder` | Sets the stop number for the trip. |
| geocode([GeocodeSearchType](#geocodesearchtype)) | `StopList` | Geocodes the address and returns the list of stops. |
| setGeocodeType([GeocodeType](#geocodetype)) | None | Sets the way CoPilot will geocode a stop depending on whether the stop is entered as an address, latitude/longitude coordinates, or both. |
| setID(String) | `StopBuilder` | Sets a custom ID for the stop. `First available in CoPilot 10.9` |
| setNote(String) | `StopBuilder` | Sets a custom note against the stop that will be shown on the stop details screen within the CoPilot UI. `First available in CoPilot 10.9` |
| setEarliestArrivalTime(ArrivalTimeWindowInfo) | `StopBuilder` | Sets the Earliest acceptable Arrival Time when the stop can be reached. If no date is given, the current date will be used. Requires Additional License. (Optional, but if used setLatestArrivalTime and setPlannedDuration need to be used also.) `First available in CoPilot 10.9` |
| setLatestArrivalTime(ArrivalTimeWindowInfo) | `StopBuilder` | Sets the Latest Arrival Time for Time Window the stop should be reached. If no date is given, the current date will be used. Requires Additional License. `First available in CoPilot 10.9` |
| setPlannedDuration(int) | `StopBuilder` | Sets the planned duration for the stop. This should reflect all the non-driving (dwell) time at the destination. Requires Additional License. `First available in CoPilot 10.9` |
| setSideOfStreetAdherence(StopSideAdherenceLevel) | `StopBuilder` | Sets Side of Street Adherence for the stop. `First available in CoPilot 10.9` |
| setCustomFields(HashMap<String,String> customFields) | `StopBuilder` | Sets Custom Field for the stop that is used when providing a custom chevron display to the driver. Please note, to use this field the configuration setting for custom chevron display must also be set. This field should never be used to add a unique identifier to the stop, setID can be used for this purpose. Further details on the configuration setting which must be set can be found within [ConfigurationSettings](https://developer.trimblemaps.com/copilot-navigation/feature-guide/operating-features/configuration-options/#configuration-settings). `First available in CoPilot 10.9` |
| setIcon | `string` | Sets stop icon image. The name of the image should be passed. Image of the matching name must be saved within CoPilot. `First available in CoPilot 10.9` |
| getNearbyStreets | `string` | Returns list of nearby streets relative to the coordinates passed to CoPilot, returned as StreetSearchResult |
| StreetSearchResult | `string` | Provides list of nearby streets relative to the coordinates passed to CoPilot via getNearbyStreets. |

**Notes**

To build a waypoint rather than a stop, call the setDestinationFlag() method with a **false** parameter. (Stops are the default.) Waypoints are locations added only to guide the route along desired roads. CoPilot will tell drivers to stop at a stop or to drive through a waypoint.

**Sample Code**

### Java

```java
//StopBuilder to add stops
{
  try {
    double latitude = 40.367709;
    double longitude = -74.655784;
    // Construct a stop from coordinates
    StopBuilder latLonStop = StopBuilder.fromLatLon(new Coordinate(latitude, longitude))
      .setName("Trimble Maps");
    Stop sampleStopA = latLonStop.geocode(GeocodeSearchType.BEST_MATCH).get(0);

    // Construct a stop from city and state
    StopBuilder cityState = StopBuilder.fromCityAndState("Princeton", "NJ")
      .setName("Princeton NJ Stop");
    Stop sampleStopC = cityState.geocode(GeocodeSearchType.BEST_MATCH).get(0);

    // Construct a stop from country and postal code
    StopBuilder countryPostalCode = StopBuilder.fromCountryAndPostalCode("United States", "08540")
      .setName("Princeton NJ");
    StopList sampleStopList = countryPostalCode.geocode(GeocodeSearchType.MULTI_MATCH);

    //add the created stops
    RouteMgr.addStop(RouteEnums.AddStopPurpose.NEW_CURRENT_DESTINATION,
      sampleStopA, false);
    RouteMgr.addStop(RouteEnums.AddStopPurpose.AFTER_FINAL_DESTINATION,
      sampleStopC, false);

    // adding the stops list
    RouteMgr.addStops(RouteEnums.AddStopPurpose.NEW_TRIP,
      sampleStopList, false);

  } catch (CopilotException \| RouteException \| GeocodingException e) {
    System.out.println("Exception! : " + e.toString());
  }
}

// StopBuilder with v10.9 enhanced fields

StopBuilder latLonStop = StopBuilder.fromLatLon(new Coordinate(40.368420, -74.655036));
ArrivalTimeWindowInfo startWindow = new ArrivalTimeWindowInfo(22, 5, 2018, 780);
ArrivalTimeWindowInfo endWindow = new ArrivalTimeWindowInfo(22, 5, 2018, 840);
latLonStop.setEarliestArrivalTime(startWindow);
latLonStop.setLatestArrivalTime(endWindow);
latLonStop.setPlannedDurationMinutes(12);
latLonStop.setSideOfStreetAdherence(StopSideAdherenceLevel.MODERATE);
latLonStop.setID("This is ID");
latLonStop.setStopNumber(1);
latLonStop.setNote("This is note");
HashMap<String,String> customFields = new HashMap<String,String>();
customFields.put("CUSTOMCHEVRONDISPLAY", "This is custom chevron message");
latLonStop.setCustomFields(customFields);
latLonStop.setIcon("myStopIcon");
try {
  Stop sampleStopA = latLonStop.setName("Trimble Maps").geocode(GeocodeSearchType.BEST_MATCH).get(0);
} catch (GeocodingException e)
{
  e.printStackTrace();
}
```

* * *

## Stop

| **Overview** |  |
| --- | --- |
| Description | The Stop object provides data related to a specific location. CoPilot uses this information to geocode an address and add it as a stop on a route. Depending on the information provided, CoPilot will endeavor to populate as much of the remaining information about the stop as possible. Stop objects have many optional parameters and should be created via a [StopBuilder](#stopbuilder) object. |
| Supported on **Android** Since Version | 9.6.0.821 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Class |
| Package | com.alk.cpik |

*Methods*

| Method Name | Return Type | Description |
| --- | --- | --- |
| isDestination() | `Boolean` | Returns true if the stop is a destination. |
| getName() | `string` | Gets the name of the object. |
| getAddress() | `string` | Gets the address of the object. |
| getCity() | `string` | Gets the city in which the object resides. |
| getState() | `string` | Gets the state in which the object resides. |
| getCountry() | `string` | Gets the country in which the object resides. |
| getCounty() | `string` | Gets the county in which the object resides. |
| getZip() | `string` | Gets the postal code in which the object resides. |
| getCoordinate() | `Coordinate` | Gets the coordinate object. |
| getID() | `string` | Gets the Stop ID for the the stop object.This is an optional field. `First available in CoPilot 10.9` |
| getNote() | `string` | Gets the note associated with the stop object. This is an optional field. `First available in CoPilot 10.9` |
| getEarliestArrivalTime() | `ArrivalTimeWindowInfo` | Gets the optional early time for the time window where a stop should be reached. `First available in CoPilot 10.9` |
| getLatestArrivalTime() | `ArrivalTimeWindowInfo` | Gets the latest time for the time window where a stop should be reached. This is an optional field. `First available in CoPilot 10.9` |
| getPlannedDurationMinutes() | `Int` | Gets the expected Dwell/Wait time that is added to a stop. This is an optional field. `First available in CoPilot 10.9` |
| getStopNumber() | `Int` | Gets the stop number set via the API. By default this will be 0 for all stops and -1 for current location. |
| getSideOfStreet() | `StopSide` | Gets the side of the street that the stop is on. `First available in CoPilot 10.9` |
| getSideOfStreetAdherence() | `StopSideAdherenceLevel` | Gets the side of street adherence level that the routing uses to calculate its route to this stop. `First available in CoPilot 10.9` |
| getETA() | `string` | Gets the current ETA for this stop. `First available in CoPilot 10.9` |
| getCustomFields() | `Hashmap<String,String>` | Gets a Hashmap of the optional custom fields for this stop. `First available in CoPilot 10.9` |
| getIcon() | `string` | Get the stop icon image name for the stop object. `First available in CoPilot 10.9` |
| getTimeZoneOffset() | `Int` | Get time zone offset for the stop object. `First available in CoPilot 10.9` |

**Example Output**

-   Name: `myStop`
-   Address: `Hallenstraat 19`
-   City: `Brussels`
-   State:
-   Zip: `1000`
-   Country: `BE`
-   Waypoint: `false`
-   Location:
    -   Coordinates:`50.85N, 4.35E`
-   ID: `This is id`
-   Note: `This is a note`
-   Earliest Arrival Time:`5/22/2018:13:0`
-   Latest Arrival Time: `5/22/2018:14:0`
-   Delivery Status:`EARLY`
-   Planned Duration:`12`
-   Stop Number: `1`
-   TimeZoneOffset:`240`
-   Side Of Street:`UNKNOWN`
-   Side Of Street Adherence:`MODERATE`
-   Advanced ETA:`2018-05-31T14:32:20-04:00`
-   Icon:`myStopIcon`
-   Custom Field : `(CUSTOMCHEVRONDISPLAY:chevronmessage)`
-   Vehicle Restricted: `False`

* * *

### stop.isVehicleRestricted

| Overview |  |
| --- | --- |
| Description | Returns true if the stop is mapped to a Vehicle Restricted Road (only allows pedestrians or bicycles). If this is true, CoPilot will route to closest road that allows vehicles. |
| Supported on **Android** Since Version | 10.14 |
| Supported on **iOS** Since Version | 10.14 |
| Type | Method |
| Package | com.alk.cpik |

**Syntax**

### Java

```java
stop.isVehicleRestricted();
```

**Parameters**

None

**Return Values**

Boolean

**Sample Code**

### Java

```java
If (stop.isVehicleRestricted())
{
StringBuilder result = new StringBuilder();
result.append(“Vehicle restricted: “ + String.valueOf(stop.isVehicleRestricted());
}
```

* * *

### StopBuilder.getNearbyStreets

| Overview |  |
| --- | --- |
| Description | This API will return a list of nearby streets relative to the coordinates passed to CoPilot. All nearby street names within the configurable distance, set as a maximum of 1 mile, will be returned. The number of streets returned can be set up to a maximum of 10. Streets will be returned sorted in order of distance. |
| Supported on **Android** Since Version | 10.9 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik.stopbuilder |

**Syntax**

### Java

```java
public List<StreetSearchResult> getNearbyStreets(double distanceThreshold, int maxResults) throws GeocodingException
```

### Objective C

```objective-c
(NSArray*) getNearbyStreets:(double) distanceThreshold withMaxResults:(int) maxResults withError:(NSError* __autoreleasing*) error;
```

**Parameters**

| Parameter | Description |
| --- | --- |
| distance | Maximum distance to return street names from, maximum distance of 1 mile. |
| maxResults | Number of results to be returned. Maximum of 10. |

**Return Value**

Street Name - String
Distance - double

**Sample Code**

### Java

```java
StopBuilder sb = StopBuilder.fromLatLon(new Coordinate(39.874412, -75.242413));
List<StopBuilder.StreetSearchResult> resultList = sb.getNearbyStreets(1.0, 10);
```

### Objective C

```objective-c
StopBuilder *stopBuilder1 = [[StopBuilder alloc] initWithLatLon:[[Coordinate alloc] initWithLatLon:29.135773 withLon:-81.142704]];
NSArray *nearby = [stopBuilder1 getNearbyStreets:1.0 withMaxResults:5 withError:nil];
```

* * *

### StopBuilder.StreetSearchResult

| **Overview** |  |
| --- | --- |
| Description | This API will return a list of nearby streets relative to the coordinates passed to CoPilot. All nearby street names within the configurable distance, set as a maximum of 1 mile will be returned. The number of streets returned can be limited within the request which will be returned sorted in order of distance. |
| Supported on **Android** Since Version | 10.9 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik.stopbuilder |

**Syntax**

### Java

```java
public List<StreetSearchResult> getNearbyStreets(double distanceThreshold, int maxResults) throws GeocodingException
```

### Objective C

```objective-c
-(NSArray*) getNearbyStreets:(double) distanceThreshold withMaxResults:(int) maxResults withError:(NSError* __autoreleasing*) error;
```

**Parameters**

| Parameter | Description |
| --- | --- |
| distanceThreshold | Maximum distance to return street names from, maximum distance of 1 mile. |
| maxResults | Number of results to be returned |

**Return Value**

Street Name - String
Distance - double

**Sample Code**

### Java

```java
StopBuilder sb = StopBuilder.fromLatLon(new Coordinate(39.874412, -75.242413));
List<StopBuilder.StreetSearchResult> resultList = sb.getNearbyStreets(1.0, 10);
```

### Objective C

```objective-c
StopBuilder *stopBuilder1 = [[StopBuilder alloc] initWithLatLon:[[Coordinate alloc] initWithLatLon:29.135773 withLon:-81.142704]];
NSArray *nearby = [stopBuilder1 getNearbyStreets:1.0 withMaxResults:5 withError:nil];
```

* * *

### GeocodeSearchType

| Overview |  |
| --- | --- |
| Description | An enum that allows different types of geocoding. Geocoding attempts to match user input with actual locations in the CoPilot map database. |
| Supported on **Android** Since Version | 9.6.0.1000 |
| Type | Enum |
| Package | com.alk.cpik |

**Values**

| Value | Description |
| --- | --- |
| EXACT\_MATCH\_ONLY | Return only one stop. Will only return a stop that is an exact match to the input. |
| MULTI\_MATCH | Will return a list of stops which are closest to the given information. |
| BEST\_MATCH | Returns the best match geocoded stop from the given information. |

* * *

### GeocodeType

| Overview |  |
| --- | --- |
| Description | An enum for the ways CoPilot will geocode a stop depending on whether the stop is entered as an address, latitude/longitude coordinates, or both. |
| Supported on **Android** Since Version | 10.19.4.348 |
| Type | Enum |
| Package | com.alk.cpik |

**Values**

| Value | Description |
| --- | --- |
| DEFAULT | If a user provides **an address only**, CoPilot will geocode the address (latitude/longitude coordinates will be generated). CoPilot will navigate to the closest road link to the coordinates and display the address entered. If a user provides **latitude/longitude coordinates only**, CoPilot will reverse geocode the coordinates (an address will be generated). CoPilot will navigate to the closest road link to the coordinates and display the geocoded address. If a user provides **both an address and coordinates**, CoPilot will: -   Geocode the address and compare the air distance between the geocoded address coordinates and the input latitude/longitude coordinates. -   If the street name in the address is within 1 mile of the input latitude/longitude coordinates, then CoPilot will navigate to the closest road link to the coordinates—on the road that matches the input street name. The input address is displayed in CoPilot. -   If the street name in the address is not within 1 mile of the input latitude/longitude coordinates, then CoPilot will send the error, “ERROR\_STREET\_NOT\_FOUND.” It will navigate to the closest road link to the input latitude/longitude coordinates, and display the input address. |
| ADDRESS\_ONLY | If latitude/longitude coordinates are provided, they will not be considered. |
| LAT\_LON\_ONLY | If an address is provided, it will not be considered. However, it will be displayed in CoPilot. |

* * *

### StopSideAdherenceLevel

| Overview |  |
| --- | --- |
| Description | An enumerated value that defines the Side of Street adherence level, which defines the extent to which CoPilot will try to route to the side of the street where a stop is located. For further details on how this can affect a route, please see the Side of Street explanation document. |
| Supported Since Version | 10.9 |
| Platforms Supported | Android, Linux |
| Type | Enum |
| Package | com.alk.cpik |

**Values**

| Value | Description |
| --- | --- |
| OFF | Will not reroute according to side of the street. |
| MINIMAL | Will increase the route by up to a maximum of 1⁄4 mile to avoid ending up on the wrong side of the street. |
| MODERATE | Will increase the route by up to a maximum of 1/2 mile to avoid ending up on the wrong side of the street. |
| AVERAGE | Will increase the route by up to a maximum of 1 mile to avoid ending up on the wrong side of the street. |
| STRICT | Will increase the route by up to a maximum of 5 miles to avoid ending up on the wrong side of the street. |
| ADHERE | Will increase the route by up to a maximum of 10 miles to avoid ending up on the wrong side of the street. |
| STRONGLY\_ADHERE | Will route the driver by any possible means to reach the correct side of the street. |

* * *

### StopSide

| Overview |  |
| --- | --- |
| Description | An enumerated value that represents whether the side of street of the specified stop is known. If it is known, the value will indicate if it is on the left-hand side of the road or right. |
| Supported Since Version | 10.9 |
| Platforms Supported | Android, Linux |
| Type | Enum |
| Package | com.alk.cpik |

**Values**

| Value | Description |
| --- | --- |
| UNKNOWN | Stop Side Unknown |
| LEFT | Stop Side Left |
| RIGHT | Stop Side Right |

* * *

### StopArrivalStatus

| Overview |  |
| --- | --- |
| Description | An enumerated value that indicates the status of the stop relative to the defined time window. |
| Supported Since Version | 10.9 |
| Platforms Supported | Android, Linux |
| Type | Enum |
| Package | com.alk.cpik |

**Values**

| Value | Description |
| --- | --- |
| UNKNOWN | Arrival window status unknown |
| EARLY | Stop arrival time early and expected before the defined window |
| ON\_TIME | On time with the defined arrival time window |
| AT\_RISK | Current ETA is at risk of the arrival time window |
| LATE | Current ETA is later than the defined window |

* * *

## StopClickedInfo

| Overview |  |
| --- | --- |
| Description | The StopClickedInfo class is used within the [onMapStopClicked callback](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/hooks-and-callbacks/#copilotlistener), which is called when a user clicks on a location on the map. StopClickedInfo can be used to replicate the UI functionality in CoPilot, and it is specifically useful if using the CPIK No\_Widget views and a custom UI. This would allow the integration application to replicate the pop up information based on a user tapping on the map screen. |
| Supported Since Version | 10.14 |
| Platforms Supported | Android, iOS Linux |
| Type | Class |
| Package | com.alk.cpik |

**Methods**

| Method Name | Return Type | Description |
| --- | --- | --- |
| getClickedStop() | `Stop` | Gets information about the stop that was clicked. |
| getClickType() | `StopClickType` | Lets you distinguish whether a click on the map was a road, origin, destination, waypoint or intermediate stop. |
| toString() | `String` | Returns the string representation of the Stop object. |

* * *

### getClickType

| Overview |  |
| --- | --- |
| Description | Lets you distinguish whether a click on the map was a road, origin, destination, waypoint or intermediate stop. |
| Supported Since Version | 10.9.0.958 |
| Platforms Supported | Android, iOS Linux |
| Type | Method |
| Package | com.alk.cpik |

**Syntax**

### Java

```java
getClickType()
```

### Objective C

```objective-c
A property named “clickType” in CoPilotStopClickedInfo class.
```

**Parameters**

None

**Return Values**

A StopClickType

**Sample Code**

### Java

```java
@Override
public void onMapStopClicked(StopClickedInfo clickInfo)
{
if (clickInfo.getClickType() == StopClickType.ROAD)
  Log("Link: " + clickInfo.getClickedStop().toString());
else if (clickInfo.getClickType() == StopClickType.ORIGIN_STOP)
  Log("Origin Stop: " + clickInfo.getClickedStop().toString());
}
```

### Objective C

```objective-c
-(void) onMapStopClicked:(CoPilotStopClickedInfo*) clickInfo
{
  Stop *stop = clickInfo.clickedStop;
  enum StopClickType type = clickInfo.clickType;
}
```

* * *

### StopClickType

| Overview |  |
| --- | --- |
| Description | A value that represents the type for the location a user clicked on the map. |
| Supported Since Version | 10.9.0.958 |
| Platforms Supported | Android, iOS Linux |
| Type | Method |
| Package | com.alk.cpik.ui |

**Syntax**

StopClickType.ROAD

| Values |
| --- |
| ROAD |
| ORIGIN\_STOP |
| DEST\_STOP |
| WAYPOINT |
| INTERMEDIATE\_STOP |
| UNKNOWN\_ERROR |

**Sample Code**

### Java

```java
@Override
public void onMapStopClicked(StopClickedInfo clickInfo)
{
if (clickInfo.getClickType() == StopClickType.ROAD)
  Log("Link: " + clickInfo.getClickedStop().toString());
else if (clickInfo.getClickType() == StopClickType.ORIGIN_STOP)
  Log("Origin Stop: " + clickInfo.getClickedStop().toString());
}
```

### Objective C

```objective-c
+(NSString*)stringFromStopClickType:(enum CPStopClickType)clickType
{
    switch (clickType) {
        case CLICK_TYPE_ROAD:
            return @"CLICK_TYPE_ROAD";
        case CLICK_TYPE_INTERMEDIATE_STOP:
            return @"CLICK_TYPE_INTERMEDIATE_STOP";
        case CLICK_TYPE_WAYPOINT:
            return @"CLICK_TYPE_WAYPOINT";
        case CLICK_TYPE_DEST_STOP:
            return @"CLICK_TYPE_DEST_STOP";
        case CLICK_TYPE_ORIGIN_STOP:
            return @"CLICK_TYPE_ORIGIN_STOP";
        case CLICK_TYPE_UNKNOWN:
        default:
            return @"CLICK_TYPE_UNKNOWN";
    }
}
```

* * *

### ArrivalTimeWindowInfo

| Overview |  |
| --- | --- |
| Description | ArrivalTimeWindowInfo is a class that is used to assign a time window. Date information (i.e., day, month and year) are optional, but minutes from midnight is required. If user only specifies minutes from midnight, CoPilot will use today’s date. Minutes from midnight is the time since midnight in minutes. For example, if minutes from midnight is set to 960, this equates to a time of 4:00PM. |
| Supported Since Version | 10.9 |
| Platforms Supported | Android, Linux |
| Type | Object |
| Package | com.alk.cpik |

**Methods**

| Method Name | Return Type |
| --- | --- |
| getDay() | int |
| getMonth() | int |
| getYear() | int |
| getMinutesFromMidnight() | int |
| setDate(int, int, int) | void |
| setMinutesFromMidnight(int) | void |
| toString() | `String` |

**Sample Code**

### Java

```java
 StopBuilder latLonStop = StopBuilder.fromLatLon(new Coordinate(40.368420, -74.655036));
ArrivalTimeWindowInfo startWindow = new ArrivalTimeWindowInfo(22, 5, 2018, 780);
ArrivalTimeWindowInfo endWindow = new ArrivalTimeWindowInfo(22, 5, 2018, 840);
latLonStop.setEarliestArrivalTime(startWindow);
latLonStop.setLatestArrivalTime(endWindow);
stopBuilder.deliveryWindowEnd = endWindow;
```

* * *

## FavoriteBuilder

| **Overview** |  |
| --- | --- |
| Description | Favorite objects have many optional parameters, and should be built via this FavoriteBuilder class. Favorites are CoPilot’s list of a user’s favorite locations. |
|  | For example: Favorite myFavorite = new FavoriteBuilder.setName(“MyFavorite”).setCountry(“US”).build(); |
| Supported on **Android** Since Version | 9.6.0.821 |
| Supported on **iOS** Since Version | Android, Linux |
| Type | Class |
| Package | com.alk.cpik.trip |

**Methods**

| Method Name | Return Type | Description |
| --- | --- | --- |
| setName(String) | `FavoriteBuilder` | Sets name of the favorite. |
| setStreetAddress(String) | `FavoriteBuilder` | Sets street address of the favorite. |
| setCity(String) | `FavoriteBuilder` | Sets city of the favorite. |
| setState(String) | `FavoriteBuilder` | Sets state of the favorite. |
| setCountry(String) | `FavoriteBuilder` | Sets country of the favorite. |
| setZip(String) | `FavoriteBuilder` | Sets zip code of the favorite. |
| setFavoriteType(FavoriteType) | `FavoriteBuilder` | Sets FavoriteType of the favorite. |
| setFavoriteType(int) | `FavoriteBuilder` | Sets FavoriteType of the int. |
| setCoordinates(LocationCoordinate) | `FavoriteBuilder` | Sets coordinates of the favorite. |
| build() | [`Favorite`](#favorite) | Constructs and returns a new favorite object with the information that has been set using a FavoriteBuilder object. |

**Sample Code**

### Java

```java
double latitude = 40.367709;
double longitude = -74.655784;
// Creating the favorite General
Favorite favoriteGeneral = new FavoriteBuilder().setName("Favorite A")
    .setCoordinates(new Coordinate(latitude, longitude))
    .setFavoriteType(Favorite.FavoriteType.GENERAL)
    .build();
// Creating the favorite Home
Favorite favoriteHome = new FavoriteBuilder().setStreetAddress("457 N Harrison St")
    .setCity("Princeton").setState("NJ")
    .setFavoriteType(Favorite.FavoriteType.HOME)
    .build();
// Creating the favorite Work
Favorite favoriteWork = new FavoriteBuilder().setStreetAddress("457 N Harrison St")
    .setCity("Princeton").setState("NJ")
    .setFavoriteType(Favorite.FavoriteType.WORK)
    .build();

// adding created Favorites in CoPilot
CopilotMgr.addFavorite(favoriteGeneral);
CopilotMgr.addFavorite(favoriteHome);
CopilotMgr.addFavorite(favoriteWork);
```

### Objective C

```objective-c
FavoriteBuilder *favoriteBuilderA = [[FavoriteBuilder alloc] init];
favoriteBuilderA.name = @”FavoriteA”;
favoriteBuilderA.favoriteType = CP_FAVORITE_WORK;
Coordinate *coordinateA =
[[Coordinate alloc] initWithLatLon:40.368420 withLon:-74.655036];
favoriteBuilderA.location = coordinateA;
Favorite *favoriteA = [favoriteBuilderA getFavorite];
FavoriteBuilder *favoriteBuilderB = [[FavoriteBuilder alloc] init];
favoriteBuilderB.name = @”FavoriteB”;
favoriteBuilderB.favoriteType = CP_FAVORITE_HOME;
favoriteBuilderB.streetAddress = @”457 N Harrison St”;
favoriteBuilderB.country = @”USA”;
favoriteBuilderB.zipOrPostalCode = @”08540”;
Favorite *favoriteB = [favoriteBuilderB getFavorite];
```

* * *

## Favorite

| **Overview** |  |
| --- | --- |
| Description | Favorite objects contain information to be used in CoPilot’s list of a user’s favorite locations. Favorite objects have many optional parameters and cannot be constructed by themselves. They should be created via a [FavoriteBuilder](#favoritebuilder) object. |
| Supported on **Android** Since Version | 9.6.0.821 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Object |
| Package | com.alk.cpik.trip |

**Methods**

| Method Name | Return Type | Description |
| --- | --- | --- |
| getFavoriteType() | [`FavoriteType`](#favoritetype) | Gets the FavoriteType describing the favorite. |
| getName() | `string` | Gets name of the object. |
| getAddress() | `string` | Gets address of the object. |
| getCity() | `string` | Gets city in which the object resides. |
| getState() | `string` | Gets state in which the object resides. |
| getCountry() | `string` | Gets country in which the object resides. |
| getZip() | `string` | Gets postal code in which the object resides. |

**Example Output**

Name: myFavorite Address: Avenue A.J. Slegers 397 City: Brussels State: Zip: 1200 Country: BE Type: HOME Location: Coordinates: 50.84035N, 4.413889E

* * *

### FavoriteType

| **Overview** |  |
| --- | --- |
| Description | An enum of the ways to define a favorite type. |
| Supported on **Android** Since Version | 9.6.0.821 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Enum |
| Package | com.alk.cpik.trip |

**Values**

| Value | Description |
| --- | --- |
| GENERAL | The favorite is a general favorite. |
| HOME | The favorite is the Home location. |
| WORK | The favorite is the Work location. |

* * *

## ContactBuilder

| Overview |  |
| --- | --- |
| Description | Builder to create Contact objects |
| Supported on **Android** Since Version | 9.6.0 |
| Supported on **iOS** Since Version | 10.9 |
| Type | Method |
| Package | com.alk.cpik |

**Public Methods**

| Method Name | Return Type |
| --- | --- |
| setName(String) | `string` |
| setPhoneNumber(String) | `ContactBuilder` |
| setEmailAddress(String) | `ContactBuilder` |
| setStreetAddress(String) | `ContactBuilder` |
| setCity(String) | `ContactBuilder` |
| setState(String) | `ContactBuilder` |
| setCountry(String) | `ContactBuilder` |
| setZip(String) | `ContactBuilder` |
| setCoordinates(Coordinate) | `ContactBuilder` |
| build() | `Contact` |

**Sample Code**

### Java

```java
Contact contactA = new ContactBuilder()
  .setName("Contact A")
  .setStreetAddress("41 Rumbridge St")
  .setCity("Southampton")
  .setCountry("GB")
  .build();
```

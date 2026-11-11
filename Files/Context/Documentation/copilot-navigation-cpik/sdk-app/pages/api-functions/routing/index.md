---
title: "Routing"
source_url: "https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/routing/"
section: "sdk-app"
fetched_at: "2026-11-03T23:34:49.853Z"
---

# Routing

## Msg\_SetRoutingProfileJSON

This API accepts JSON input and will set the routing profile according to the attributes defined in the JSON. The following steps are the recommended way to modify a profile:

-   If the profile does not exist:

    -   Add a profile, sending in the name and vehicle type
    -   CoPilot will create a new profile and return the properly formatted JSON representation of the routing profile. It will return it in the callback set with Msg\_SetFlexCallback
-   If the profile already exists:

    -   Request the profile to get the proper JSON format, modify, and resend to CoPilot with Msg\_SetRoutingProfileJSON
    -   MSG\_IDT\_ADDROUTINGPROFILE and MSG\_IDT\_ROUTINGPROFILE\_REQUEST for more detailed description on how to use those

For all of the matching identifiers please see [Routing Profile Identifiers](../settings/navigation-and-display/index.md#routing-profile).

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 10.9.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

### C++

```c++
alkmsg.h
- long Msg_SetRoutingProfileJSON(const char* pJson);
```

### C#

```c#
alkmsg.cs
- public static extern int Msg_SetRoutingProfileJSON(byte[] pJson);
```

**Parameters** String jsonString - the routing profile in JSON format.

**Return Value**

| Value | Result |
| --- | --- |
| 0 | Indicates a general connection failure |
| Greater than 0 | Success and indicated the number of bytes sent successfully to CoPilot |

**Return Codes**

| Code | Description |
| --- | --- |
| MSG\_ROUTINGPROFILERESULT \_SUCCESS | Successfully modified Routing Profile |
| MSG\_ROUTINGPROFILERESULT \_PARSE\_JSON\_FAIL | JSON not formatted properly |
| MSG\_ROUTINGPROFILERESULT \_FAILED\_PROFILE\_NOT\_FOUND | Attempted to modify a profile that was not found |
| MSG\_MODIFYROUTINGPROFILERESULT \_FAILED\_CANNOT\_MODIFY\_DEFAULT | Cannot modify a profile named “Default” |
| MSG\_MODIFYROUTINGPROFILERESULT \_FAILED\_CANNOT\_MODIFY\_TRIPOPTION | Attempted to Modify a Restricted or Invalid TripOption |
| MSG\_MODIFYROUTINGPROFILERESULT \_FAILED\_CANNOT\_MODIFY\_VEHICLETYPE | Once created, the vehicle profile type for a profile cannot be modified. |
| MSG\_MODIFYROUTINGPROFILERESULT \_FAILED\_CANNOT\_MODIFY\_REGION | Once created, the vehicle’s region cannot be modified. |
| MSG\_MODIFYROUTINGPROFILERESULT \_FAILED\_ROUTINGTYPE\_CHANGE\_NOT\_ALLOWED | Profile’s routing type cannot be modified |
| MSG\_MODIFYROUTINGPROFILERESULT \_FAILED\_FERRYCLOSED\_CHANGE\_NOT\_ALLOWED | Ferry Closed profile cannot be modified |
| MSG\_MODIFYROUTINGPROFILERESULT \_FAILED\_TOLLAVOID\_CHANGE\_NOT\_ALLOWED | Toll Avoid profile attribute cannot be modified |
| MSG\_MODIFYROUTINGPROFILERESULT \_FAILED\_TOLLCLOSED\_CHANGE\_NOT\_ALLOWED | Toll Closed profile attribute cannot be modified |
| MSG\_MODIFYROUTINGPROFILERESULT \_FAILED\_HAZTYPE\_NOT\_SUPPORTED\_FOR\_VEHICLE\_TYPE | Hazardous Material types are support for Truck Heavy Duty and Medium Duty profiles only. |
| MSG\_MODIFYROUTINGPROFILERESULT \_FAILED\_INTLBORDERS\_NOT\_SUPPORTED\_FOR\_REGION | The International Borders profile option is available in the U.S. only. |
| MSG\_MODIFYROUTINGPROFILERESULT \_FAILED\_CONGESTIONZONE\_NOT\_SUPPORTED\_FOR\_REGION | Congestion Zones are supported in Europe only. |
| MSG\_MODIFYROUTINGPROFILERESULT \_FAILED\_EMISSIONZONE\_NOT\_SUPPORTED\_FOR\_REGION | Emission Zones are supported in Europe only. |
| MSG\_MODIFYROUTINGPROFILERESULT \_FAILED\_NATIONALNETWORK\_NOT\_SUPPORTED\_FOR\_VEHICLE\_TYPE | The National Network is supported for Truck Heavy Duty and Medium Duty profiles in the U.S. only. |
| MSG\_MODIFYROUTINGPROFILERESULT \_FAILED\_53FTROUTING\_NOT\_SUPPORTED\_FOR\_VEHICLE\_TYPE | 53-foot routing is supported for Truck Heavy Duty profiles in the U.S. only. |
| MSG\_MODIFYROUTINGPROFILERESULT \_FAILED\_PROPANERESTRICTED\_NOT\_SUPPORTED\_FOR\_VEHICLE\_TYPE | Propane restrictions for tunnels are available for RV profiles in the U.S. only. |
| MSG\_MODIFYROUTINGPROFILERESULT \_FAILED\_PROPANERESTRICTED\_NOT\_SUPPORTED\_FOR\_REGION | Propane restrictions for tunnels are available for RV profiles in the U.S. only. |
| MSG\_MODIFYROUTINGPROFILERESULT \_FAILED\_ELEVATIONAVOID\_NOT\_SUPPORTED\_FOR\_VEHICLE\_TYPE | Elevation limits are available for Truck Heavy Duty and Medium Duty profiles in North America only. |
| MSG\_MODIFYROUTINGPROFILERESULT \_FAILED\_ELEVATION\_ALTITUDE\_LIMIT\_NOT\_SUPPORTED\_FOR\_VEHICLE\_TYPE | Elevation limits are available for Truck Heavy Duty and Medium Duty profiles in North America only. |
| MSG\_MODIFYROUTINGPROFILERESULT \_FAILED\_GOVERNOR\_SPEED\_NOT\_SUPPORTED\_FOR\_VEHICLE\_TYPE | Governor speed is available for Truck profiles only. |
| MSG\_MODIFYROUTINGPROFILERESULT \_FAILED\_DIMENSION\_CHANGE\_NOT\_SUPPORTED\_FOR\_VEHICLE\_TYPE | Dimension settings are available for Truck profiles only. |
| MSG\_MODIFYROUTINGPROFILERESULT \_LENGTH\_OUT\_OF\_RANGE\_FOR\_VEHICLE\_TYPE | Length out of valid range for vehicle type |
| MSG\_MODIFYROUTINGPROFILERESULT \_WIDTH\_OUT\_OF\_RANGE\_FOR\_VEHICLE\_TYPE | Width out of valid range for vehicle type |
| MSG\_MODIFYROUTINGPROFILERESULT \_HEIGHT\_OUT\_OF\_RANGE\_FOR\_VEHICLE\_TYPE | Height out of valid range for vehicle type |
| MSG\_MODIFYROUTINGPROFILERESULT \_WEIGHT\_OUT\_OF\_RANGE\_FOR\_VEHICLE\_TYPE | Weight out of range for vehicle type |
| MSG\_MODIFYROUTINGPROFILERESULT \_WEIGHT\_PER\_AXLE\_OUT\_OF\_RANGE\_FOR\_VEHICLE\_TYPE | Weight per axle out of range for vehicle type |
| MSG\_MODIFYROUTINGPROFILERESULT\_FAILED\_INVALID\_SIDE\_OF\_STREET\_ADHERENCE\_COST | Will be returned if attempting to set a value that is not one of the values in [EStreetAdherenceCost](#estreetadherencecost). |

**Sample Code**

The following code shows the steps needed to check, add, and change a Vehicle Routing Profile.

```c#
//Step 1: Check whether the profile exists
//For more information, please see: /copilot-navigation/sdk-app/api-functions/settings/#msg_idt_routingprofile_request

//Set the callback for error
Msg.delCallback delOnGenericData = new Msg.delCallback(OnGenericData);
Msg.Msg_UpdateOptions(Msg.MSG_ID_GenericData, true, false, delOnGenericData, Msg.callingConvention.convention_stdcall);

//Set the callback for successfully receiving a profile
Msg.delSDKDeliverCB delOnRoutingProfileResponseCB = new Msg.delSDKDeliverCB(OnRoutingProfileResponse);
Msg.Msg_SetFlexCallback(Util.ConvertString("TSdkRoutingProfileJsonRsp"), delOnRoutingProfileResponseCB);
string strProfileName = "Custom Heavy Duty";
Msg.Msg_SendGenericTextData(Msg.MSG_IDT_ROUTINGPROFILE_ACTION,
Msg.MSG_IDT_ROUTINGPROFILE_REQUEST,
Util.ConvertString(strProfileName),
strProfileName.Length, -1, -1, -1, false);

//Routing profile received if it already exists in CoPilot
private void OnRoutingProfileResponse(IntPtr pData, uint numBytes)
{
string sJson = Msg.MarshalNativeUTF8ToManagedString(pData);
}

//Callback will be called if profile could not be not be found
private void OnGenericData(uint pData, uint bytes)
{
int nIdentifier;
int nPayload;
Msg.Msg_GenericDataGet((uint)pData, out nIdentifier, out nPayload);
if (nIdentifier == Msg.MSG_IDT_ROUTINGPROFILEJSON_RESULT)
{
switch (nPayload)
{
case Msg.MSG_ROUTINGPROFILERESULT_FAILED_PROFILE_NOT_FOUND:
//Profile could not be found
break;
}
}
}

//Step 2: Add the routing profile
//For more information, please see: /copilot-navigation/sdk-app/api-functions/settings/#msg_idt_addroutingprofile

//Set the callback to check the result
Msg.delCallback delOnGenericData = new Msg.delCallback(OnGenericData);
Msg.Msg_UpdateOptions(Msg.MSG_ID_GenericData, true, false, delOnGenericData,
Msg.callingConvention.convention_stdcall);

//Set the callback to receive a routing profile if the request is successful
Msg.delSDKDeliverCB delOnRoutingProfileResponseCB = new Msg.delSDKDeliverCB(OnRoutingProfileResponse);
Msg.Msg_SetFlexCallback(Util.ConvertString("TSdkRoutingProfileJsonRsp"),
delOnRoutingProfileResponseCB);

//Set FlexCallback to receive the newly created routing profile
string strProfileName = "Custom Heavy Duty";
Msg.Msg_SendGenericTextData(Msg.MSG_IDT_ADDROUTINGPROFILE,
Msg.EVehicleType.VT_TruckHeavyDuty, //EVehicleType
Util.ConvertString(strProfileName),
strProfileName.Length, -1, -1, -1, false);

//Newly created routing profile successfully received.
private int OnRoutingProfileResponse(IntPtr pData, uint numBytes)
{
//JSON file for newly created profile
string strJson = Msg.MarshalNativeUTF8ToManagedString(pData);
}
//Callback will be called for success or error
private void OnGenericData(uint pData, uint bytes)
{
int nIdentifier;
int nPayload;
Msg.Msg_GenericDataGet((uint)pData, out nIdentifier, out nPayload);
if (nIdentifier == Msg.MSG_IDT_ROUTINGPROFILEJSON_RESULT)
{
switch (nPayload)
{
case Msg.MSG_ROUTINGPROFILERESULT_SUCCESS:
//Success
break;
//Rest are error codes. The following are a few examples.
case Msg.MSG_ROUTINGPROFILERESULT_FAIL:
break;
case Msg.MSG_ROUTINGPROFILERESULT_PARSE_JSON_FAIL:
break;
case Msg.MSG_ADDROUTINGPROFILERESULT_DUPLICATE_PROFILE_NAME_EXCEPTION:
break;
}
}
}

//Step 3: Change the profile received in either Step 1 or Step 2
//For more information, please see: /copilot-navigation/sdk-app/api-functions/routing/

//Set the callback for the result
Msg.delCallback delOnGenericData = new Msg.delCallback(OnGenericData);
Msg.Msg_UpdateOptions(Msg.MSG_ID_GenericData, true, false, delOnGenericData,
Msg.callingConvention.convention_stdcall);

//Set the routing profile
Msg.Msg_SetRoutingProfileJSON(strJsonProfile);

//Callback received for success or error
private void OnGenericData(uint pData, uint bytes)
{
int nIdentifier;
int nPayload;
Msg.Msg_GenericDataGet((uint)pData, out nIdentifier, out nPayload);
if (nIdentifier == Msg.MSG_IDT_ROUTINGPROFILEJSON_RESULT)
{
switch (nPayload)
{
case Msg.MSG_ROUTINGPROFILERESULT_SUCCESS:
break;
//Rest are error codes. The following are a few examples.
case Msg.MSG_ROUTINGPROFILERESULT_FAIL:
break;
case Msg.MSG_ROUTINGPROFILERESULT_PARSE_JSON_FAIL:
break;
case Msg.MSG_ADDROUTINGPROFILERESULT_DUPLICATE_PROFILE_NAME_EXCEPTION:
break;
}
}
}

//Step 4: Check whether or not profile is active in CoPilot
//For more information, please see: /copilot-navigation/sdk-app/api-functions/settings/#msg_idt_requestactiveprofile

// Set FlexCallback to receive the active routing profile
Msg.delSDKDeliverCB delOnRoutingProfileResponseCB = new Msg.delSDKDeliverCB(OnRoutingProfileResponse);
Msg.Msg_SetFlexCallback(Util.ConvertString("TSdkRoutingProfileJsonRsp"),
delOnRoutingProfileResponseCB);
Msg.Msg_SendGenericTextData(Msg.MSG_IDT_ROUTINGPROFILE_ACTION,
Msg.MSG_IDT_REQUESTACTIVEPROFILE,
(byte[])null,
0, -1, -1, -1, false);

//Receive the active profile
private int OnRoutingProfileResponse(IntPtr pData, uint numBytes)
{
string strJson = Msg.MarshalNativeUTF8ToManagedString(pData);

//Check the JSON to see whether the routing profile name is same one as you plan to set as active
}

//Step 5: If routing profile is not active, then set profile as an active profile in CoPilot
//For more information, please see: /copilot-navigation/sdk-app/api-functions/settings/#msg_idt_routingprofile_setasactive

//Set the callback for the result
Msg.delCallback delOnGenericData = new Msg.delCallback(OnGenericData);
Msg.Msg_UpdateOptions(Msg.MSG_ID_GenericData, true, false, delOnGenericData,
Msg.callingConvention.convention_stdcall);
string strProfileName = "Custom Heavy Duty";
Msg.Msg_SendGenericTextData(Msg.MSG_IDT_ROUTINGPROFILE_ACTION,
Msg.MSG_IDT_ROUTINGPROFILE_SETASACTIVE,
Util.ConvertString(strProfileName),
strProfileName.Length, -1, -1, -1,
false);
private void OnGenericData(uint pData, uint bytes)
{
int nIdentifier;
int nPayload;
Msg.Msg_GenericDataGet((uint)pData, out nIdentifier, out nPayload);
if (nIdentifier == Msg.MSG_IDT_ROUTINGPROFILEJSON_RESULT)
{
switch (nPayload)
{
case Msg.MSG_ROUTINGPROFILERESULT_SUCCESS:
//Active routing profile is set successfully
break;
//Rest are error codes. The following are a few examples.
case Msg.MSG_ROUTINGPROFILERESULT_FAIL:
//Error occurred when setting profile
break;
}
}
}
```

**Example JSON**

```json
{
  "ProfileName": "Test1",
  "Region": "NA",
  "UserCreated": true,
  "RoutingProfileSource": 3,
  "ReadOnly": false,
  "Options": {
    "RouteType": 0,
    "VehicleType": 0,
    "HazType": 0,
    "BordersOpen": 1,
    "CongestionZonesOpen": 2,
    "LowEmissionZonesOpen": 2,
    "TollAvoid": 0,
    "NationalNetwork": 0, // Deprecated in versions later than CoPilot 10.28.2.234
    "53FootRouting": 0, // Deprecated in CoPilot 10.19.3.48.
    "PropaneRestricted": 0,
    "Length": 0,
    "Width": 0,
    "Height": 0,
    "Weight": 0,
    "WeightPerAxle": 0,
    "TollClosed": 0,
    "FerryClosed": 0,
    "ElevationAvoid": 0,
    "ElevationAltitudeLimit": 7500,
    "GovernorSpeed": 0,
    "UltraLowEmissionZonesOpen": 2,
    "WrongSideOfStreetCostX1000": 500
  }
}
```

**JSON Field Descriptions**

The only two required fields are `ProfileName` and `Region`. Any value not passed in the JSON will be left as the value currently in CoPilot.

-   `"ProfileName"` // Profile Name
-   `"Region"` // Region Name
-   `"UserCreated"` // Whether the profile is a default profile, or user created
-   `"RoutingProfileSource"` //0 = Default, 1 = Manual, 2 = FleetPortal, 3 = API
-   `"ReadOnly"`
-   `"Options": {`
    -   `"RouteType"` // Integer representation of RoutingType {[RTE\_Quickest = 0; RTE\_Shortest = 1](https://developer.trimblemaps.com/copilot-navigation/feature-guide/operating-features/routing/#quickest-vs-shortest); RTE*Fastest = 3 (\_Requires [ActiveTraffic](https://developer.trimblemaps.com/copilot-navigation/feature-guide/operating-features/activetraffic/) license*)}
    -   `"VehicleType"` // Integer representation of [EVehicleType](#evehicletype)
    -   `"HazType"` // Integer representation of [THazType](#thaztype) or a integer value returned by [setHazmatTypeField](#sethazmattypefield-and-parsehaztypefield) that represents both the Hazmat Type and the EU Tunnel Code in Europe.
    -   `"BordersOpen"` // Do (0) or do not (1, default) try to avoid border crossings
    -   `"CongestionZonesOpen"` // {Avoid = 0, Allow = 1, Warn = 2} when route will enter a Congestion Zone. Default is Warn (2).
    -   `"LowEmissionZonesOpen"` // {Avoid = 0, Allow = 1, Warn = 2} when route will enter a Low Emission Zone. Default is Warn (2).
    -   `"TollAvoid"` // 1 = Route will avoid tolls if practical. (Set to 0 if using TollClosed.)
    -   `"NationalNetwork"` // 1 = Use National Network preference for routing. Off (0) by default. *(U.S. Only)* `Deprecated in versions later than CoPilot 10.28.2.234`
    -   `"53FootRouting"` // 1 = // Deprecated in CoPilot 10.19.3.48. Off (0) by default. \_(U.S. Only)
    -   `"PropaneRestricted"` // 1 = Avoid Propane Restricted Roads. Off (0) by default. *(U.S. Only)*
    -   `"Length"` // Truck Length in Hundredths of an inch
    -   `"Width"` // Truck Height in Hundredths of an inch
    -   `"Height"` // Truck width in Hundredths of an inch
    -   `"Weight"` // Truck weight in tens of pounds
    -   `"WeightPerAxle"` // Truck weight per axle in tens of pounds
    -   `"TollClosed"` // 1 = Route will always avoid tolls (TollAvoid should = 0)
    -   `"FerryClosed"` // 1 = Avoid Ferries
    -   `"ElevationAvoid"` // 1 = Avoid Roads above the ElevationAltitudeLimit requires NA18Q3 or later data
    -   `"ElevationAltitudeLimit"` // Threshold for Elevation avoid in feet requires NA18Q3 or later data
    -   `"GovernorSpeed"` // Set a governor speed - 0 = off, which is the default. To apply a governor speed to ETA calculations, pass the speed in multiples of 1000. That is, to set the speed as 60 mph, you need to pass 60000 as the value.
    -   `"UltraLowEmissionZonesOpen"` // {Avoid = 0, Allow = 1, Warn = 2} when route will enter an Ultra Low Emission Zone. Default is Warn (2).
    -   `"WrongSideOfStreetCostX1000"``Available in CoPilot 10.14.0.325 or later` // // Integer representation of [EStreetAdherenceCost](#estreetadherencecost). Allows you to set the side of street adherence cost for a routing profile. Side of street adherence defines the extent to which CoPilot will try to route to the side of the street where a stop is located.

–

## setHazmatTypeField and parseHazTypeField

To generate hazardous materials routing, the “HazType” field must be set in Msg\_SetRoutingProfileJSON. That field holds an integer value that either represents the Hazmat Type for that profile or both the Hazmat Type and the EU Tunnel Code for hazardous materials routing in Europe.

**setHazmatTypeField** is a helper function that creates an integer value to represent both the Hazmat Type and the EU Tunnel Code. If the EU Tunnel Code is already set, you can parse the JSON to get the HazType value, and use the helper function **parseHazTypeField** to decode the Hazmat Type and EU Tunnel Code.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 10.9.0.1322 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h or alkmsg.java)

```c++
static unsigned long setHazmatTypeField(THazType hazType, TEUTunnelCode euTunnelCode);
static void parseHazTypeField(unsigned long ulHazType, THazType& hazType, TEUTunnelCode& euTunnelCode);
```

```c#
static public ulong setHazmatTypeField(THazType hazType, TEUTunnelCode euTunnelCode)
static public void parseHazTypeField(ulong ulHazType, out THazType hazType, out TEUTunnelCode euTunnelCode)
```

```java
public static int setHazmatTypeField(THazType hazType, TEUTunnelCode euTunnelCode);
public static void parseHazTypeField(int ulHazType, THazType[] hazType, TEUTunnelCode[] euTunnelCode)
```

**Parameters**

`THazType hazType` - Hazardous Type that reflects the [THazType](#thaztype) enumerations. `TEUTunnelCode euTunnel Code` - Tunnel code type that reflects the [TEUTunnelCode](#teutunnelcode) enumerations.

**Return Value**

The integer value that should be inserted into the RoutingProfile JSON field “HazType” to reflect the desired Hazmat Type and EU Tunnel Code pair.

**Sample Code**

```c#
//To create an integer value that represents an "Explosive" Hazmat Type and "CDE" Tunnel Code.

Msg.THazType hazType = HazType_Explosive;
Msg.TEUTunnelCode euTunnelCode = TEUTunnelCode.CDE;
ulong jsonHazTypeFieldValue = Msg.setHazmatTypeField(hazType, euTunnelCode);

//You would then set your JSON value of “HazType” to this value and use Msg_SetRoutingProfileJSON to set the routing profile

//This sample takes the parsed value of the HazType field from a JSON formatted Routing Profile

ulong ulHazType = Convert.ToUInt64((hazTypeFieldValue));
Msg.TEUTunnelCode euTunnelCode;
Msg.THazType hazType;
Msg.parseHazTypeField(ulHazType, out hazType, out euTunnelCode);
```

### EStreetAdherenceCost

Enum used to set the side of street adherence cost for a routing profile with the Msg\_SetRoutingProfileJSON API call.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 10.14.0.325 | Windows 10, Android 7 |

| Enum | Value | Description |
| --- | --- | --- |
| Off | 0 | Will not reroute according to side of the street. |
| Minimal | 250 | Will increase the route by up to a maximum of 1⁄4 mile to avoid ending up on the wrong side of the street. |
| Moderate | 500 | Will increase the route by up to a maximum of 1/2 mile to avoid ending up on the wrong side of the street. |
| Average | 1000 | Will increase the route by up to a maximum of 1 mile to avoid ending up on the wrong side of the street. |
| Strict | 5000 | Will increase the route by up to a maximum of 5 miles to avoid ending up on the wrong side of the street. |
| Adhere | 10000 | Will increase the route by up to a maximum of 10 miles to avoid ending up on the wrong side of the street. |
| StronglyAdhere | 1000000 | Will route the driver by any possible means to reach the correct side of the street. |

### TEUTunnelCode

Enum used to select a EU Tunnel Code for hazmat routing in Europe.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 10.9.0.1322 | Windows 10, Android 7 |

**Values**

| Enum | Value |
| --- | --- |
| InValid | \-1 |
| None | 0 |
| BCDE | 8 |
| CDE | 9 |
| DE | 10 |
| E | 11 |

### THazType

Enum used to select a hazmat type for a Truck Heavy Duty or Truck Medium Duty profile.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 10.9.0 | Windows 10, Android 7 |

**Values**

| Enum | Value | Description |
| --- | --- | --- |
| HazType\_None | 0 |  |
| HazType\_General | 1 |  |
| HazType\_Explosive | 2 |  |
| HazType\_Inhalant | 3 |  |
| HazType\_Radioactive | 4 |  |
| HazType\_Caustic | 5 |  |
| HazType\_Flammable | 6 |  |
| HazType\_Harmful2Water | 7 |  |

### EVehicleType

Enum used to allow user to send an integer representation of a vehicle type. This is currently used in routing profiles and road speed sets

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 10.9.0 | Windows 10, Android 7 |

**Values**

| Enum | Value |
| --- | --- |
| VT\_Auto | 0 |
| VT\_RV | 2 |
| VT\_TruckHeavyDuty | 3 |
| VT\_Bus | 4 |
| VT\_Motorcycle | 6 |
| VT\_Bicycle | 7 |
| VT\_Walking | 8 |
| VT\_TruckLightDuty | 11 |
| VT\_TruckMediumDuty | 12 |

* * *

## RoadSpeedSet

Object representing a set of road speeds. This object contains a region and a vehicle type, as well as individual speeds for urban / rural roads of types interstate, divided highway, primary, secondary, local, ferry and ramp.

Note: Methods exist in C# alkmsg.cs, C++, and Java simply use the structure. C# public methods are to help transition from unmanaged structure to managed C# structure

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 10.9.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

**Methods**

| Method Name | Return Type | Description |
| --- | --- | --- |
| RoadSpeedSet(IntPtr input) | N/A - constructor | Accepts an IntPtr that is the incoming unmanaged road speed set. And appropriately fills out the RoadSpeedSet managed structure that can be used by C# code. |
| Data() | byte\[\] | Returns a byte array that can be sent to CoPilot in the Msg.Msg\_SetRoadSpeedSet API call. |

**Sample Code**

```c#
private void OnRoadSpeedSetResponse(uint pData, uint bytes)
{
  uint uiNumSets = bytes / 260;
  IntPtr tmpRoadSpeedSetPtr = new IntPtr(pData);
  delListUpdate = new AddListItem(additem);
  if (uiNumSets > 1)
  {
    for (int i = 0; i < uiNumSets; i++)
    {
      if (i != 0)
      tmpRoadSpeedSetPtr = new IntPtr(tmpRoadSpeedSetPtr.ToInt64() + 260);
      Msg.RoadSpeedSet tmpRoadSpeedSet = new Msg.RoadSpeedSet(tmpRoadSpeedSetPtr);
      BeginInvoke(delListUpdate, new object[] { tmpRoadSpeedSet.jurisdiction });
    }
  }
  else if (uiNumSets == 1)
  {
    setRoadSpeed = new Msg.RoadSpeedSet(tmpRoadSpeedSetPtr);
    BeginInvoke(delRoadSpeedsUpdate, setRoadSpeed);
  }
  else
  {
    BeginInvoke(delStatusUpdate, "Error: Road Speed Set Request : Returned 0 Sets");
  }
}
```

* * *

## Msg\_AddRoadSpeedSetCallback

API to set a callback function that will receive the RoadSpeed set once a user calls Msg\_RequestRoadSpeedSet

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 10.9.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

### C++

```c++
Alkmsg.h
  int Msg_AddRoadSpeedSetCallback(void* fnProcessMsg, callingConvention convention = convention_default);
```

### C#

```c#
alkmsg.cs
  public static extern int Msg_AddRoadSpeedSetCallback(delCallback fnDel, Msg.callingConvention convention);
```

**Parameters** void \* fnProcessMsg - a pointer to the function that will receive the roadspeedset.

**Return Value**

| Value | Result |
| --- | --- |
| 0 | Indicates a general connection failure |
| Greater than 0 | Success and indicated the number of bytes sent successfully to CoPilot |

**Sample Code**

```c#
delStatusUpdate = new StatusUpdate(statusUpdate);
  delRoadSpeedsUpdate = new SpeedTabUpdate(updateSpeedTab);
  btnRequestRoadSpeeds.Enabled = false;
  cmbVehType.SelectedIndex = 0;
  cmbSpeedSetType.SelectedIndex = 0;
  Msg.EVehicleType selectedVehicleType = ConvertVehicleTypeDropBoxIndexToVehicleType();
  int selSSTIdx = cmbSpeedSetType.SelectedIndex;
  //Version Specific Map Updates
  if (delOnRoadSpeedSetResponse == null)
  {
    delOnRoadSpeedSetResponse = new Msg.delCallback(OnRoadSpeedSetResponse);
    Msg.Msg_AddRoadSpeedSetCallback(delOnRoadSpeedSetResponse, Msg.callingConvention.convention_stdcall);
  }
  Msg.Msg_RequestRoadSpeedSet((int)selectedVehicleType, selSSTIdx, Util.ConvertString(""));
```

* * *

## Msg\_RequestRoadSpeedSet

This API requests the road speed that are currently set for a specified vehicle type, road area (Urban or Rural) and jurisdiction.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 10.9.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

### C++

```c++
Alkmsg.h
    long Msg_RequestRoadSpeedSet(int iVehType, int iRoadArea, const char *pJurisdiction = 0);
```

### C#

```c#
alkmsg.cs
public static extern int Msg_RequestRoadSpeedSet(int ulVehType, int ulRoadArea, byte[] pJurisdiction);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| int iVehType | The vehicle type to get the custom road speeds for. This field is mandatory. Passing in an invalid vehicle type of null will result in a null value being returned. |
| int iRoadArea | Integer representation of the RoadArea {User = 0, Default = 1} |
| pJurisdiction | The jurisdiction to get the custom road speeds for. Passing null or empty string will return all jurisdictions. |

**Return Value**

| Value | Result |
| --- | --- |
| 0 | Indicates a general connection failure |
| Greater than 0 | Success and indicated the number of bytes sent successfully to CoPilot |

**Sample Code**

```c#
   delStatusUpdate = new StatusUpdate(statusUpdate);
    delRoadSpeedsUpdate = new SpeedTabUpdate(updateSpeedTab);
    btnRequestRoadSpeeds.Enabled = false;
    cmbVehType.SelectedIndex = 0;
    cmbSpeedSetType.SelectedIndex = 0;
    Msg.EVehicleType selectedVehicleType = ConvertVehicleTypeDropBoxIndexToVehicleType();
    int selSSTIdx = cmbSpeedSetType.SelectedIndex;

    if (delOnRoadSpeedSetResponse == null)
     {
      delOnRoadSpeedSetResponse = new Msg.delCallback(OnRoadSpeedSetResponse);
      Msg.Msg_AddRoadSpeedSetCallback(delOnRoadSpeedSetResponse, Msg.callingConvention.convention_stdcall);
     }
    Msg.Msg_RequestRoadSpeedSet((int)selectedVehicleType, selSSTIdx, Util.ConvertString(""));```
```

* * *

## Msg\_SetRoadSpeedSet

This API allows for the setting of custom road speeds within CoPilot. Road Speeds are stored within CoPilot against each vehicle type and jurisdiction.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 10.9.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

### C++

```c++
Alkmsg.h
    long Msg_SetRoadSpeedSet(void *pBytes, unsigned long byteLen);
```

### C#

```c#
alkmsg.cs
  public static extern int Msg_SetRoadSpeedSet(byte[] pBytes, uint bytes);
```

**Return Value**

| Value | Result |
| --- | --- |
| 0 | Indicates a general connection failure |
| Greater than 0 | Success and indicated the number of bytes sent successfully to CoPilot |

**Sample Code**

```c#
private void btnSetRoadSpeedSet_Click(object sender, EventArgs e)
{
  Msg.Msg_SetRoadSpeedSet(setRoadSpeed.Data(), 260);
}
```

* * *

## Msg\_ResetRoadSpeedSetToDefault

Reset custom road speeds that were specified in CoPilot. By default, no custom road speeds are specified unless they were changed by the user via API. Custom road speeds can only be set via API, not the CoPilot UI from 10.9.0.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 10.9.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```c++
Alkmsg.h
  long Msg_ResetRoadSpeedSetToDefault(int iVehType, const char *pJurisdiction = 0);
```

```c#
Alkmsg.cs
  public static extern int Msg_ResetRoadSpeedSetToDefault(int ulVehType, byte[] pJurisdiction);
```

**Parameters**

int iVehType - integer representation of EVehicleType
const char \*pJurisdiction - Jurisdiction to be reset, NULL indicates reset all

**Return Value**

| Value | Result |
| --- | --- |
| 0 | Indicates a general connection failure |
| Greater than 0 | Success and indicated the number of bytes sent successfully to CoPilot |

**Sample Code**

```c#
private void btnResetJurRdSpds_Click(object sender, EventArgs e)
{
  Msg.EVehicleType selectedVehType = ConvertVehicleTypeDropBoxIndexToVehicleType();
  int selSSTIdx = cmbSpeedSetType.SelectedIndex;
  string tmpString = lstJurisdictions.Text;
  Msg.Msg_ResetRoadSpeedSetToDefault((int)selectedVehType, Util.ConvertString(lstJurisdictions.Text));
}
```

* * *

## Msg\_GetTruckAlert

Truck alerts are provided to inform the drivers of hazards on the road ahead, including sharp curves, steep hills, cross winds etc. Use this to receive these alerts via the client application as it decodes truck alert message from the message buffer received through subscription of Msg\_ID\_TruckAlert.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```c
long Msg_GetTruckAlert (void *pBuffer,
                        unsigned long lBufLen,
                        unsigned long &rAlertType,
                        unsigned long &rAlertDistance);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `pBuffer` | The message buffer passed by the system to the user-specified callback function, set by Msg\_UpdateOptions(). |
| `pBufLen` | Buffer length |
| `pAlertType` | Any of the predefined warning type. Please see the description below. If it returns the other alert type then please ignore it. |
| `pAlertDistance` | Distance from the given alert type. Yards – If user setting is Miles, Meters if user setting is Km in CoPilot. |

**Return Value**

-   0 - Buffer is not intended for Msg\_ID\_TruckAlert

-   1 - Successful

**lIdentifier**

```txt
#define Msg_ID_TruckAlert                              0xF100032E
#define TypeID_NoTruckOvertaking                       0
#define TypeID_Legal_RDM_No_UTurn                      1990
#define TypeID_Legal_RDM_No_Left                       1988
#define TypeID_Legal_RDM_No_Right                      1989
#define TypeID_Protected_Overtaking_ExtraLane          1992
#define TypeID_Protected_Overtaking_ExtraLaneRightSide 1993
#define TypeID_Protected_Overtaking_ExtraLaneLeftSide  1994
#define TypeID_RoadNarrows                             1987
#define TypeID_SharpCurveLeft                          1977
#define TypeID_SharpCurveRight                         1978
#define TypeID_SteepHillUpwards                        1982
#define TypeID_SteepHillDownwards                      1981
#define TypeID_LateralWind                             1985
#define TypeID_RiskOfGrounding                         1983
#define TypeID_TreeOverhang                            1986
#define TypeID_TruckPetrolStation                      1979
#define TypeID_TruckRestaurant                         1991
```

***(The following alerts are available in Europe Only)***

| Alert Type | Description | Image |
| --- | --- | --- |
| 0 | No Overtaking | ![No Overtaking icon](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image62.png) |
| 1990 | No UTurn | ![No UTurn icon](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image63.png) |
| 1992 | Protected Overtaking ExtraLane | ![Protected Overtaking ExtraLane icon](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image64.png) |
| 1993 | Protected Overtaking ExtraLaneRight | ![Protected Overtaking ExtraLaneRight icon](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image65.png) |
| 1994 | Protected Overtaking ExtraLaneLeft | ![Protected Overtaking ExtraLaneLeft icon](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image66.png) |
| 1995 | Lane Merge Right | ![Lane Merge Right icon](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image67.png) |
| 1996 | Lane Merge Left | ![Lane Merge Left icon](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image68.png) |
| 1997 | Lane Merge Center | ![Lane Merge Center icon](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image69.png) |
| 1998 | Railway Crossing Protected | ![Railway Crossing Protected icon](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image70.png) |
| 1999 | Railway Crossing Unprotected | ![Railway Crossing Unprotected icon](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image71.png) |
| 1987 | Road Narrows | ![Road Narrows icon](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image72.png) |
| 1988 | No Left Turn | ![No Left Turn icon](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image73.png) |
| 1989 | No Right Turn | ![No Right Turn icon](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image74.png) |
| 1978 | Sharp Curve Left | ![Sharp Curve Left icon](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image75.png) |
| 1977 | Sharp Curve Right | ![Sharp Curve Right icon](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image76.png) |
| 1982 | SteepHill Upwards | ![SteepHill Upwards icon](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image77.png) |
| 1981 | SteepHill Downwards | ![SteepHill Downwards icon](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image78.png) |
| 1985 | Lateral Wind | ![Lateral Wind icon](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image79.png) |
| 1983 | Risk Of Grounding | ![Risk Of Grounding icon](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image80.png) |
| 1980 | Accident Hazard | ![Accident Hazard icon](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image81.png) |
| 1986 | Tree Overhang | ![Tree Overhang icon](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image82.png) |
| 1979 | Truck Petrol Station | ![Truck Petrol Station icon](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image83.png) |

**Note**

Following configuration file is used to enable/disable truck alert:

copilot [user.cfg](https://developer.trimblemaps.com/copilot-navigation/feature-guide/operating-features/configuration-options/#usercfg)

> \[TruckWarnings\]
> “Enabled”= 1/0

-   If 1, it will display Truck alert in CoPilot. If Msg\_ID\_TruckAlerts are subscribed then it will provide real-time truck alerts to the SDK.

-   If 0, it will not display Truck alert in CoPilot. Subscription of Msg\_ID\_TruckAlerts will not be available.

> “TruckAlertsToSDKOnly”=1/0

-   If 1, it will not display Truck alert in CoPilot.

-   If 0, it will display Truck alert in CoPilot assumed that “Enabled” flag is 1.

**Example**

```java
Msg_Subscribe(MSG_ID_TruckAlert);

Msg_UpdateOptions (MSG_ID_TruckAlert, true, false, TruckAlertCallback);

// Receiving side either by callback or through message queue mechanism
void TruckAlertCallback (const char *pBuf,const unsigned long lBufLen) {
  long lAlertType;
  long lAlertDistance
  Msg_GetTruckAlert(pBuf, lBuflen, lAlertType, lAlertDistance);
}
```

Note: lAlertDistance is in yards or meters (depending on user settings miles or km). If no alerts are received from CoPilot, the client application should clear the last alert displayed in 3.5 seconds. Please see sample application for implementation of TruckAlert.

* * *

## Msg\_GetRoutingEvent

Provides event based routing information through subscription of Msg\_ID\_RoutingEvent. The routing information includes, Route Calculation Progress, destination reached event, GPS signal loss, waypoint passed, destination changed event, restricted road event.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

Note: Routing events are divided into different categories to allow the client application to control the notifications that are received. By default the config values for GPSRoutingEvent and TripRoutingEvent are set to = 0 and disabled. By default Restricted RoutingEvents is enabled and set to 1. The default config settings may differ depending on the version of CoPilot that you are running. A breakdown is provided below of the link between the identifiers and the config setting.

To enable the messages, each of the config values noted below should be set to = 1.

```c
> [SDK] <br>
> "GPSRoutingEvent" = 0/1
```

-   MSG\_IDT\_GPS\_NOSIGNAL
-   MSG\_IDT\_GPS\_SEARCHING
-   MSG\_IDT\_GPS\_DETERMINING\_POS
-   MSG\_IDT\_GPS\_SIGNALBACK

```c
> [SDK] <br>
> "TripRoutingEvent"=0/1
```

-   MSG\_IDT\_ROUTECALC\_START

-   MSG\_IDT\_ROUTECALC\_PROGRESS

-   MSG\_IDT\_ROUTECALC\_END

-   MSG\_IDT\_ROUTE\_CALCFAILED

-   MSG\_IDT\_ALTERNATE\_ROUTECALC\_START

-   MSG\_IDT\_ALTERNATE\_ROUTECALC\_END

-   MSG\_IDT\_DESTINATION\_REACHED

-   MSG\_IDT\_WAYPOINT\_PASSED

-   MSG\_IDT\_TRIP\_NOSTOP

-   MSG\_IDT\_TRIP\_CHANGED

-   MSG\_IDT\_DISTUNIT\_CHANGED

-   MSG\_IDT\_ROUTE\_SYNC\_MISMATCH

-   MSG\_IDT\_ROUTE\_SYNC\_CALC\_FINISHED

-   MSG\_ID\_ROUTESYNCPOINTSOFF

-   MSG\_IDT\_TRAFFIC\_DELAY

> \[SDK\]
> “RestrictedRoutingEvent” = 0/1

-   MSG\_IDT\_ROUTE\_RESTRICTEDROAD
-   MSG\_IDT\_ROUTE\_RESTRICTEDDEST
-   MSG\_IDT\_RESTRICTED\_ROAD

**Syntax** (Prototyped in alkmsg.h)

```java
long Msg_GetRoutingEvent (void *pBuffer,
   unsigned long lBufLen,
   unsigned long &rEventType,
   long &rPayload);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `pBuffer` | The message buffer passed by the system to the user-specified callback function, set by Msg\_UpdateOptions(). |
| `pBufLen` | Buffer length |
| `rEventType` | Any of the predefined event. Please see the description below. |
| `rPayload` | If any information attached with event otherwise unused |

**Return Value**

-   0 Buffer is not intended for Msg\_ID\_RoutingEvent.
-   1 Successful

**lIdentifier**

```c++
#define Msg_ID_RoutingEvent 0xf1000126
```

### Msg\_IDT\_ROUTECALC\_START

Route calculation started.

```c++
#define Msg_IDT_ROUTECALC_START 0x0001L
```

### Msg\_IDT\_ROUTECALC\_PROGRESS

Route calculation is in progress.

```c++
#define Msg_IDT_ROUTECALC_PROGRESS 0x0002L
```

### Msg\_IDT\_ROUTECALC\_END

Route calculation finished.

```c++
#define Msg_IDT_ROUTECALC_END 0x0003L
```

### Msg\_IDT\_DESTINATION\_REACHED

User reached to destination.

```c++
#define Msg_IDT_DESTINATION_REACHED 0x0004L
```

### Msg\_IDT\_GPS\_NOSIGNAL

CoPilot detected that there is no GPS signal.

```c++
#define Msg_IDT_GPS_NOSIGNAL 0x0005L
```

### Msg\_IDT\_GPS\_SIGNALBACK

CoPilot detected that GPS signal is back.

```c++
#define Msg_IDT_GPS_SIGNALBACK 0x0006L
```

### Msg\_IDT\_GPS\_DETERMINING\_POS

CoPilot is determining current position.

```c++
#define Msg_IDT_GPS_DETERMINING_POS 0x0007L
```

### Msg\_IDT\_TRIP\_NOSTOP

No stop in the CoPilot itinerary.

```c++
#define Msg_IDT_TRIP_NOSTOP 0x0008L
```

### Msg\_IDT\_GPS\_SEARCHING

CoPilot is searching for a GPS signal.

```c++
#define Msg_IDT_GPS_SEARCHING 0x0009L
```

### Msg\_IDT\_WAYPOINT\_PASSED

One of the waypoints in CoPilot itinerary has been passed.

```c++
#define Msg_IDT_WAYPOINT_PASSED 0x000AL
```

### Msg\_IDT\_TRIP\_CHANGED

CoPilot itinerary changed.

```c++
#define Msg_IDT_TRIP_CHANGED 0x000BL
```

### Msg\_IDT\_ROUTE\_RESTRICTEDDEST

Destination is on a restricted route.

```c++
#define Msg_IDT_ROUTE_RESTRICTEDDEST 0x000DL
```

### Msg\_IDT\_ROUTE\_RESTRICTEDROAD

Route contains restricted road.

```c++
#define Msg_IDT_ROUTE_RESTRICTEDROAD 0x000EL
```

### Msg\_IDT\_ROUTE\_CALCFAILED

Route calculation is failed.

```c++
#define Msg_IDT_ROUTE_CALCFAILED 0x000FL
```

### Msg\_IDT\_RESTRICTED\_ROAD

Restricted road.

```c++
#define Msg_IDT_RESTRICTED_ROAD 0x0010L
```

### Msg\_IDT\_DISTUNIT\_CHANGED

Distance Unit changed.

```c++
#define Msg_IDT_DISTUNIT_CHANGED 0x0011L
```

### Msg\_IDT\_XMILES\_NOTIFICATION

```c++
#define Msg_IDT_XMILES_NOTIFICATION 0x0012L
```

This notification is being sent when user is X miles/kms (based on the unit selected in CoPilot) away from the destination. The user can configure the X distance in 2 ways:

**User.cfg (Static way to change the distance notification settings)**

> \[SDK\] “NotificationXDist” = 2

By using above settings, CoPilot will provide Msg\_IDT\_XMILES\_NOTIFICATION, once user is 0.2 miles/kms away from the destination.

**Using API (Dynamic way to change the distance notification settings)**

The user can use Msg\_ConfigSetIntVal to set the NotificationXDist settings in CoPilot.

E.g. Msg\_ConfigSetIntVal (“SDK”," NotificationXDist “, 20)

By using the above settings, CoPilot will provide Msg\_IDT\_XMILES\_NOTIFICATION, once user is 2 miles/kms away from destination.

**Additional Notes**

-   Value of the NotificationXDist is always in multiplication of 10. If the user wants to have notification at 0.2 miles/kms from the destination, the user needs to pass 2.

-   User can change the notification value at any time. E.g. initially the user sets the notification at 2 mile by using Msg\_ConfigSetIntVal (passing 20). The user gets the notification when user is 2 miles away from destination. Now the user wants to have another notification at 0.3 miles. This notification can be set again by using the Msg\_ConfigSetIntVal by passing 3.

-   Once the value is set, it will be applied for all the destinations. If notification is not required then the user can unsubscribe the routing event or set the value as 0.

-   The user can get the notification once for a given value.e.g.

    -   If the user sets the notification at 0.3 miles and gets the notification at 0.3 mile.
    -   If the user is off route before reaching the destination and travelling away from destination.
    -   When user is back again within 0.3 mile to destination. CoPilot will not send notification as it is already being sent.

### Msg\_IDT\_ROUTE\_SYNC\_MISMATCH

This notification is being sent if RouteSync provided route is not match with planned route by CoPilot.

```c++
#define Msg_IDT_ROUTE_SYNC_MISMATCH 0x0013L
```

### Msg\_IDT\_ROUTE\_SYNC\_CALC\_FINISHED

This notification is being sent on completion of route sync route calculation.

```c++
#define Msg_IDT_ROUTE_SYNC_CALC_FINISHED 0x0015L
```

### Msg\_IDT\_TRAFFIC\_DELAY

This notification is being sent if active traffic is enabled. lPayload contain delay in number of minutes in ETA.

This notification is used with traffic bar and active traffic settings on the CoPilot. This notification is being sent whenever traffic bar is being refresh.

```c++
#define Msg_IDT_TRAFFIC_DELAY 0x0014L
```

**Example**

```java
Msg_Subscribe(MSG_ID_RoutingEvents):
Msg_UpdateOptions(MSG_ID_RoutingEvents, true, false, MyRoutingEventsCallback);

//Receiving side either by callback or through message queue mechanism
void MyRoutingEventCallback(const char *pBuf, const unsigned long lBufLen) {
  long lRoutingEvent, lPayload;
  Msg_GetRoutingEvent(pBuf, lBufLen, lRoutingEvent, lPayload);
}
```

**Notes**

-   Above messages are divided into different categories to allow the client application to control what it wants to receive. By default the values in CoPilot [user.cfg](https://developer.trimblemaps.com/copilot-navigation/feature-guide/operating-features/configuration-options/#usercfg) = 0, as per the example below, as a result the messages will be disabled. To enable the messages the config values should = 1.

| User.cfg Values | MESSAGES DISABLED |
| --- | --- |
| \[SDK\] `"RestrictedRoutingEvent"=0` | Msg\_IDT\_ROUTE\_RESTRICTEDROAD Msg\_IDT\_ROUTE\_RESTRICTEDDEST Msg\_IDT\_RESTRICTED\_ROAD |
| \[SDK\] `"TripRoutingEvent"=0` | Msg\_IDT\_ROUTE\_SYNC\_MISMATCH Msg\_IDT\_ROUTE\_SYNC\_CALC\_FINISHED Msg\_IDT\_TRAFFIC\_DELAY Msg\_ID\_ROUTESYNCPOINTSOFF |

Please note that configurations can be different in different version of CoPilot

-   rPayload is used with Msg\_IDT\_ROUTECALC\_PROGRESS and Msg\_IDT\_DISTUNIT\_CHANGED
-   rPayload when used with Msg\_IDT\_ROUTECALC\_PROGRESS, it is used to show the percentage progress in route calculation.
-   rPayload when used with Msg\_IDT\_DISTUNIT\_CHANGED, indicates when the unit is changed to English (rPayload = 1) or Metric (rPayload = 0).
-   rPayload in Msg\_IDT\_TRAFFIC\_DELAY indicates the number of mins of delay due to traffic in current route.

## Msg\_GetTurnDistances

Provides turn distance information received through a subscription to Msg\_ID\_TurnDist. Turn information includes next and second turn distances.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```java
long Msg_GetTurnDistances(const char *pBuf, const long lBufLen,
    double &dNextTurnDist,
    double &dSecondTurnDist,
    double &dDestDist, double &dAirDist,
    double &dETA);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `pBuf` | The message buffer passed by the system to the user-specified callback function, set by Msg\_UpdateOptions(). |
| `lBufLen` | The size of the message buffer in bytes, passed by the system to the user-specified callback function, set by Msg\_UpdateOptions(). |
| `dNextTurnDist` | The distance in miles or kilometers (depending on user settings) to the next turn. |
| `dSecondTurnDist` | The distance in miles or kilometers (depending on user settings) to the second turn (the turn after the next turn). |
| `dDestDist` | The distance in miles or kilometers (depending on user settings) to the destination along the chosen route. |
| `dAirDist` | The distance in miles or kilometers (depending on user settings) to the destination along an imaginary straight line (“as the crow flies”). |
| `dETA` | The estimated remaining trip time in hours. If ETA difference is 15 minutes it returns 0.25 i.e (15/60) |

**Return Value**

-   Less than or equal to 0 = Failed
-   Greater than 0 = Successful

## Msg\_GetTurnInstructionsEx

Returns turn instruction information received through a subscription to Msg\_ID\_TurnInstructions. Information includes: turn image, street information and street class information. We recommend using Msg\_GetTurnInstructionsEx instead of Msg\_GetTurnInstructions.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```java
long Msg_GetTurnInstructionsEx(const char *pBuf,
                               const long lBufLen,
                               char *pszNextTurn,
                               long lNextTurnLen,
                               char *pszSecondTurn,
                               long lSecondTurnLen,
                               char *pszCurrentStreet,
                               long lCurrentStreetLen,
                               char *pszTurnStreet,
                               long lTurnStreetLen,
                               char *pszTurnAction,
                               long lTurnActionLen,
                               short &lTurnImage,
                               short &lCurrentStreetClass,
                               short &lCurrentStreetRoadSpeed,
                               short &lSecondTurnImage,
                               short &lIsTruckSpeedLimit);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `pBuf` | The message buffer passed by the system to the user-specified callback function, set by Msg\_UpdateOptions(). |
| `lBufLen` | The size of the message buffer in bytes, passed by the system to the user-specified callback function, set by Msg\_UpdateOptions (). |
| `pszNextTurn` | A user-allocated buffer into which text describing the next turn will be copied. |
| `lNextTurnLen` | The size, in bytes, of the user-allocated buffer dereference by pszNextTurn. |
| `pszSecondTurn` | A user-allocated buffer into which text describing the second turn (turn after next turn) will be copied. |
| `lSecondTurnLen` | The size, in bytes, of the user-allocated buffer dereference by pszSecondTurn. |
| `pszCurrentStreet` | A user-allocated buffer into which the name of the current street will be copied. |
| `lCurrentStreetLen` | The size, in bytes, of the user-allocated buffer dereference by pszCurrentStreet. |
| `pszTurnStreet` | A user-allocated buffer into which the name of the next street onto which the user should turn will be copied. |
| `lTurnStreetLen` | The size, in bytes, of the user-allocated buffer dereference by pszTurnStreet. |
| `pszTurnAction` | A user-allocated buffer into which the name of the next action that the user should take will be copied. |
| `lTurnActionLen` | The size, in bytes, of the user-allocated buffer dereference by pszTurnAction. |
| `lTurnImage` | The index of the turn image represented by pszTurnAction. This index can be used to select an appropriate “turn arrow” image for display in the user application. |
| `lCurrentStreetClass` | It contain the class of the current street. For exact type of class please refer TRoadClass enum. |
| `lCurrentStreetRoadSpeed` | It contain the speed limit of the current road. If data does not contain the speed limited then it will return 0. For unlimited speed (Example Germany) value returned is -1. (this is always in miles/hr irrespective of units set in CoPilot) |
| `lSecondTurnImage` | The index of the turn image represented by pszSecondTurn. This index can be used to select an appropriate “turn arrow” image for display in the user application. |
| `lIsTruckSpeedLimit` | It is a Boolean flag which tells whether the lCurrentStreetRoadSpeed is for Truck or not. |

**Table: Turn image codes retrieved using Msg\_GetTurnInstructions()**

| Turn Image Code (Right Drive) | Turn Image Code (Left Drive) | Description | Image |
| --- | --- | --- | --- |
| \-1 | \-1 | No Next Turn |  |
| 0 | 32 | Straight | ![image28](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image28.png) |
| 1 | 33 | Left (90 degrees) | ![image29](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image29.png) |
| 2 | 34 | Right (90 degrees) | ![image30](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image30.png) |
| 3 | 35 | Bear Left | ![image31](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image31.png) |
| 4 | 36 | Bear Right | ![image32](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image32.png) |
| 5 | 37 | Sharp Left | ![image33](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image33.png) |
| 6 | 38 | Sharp Right | ![image34](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image34.png) |
| 7 | 39 | Left U-turn | ![image35](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image35.png) |
| 8 | 40 | Blank | ![image37](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image37.png) |
| 9 | 9 | No GPS signal (image of satellite) | ![image38](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image38.png) |
| 10 | 10 | Final Destination (checkered flag) | ![image39](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image39.png) |
| 16 | 48 | Straight through traffic circle | ![image40](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image40.png) |
| 17 | 49 | Left through traffic circle (270degrees CCW) | ![image42](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image42.png) |
| 18 | 50 | Right through traffic circle (90 degrees CCW) | ![image44](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image44.png) |
| 19 | 51 | Bear Left through traffic circle | ![image46](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image46.png) |
| 20 | 52 | Bear Right through traffic circle | ![image48](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image48.png) |
| 21 | 53 | Sharp Left through traffic circle | ![image50](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image50.png) |
| 22 | 54 | Sharp Right through traffic circle | ![image52](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image52.png) |
| 23 | 55 | U-Turn through traffic circle (180 degrees CCW) | ![image54](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image54.png) |
| 67 | 99 | Merge Right | ![image56](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image56.png) |
| 68 | 100 | Merge Left | ![image57](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image57.png) |
| \>128 | \>128 | Exit from the highway/Motorway | ![image58](https://developer.trimblemaps.com/copilot-navigation/img/sdk-app/image58.png) |

enum TRoadClass

```java
{
   RC_CLOSED = 0,
   RC_INTERSTATE = 1,     //Inter state
   RC_INTERSTATE_NORAMPS, //Inter state with No Ramp
   RC_DIVIDED,            //Divided road
   RC_PRIMARY,            //Primary Road
   RC_FERRY,              //Ferry
   RC_SECONDARY,          //Secondary Road
   RC_RAMP,               //Ramp
   RC_LOCAL,              //Local Street
   RC_MAX
};
```

Note: For determining whether the Exit code is related to left hand drive or right hand drive, please subtract 128 from the returned code. This result should match one of the unique numbers on Left Drive or Right Drive. For Example- Returned Turn Image Code is 130. Subtracting 128 from it will return 2. Now two matches Right Exit (in Right Hand Drive). So it is right hand drive.

**Return Value**

Always returns 1

## Msg\_GetCountryBorderInfo

Decode and retrieve the country border crossing information contained in a message buffer received through a subscription to Msg\_ID\_CountryBorderEvent. For North America region the information relates to crossing a state.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```java
long Msg_GetCountryBorderInfo(void *pBuffer,
                              unsigned long lBufLen,
                              char *pCountryName,
                              unsigned long lCountryNameLen,
                              char* pLanguage,
                              unsigned long lLanguageLen,
                              char *pDriveSide,
                              unsigned long lDriveSideLen,
                              char *pUnit,
                              unsigned long lUnitLen,
                              char *pCurrency,
                              unsigned long lCurrencyLen);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `pBuffer` | The message buffer passed by the system to the user-specified callback function, set by Msg\_UpdateOptions(). |
| `lBufLen` | The size of the message buffer in bytes, passed by the system to the user-specified callback function, set by Msg\_UpdateOptions(). |
| `pCountryName` | A user-allocated buffer to hold the country name or state name for North America region. |
| `lCountryNameLen` | The size of the user-allocated buffer pointed to by pCountryName (128). |
| `pLanguage` | A user-allocated buffer to hold the language |
| `lLanguageLen` | The size of the user-allocated buffer pointed to by pLanguage (64). |
| `pDriveSide` | A user-allocated buffer to hold the Driving Side |
| `lDriveSideLen` | The size of the user-allocated buffer pointed to by pDriveSide (8). |
| `pUnitName` | A user-allocated buffer to hold the unit used |
| `lUnitLen` | The size of the user-allocated buffer pointed to by pUnitName (24). |
| `pCurrency` | A user-allocated buffer to hold the currency used |
| `lCurrencyLen` | The size of the user-allocated buffer pointed to by pCurrency (24). |

**Return Value**

-   Less than or equal to 0 = Failed
-   Greater than 0 = Successful

## Msg\_GetSpeedLimitEvent

Extracts and parses the over-speedlimit or current-speedlimit information buffer from a message buffer. Dependency - Msg\_Subscribe(Msg\_ID\_OverSpeedLimitEvent) OR Msg\_Subscribe(Msg\_ID\_OverSpeedLimitEvent). We recommend using Msg\_GetSpeedLimitEventEx instead of Msg\_GetSpeedLimitEvent

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```java
long Msg_GetSpeedLimitEvent(void *pBuffer,
   unsigned long lBufLen,
   unsigned long &lEventType,
   long &lPayload)
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `pBuffer` | The message buffer passed by the system to the user-specified callback function, set by Msg\_UpdateOptions(). |
| `lBufLen` | The size of the message buffer in bytes, passed by the system to the user-specified callback function, set by Msg\_UpdateOptions(). |
| `lEventType` | This identifier corresponding to the Over Speed limit or Current Speed Limit. It value should be equal to Msg\_IDT\_OVERSPEEDLIMIT or Msg\_IDT\_CURRENTSPEEDLIMIT |
| `lPayload` | if (lEventType) is equal to Msg\_IDT\_OVERSPEEDLIMIT then lPayload signifies whether the speed limit is for truck or not. (1 or 0). Value is 1 when speed limit is truck type and value is 0 when speed limit is non-truck type. |
| if (lEventType) is equal to Msg\_IDT\_CURRENTSPEEDLIMIT then lPayload signifies the actual value of the speed limit. If data does not contain the speed limited then it will return 0. For unlimited speed (Example Germany) value returned is -1. (this is always in miles/hr irrespective of units set in CoPilot) |  |

**Return Value**

-   Less than or equal to 0 = Failed
-   Greater than 0 = Successful

## Msg\_GetSpeedLimitEventEx

Extracts and parses the over-speedlimit or current-speedlimit information buffer from a message buffer. Dependency - Msg\_Subscribe(Msg\_ID\_OverSpeedLimitEvent) OR Msg\_Subscribe(Msg\_ID\_OverSpeedLimitEvent)

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```java
long Msg_GetSpeedLimitEventEx(void *pBuffer,
   unsigned long lBufLen,
   unsigned long &lEventType,
   long &lPayload,
   long &lTruck,
   long &lActual)
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `pBuffer` | The message buffer passed by the system to the user-specified callback function, set by Msg\_UpdateOptions(). |
| `lBufLen` | The size of the message buffer in bytes, passed by the system to the user-specified callback function, set by Msg\_UpdateOptions(). |
| `lEventType` | This identifier corresponding to the Over Speed limit or Current Speed Limit. It value should be equal to Msg\_IDT\_OVERSPEEDLIMIT or Msg\_IDT\_CURRENTSPEEDLIMIT |
| `lPayload` | lPayload signifies the actual value of the speed limit and is always returned in MPH irrespective of the units set in CoPilot). If the data is not speed limited then it will return 0. For unlimited speed (E.g. Germany) the value returned is -1. |
| `lTruck` | Specifies if vehicle is truck (value 1) or non-truck (value 0). |
| `lActual` | If (lEventType) is equal to Msg\_IDT\_OVERSPEEDLIMIT, then lActual signifies the current speed of the vehicle. |

**Return Value**

-   Less than or equal to 0 = Failed
-   Greater than 0 - Successful

### Msg\_ID\_OverSpeedLimitEvent/Msg\_ID\_CurrentSpeedLimitEvent

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

-   Raises an event with message identifier - Msg\_ID\_CurrentSpeedLimitEvent or Msg\_ID\_CurrentSpeedLimitEvent.
-   Use Msg\_GetSpeedLimitEvent (or Msg\_GetSpeedLimitEventEx which is recommended) to decode the data received.
-   For setting the parameter for a Speed Limit warning, use Msg\_CreateGenericInformation, Msg\_GenericInformationAddDetail, Msg\_SendGenericInformation.

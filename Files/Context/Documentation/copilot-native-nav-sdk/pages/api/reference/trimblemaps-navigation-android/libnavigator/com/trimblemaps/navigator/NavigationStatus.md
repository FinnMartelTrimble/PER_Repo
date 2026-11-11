---
title: "NavigationStatus"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/NavigationStatus.html"
fetched_at: "2026-11-04T00:01:06.809Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class NavigationStatus

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class NavigationStatus
     implements Serializable

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public [RouteState](./RouteState.md)` | `[routeState](./NavigationStatus.md#routeState)` |  |
        | `public final [FixLocation](./FixLocation.md)` | `[location](./NavigationStatus.md#location)` |  |
        | `public int` | `[routeIndex](./NavigationStatus.md#routeIndex)` |  |
        | `public int` | `[legIndex](./NavigationStatus.md#legIndex)` |  |
        | `public int` | `[geometryIndex](./NavigationStatus.md#geometryIndex)` |  |
        | `public float` | `[remainingLegDistance](./NavigationStatus.md#remainingLegDistance)` |  |
        | `public long` | `[remainingLegDuration](./NavigationStatus.md#remainingLegDuration)` |  |
        | `public int` | `[stepIndex](./NavigationStatus.md#stepIndex)` |  |
        | `public float` | `[remainingStepDistance](./NavigationStatus.md#remainingStepDistance)` |  |
        | `public long` | `[remainingStepDuration](./NavigationStatus.md#remainingStepDuration)` |  |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[stateMessage](./NavigationStatus.md#stateMessage)` |  |
        | `public final boolean` | `[inTunnel](./NavigationStatus.md#inTunnel)` |  |
        | `public boolean` | `[restrictedAhead](./NavigationStatus.md#restrictedAhead)` |  |
        | `public boolean` | `[restrictedStart](./NavigationStatus.md#restrictedStart)` |  |
        | `public boolean` | `[restrictedDest](./NavigationStatus.md#restrictedDest)` |  |
        | `public final long` | `[predicted](./NavigationStatus.md#predicted)` |  |
        | `public final int` | `[shapeIndex](./NavigationStatus.md#shapeIndex)` |  |
        | `public final int` | `[intersectionIndex](./NavigationStatus.md#intersectionIndex)` |  |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[roadName](./NavigationStatus.md#roadName)` |  |
        | `public final [VoiceInstruction](./VoiceInstruction.md)` | `[voiceInstruction](./NavigationStatus.md#voiceInstruction)` |  |
        | `public final [BannerInstruction](./BannerInstruction.md)` | `[bannerInstruction](./NavigationStatus.md#bannerInstruction)` |  |
        | `public [SpeedLimit](./SpeedLimit.md)` | `[speedLimit](./NavigationStatus.md#speedLimit)` |  |
        | `public [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[FixLocation](./FixLocation.md)>` | `[key_points](./NavigationStatus.md#key_points)` |  |
        | `public [MapMatcherOutput](./MapMatcherOutput.md)` | `[map_matcher_output](./NavigationStatus.md#map_matcher_output)` |  |
        | `public float` | `[offRoadProba](./NavigationStatus.md#offRoadProba)` |  |
        | `public [ActiveGuidanceInfo](./ActiveGuidanceInfo.md)` | `[activeGuidanceInfo](./NavigationStatus.md#activeGuidanceInfo)` |  |
        | `public final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[UpcomingRouteAlert](./UpcomingRouteAlert.md)>` | `[upcomingRouteAlerts](./NavigationStatus.md#upcomingRouteAlerts)` |  |
        | `public final int` | `[nextWaypointIndex](./NavigationStatus.md#nextWaypointIndex)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[NavigationStatus](#NavigationStatus\(com.trimblemaps.navigator.RouteState,com.trimblemaps.navigator.FixLocation,int,int,int,float,long,int,float,long,java.lang.String,boolean,boolean,boolean,boolean,long,int,int,java.lang.String,com.trimblemaps.navigator.VoiceInstruction,com.trimblemaps.navigator.BannerInstruction,com.trimblemaps.navigator.SpeedLimit,java.util.List,com.trimblemaps.navigator.MapMatcherOutput,float,com.trimblemaps.navigator.ActiveGuidanceInfo,java.util.List,int\))([RouteState](./RouteState.md) routeState, [FixLocation](./FixLocation.md) location, int routeIndex, int legIndex, int geometryIndex, float remainingLegDistance, long remainingLegDuration, int stepIndex, float remainingStepDistance, long remainingStepDuration, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) stateMessage, boolean inTunnel, boolean restrictedAhead, boolean restrictedStart, boolean restrictedDest, long predicted, int shapeIndex, int intersectionIndex, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) roadName, [VoiceInstruction](./VoiceInstruction.md) voiceInstruction, [BannerInstruction](./BannerInstruction.md) bannerInstruction, [SpeedLimit](./SpeedLimit.md) speedLimit, [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[FixLocation](./FixLocation.md)> key_points, [MapMatcherOutput](./MapMatcherOutput.md) map_matcher_output, float offRoadProba, [ActiveGuidanceInfo](./ActiveGuidanceInfo.md) activeGuidanceInfo, [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[UpcomingRouteAlert](./UpcomingRouteAlert.md)> upcomingRouteAlerts, int nextWaypointIndex)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[RouteState](./RouteState.md)` | `[getRouteState](./NavigationStatus.md#getRouteState\(\))()` |  |
        | `void` | `[setRouteState](./NavigationStatus.md#setRouteState\(com.trimblemaps.navigator.RouteState\))([RouteState](./RouteState.md) setMe)` |  |
        | `[FixLocation](./FixLocation.md)` | `[getLocation](./NavigationStatus.md#getLocation\(\))()` |  |
        | `int` | `[getRouteIndex](./NavigationStatus.md#getRouteIndex\(\))()` |  |
        | `void` | `[setRouteIndex](./NavigationStatus.md#setRouteIndex\(int\))(int idx)` |  |
        | `int` | `[getLegIndex](./NavigationStatus.md#getLegIndex\(\))()` |  |
        | `void` | `[setLegIndex](./NavigationStatus.md#setLegIndex\(int\))(int idx)` |  |
        | `int` | `[getGeometryIndex](./NavigationStatus.md#getGeometryIndex\(\))()` |  |
        | `void` | `[setGeometryIndex](./NavigationStatus.md#setGeometryIndex\(int\))(int idx)` |  |
        | `float` | `[getRemainingLegDistance](./NavigationStatus.md#getRemainingLegDistance\(\))()` |  |
        | `void` | `[setRemainingLegDistance](./NavigationStatus.md#setRemainingLegDistance\(float\))(float dist)` |  |
        | `long` | `[getRemainingLegDuration](./NavigationStatus.md#getRemainingLegDuration\(\))()` |  |
        | `void` | `[setRemainingLegDuration](./NavigationStatus.md#setRemainingLegDuration\(long\))(long dist)` |  |
        | `int` | `[getStepIndex](./NavigationStatus.md#getStepIndex\(\))()` |  |
        | `void` | `[setStepIndex](./NavigationStatus.md#setStepIndex\(int\))(int idx)` |  |
        | `float` | `[getRemainingStepDistance](./NavigationStatus.md#getRemainingStepDistance\(\))()` |  |
        | `void` | `[setRemainingStepDistance](./NavigationStatus.md#setRemainingStepDistance\(float\))(float dist)` |  |
        | `long` | `[getRemainingStepDuration](./NavigationStatus.md#getRemainingStepDuration\(\))()` |  |
        | `void` | `[setRemainingStepDuration](./NavigationStatus.md#setRemainingStepDuration\(long\))(long dist)` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getStateMessage](./NavigationStatus.md#getStateMessage\(\))()` |  |
        | `boolean` | `[getInTunnel](./NavigationStatus.md#getInTunnel\(\))()` |  |
        | `boolean` | `[getRestrictedAhead](./NavigationStatus.md#getRestrictedAhead\(\))()` |  |
        | `boolean` | `[getRestrictedStart](./NavigationStatus.md#getRestrictedStart\(\))()` |  |
        | `boolean` | `[getRestrictedDest](./NavigationStatus.md#getRestrictedDest\(\))()` |  |
        | `long` | `[getPredicted](./NavigationStatus.md#getPredicted\(\))()` |  |
        | `int` | `[getShapeIndex](./NavigationStatus.md#getShapeIndex\(\))()` |  |
        | `int` | `[getIntersectionIndex](./NavigationStatus.md#getIntersectionIndex\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getRoadName](./NavigationStatus.md#getRoadName\(\))()` |  |
        | `[VoiceInstruction](./VoiceInstruction.md)` | `[getVoiceInstruction](./NavigationStatus.md#getVoiceInstruction\(\))()` |  |
        | `[BannerInstruction](./BannerInstruction.md)` | `[getBannerInstruction](./NavigationStatus.md#getBannerInstruction\(\))()` |  |
        | `[SpeedLimit](./SpeedLimit.md)` | `[getSpeedLimit](./NavigationStatus.md#getSpeedLimit\(\))()` |  |
        | `[List](https://developer.android.com/reference/kotlin/java/util/List.html)<[FixLocation](./FixLocation.md)>` | `[getKey_points](./NavigationStatus.md#getKey_points\(\))()` |  |
        | `void` | `[setKey_points](./NavigationStatus.md#setKey_points\(java.util.List\))([List](https://developer.android.com/reference/kotlin/java/util/List.html)<[FixLocation](./FixLocation.md)> pts)` |  |
        | `[MapMatcherOutput](./MapMatcherOutput.md)` | `[getMap_matcher_output](./NavigationStatus.md#getMap_matcher_output\(\))()` |  |
        | `float` | `[getOffRoadProba](./NavigationStatus.md#getOffRoadProba\(\))()` |  |
        | `[ActiveGuidanceInfo](./ActiveGuidanceInfo.md)` | `[getActiveGuidanceInfo](./NavigationStatus.md#getActiveGuidanceInfo\(\))()` |  |
        | `void` | `[setActiveGuidanceInfo](./NavigationStatus.md#setActiveGuidanceInfo\(com.trimblemaps.navigator.ActiveGuidanceInfo\))([ActiveGuidanceInfo](./ActiveGuidanceInfo.md) info)` |  |
        | `[List](https://developer.android.com/reference/kotlin/java/util/List.html)<[UpcomingRouteAlert](./UpcomingRouteAlert.md)>` | `[getUpcomingRouteAlerts](./NavigationStatus.md#getUpcomingRouteAlerts\(\))()` |  |
        | `int` | `[getNextWaypointIndex](./NavigationStatus.md#getNextWaypointIndex\(\))()` |  |
        | `boolean` | `[equals](./NavigationStatus.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./NavigationStatus.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./NavigationStatus.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### NavigationStatus

            ```
            NavigationStatus(RouteState routeState, FixLocation location, int routeIndex, int legIndex, int geometryIndex, float remainingLegDistance, long remainingLegDuration, int stepIndex, float remainingStepDistance, long remainingStepDuration, String stateMessage, boolean inTunnel, boolean restrictedAhead, boolean restrictedStart, boolean restrictedDest, long predicted, int shapeIndex, int intersectionIndex, String roadName, VoiceInstruction voiceInstruction, BannerInstruction bannerInstruction, SpeedLimit speedLimit, List<FixLocation> key_points, MapMatcherOutput map_matcher_output, float offRoadProba, ActiveGuidanceInfo activeGuidanceInfo, List<UpcomingRouteAlert> upcomingRouteAlerts, int nextWaypointIndex)
            ```

    -   ### Method Detail

        -   #### getRouteState

            ```
            @NonNull() RouteState getRouteState()
            ```

        -   #### setRouteState

            ```
             void setRouteState(RouteState setMe)
            ```

        -   #### getLocation

            ```
            @NonNull() FixLocation getLocation()
            ```

        -   #### getRouteIndex

            ```
             int getRouteIndex()
            ```

        -   #### setRouteIndex

            ```
             void setRouteIndex(int idx)
            ```

        -   #### getLegIndex

            ```
             int getLegIndex()
            ```

        -   #### setLegIndex

            ```
             void setLegIndex(int idx)
            ```

        -   #### getGeometryIndex

            ```
             int getGeometryIndex()
            ```

        -   #### setGeometryIndex

            ```
             void setGeometryIndex(int idx)
            ```

        -   #### getRemainingLegDistance

            ```
             float getRemainingLegDistance()
            ```

        -   #### setRemainingLegDistance

            ```
             void setRemainingLegDistance(float dist)
            ```

        -   #### getRemainingLegDuration

            ```
             long getRemainingLegDuration()
            ```

        -   #### setRemainingLegDuration

            ```
             void setRemainingLegDuration(long dist)
            ```

        -   #### getStepIndex

            ```
             int getStepIndex()
            ```

        -   #### setStepIndex

            ```
             void setStepIndex(int idx)
            ```

        -   #### getRemainingStepDistance

            ```
             float getRemainingStepDistance()
            ```

        -   #### setRemainingStepDistance

            ```
             void setRemainingStepDistance(float dist)
            ```

        -   #### getRemainingStepDuration

            ```
             long getRemainingStepDuration()
            ```

        -   #### setRemainingStepDuration

            ```
             void setRemainingStepDuration(long dist)
            ```

        -   #### getStateMessage

            ```
            @NonNull() String getStateMessage()
            ```

        -   #### getInTunnel

            ```
             boolean getInTunnel()
            ```

        -   #### getRestrictedAhead

            ```
             boolean getRestrictedAhead()
            ```

        -   #### getRestrictedStart

            ```
             boolean getRestrictedStart()
            ```

        -   #### getRestrictedDest

            ```
             boolean getRestrictedDest()
            ```

        -   #### getPredicted

            ```
             long getPredicted()
            ```

        -   #### getShapeIndex

            ```
             int getShapeIndex()
            ```

        -   #### getIntersectionIndex

            ```
             int getIntersectionIndex()
            ```

        -   #### getRoadName

            ```
            @NonNull() String getRoadName()
            ```

        -   #### getVoiceInstruction

            ```
            @Nullable() VoiceInstruction getVoiceInstruction()
            ```

        -   #### getBannerInstruction

            ```
            @Nullable() BannerInstruction getBannerInstruction()
            ```

        -   #### getSpeedLimit

            ```
            @Nullable() SpeedLimit getSpeedLimit()
            ```

        -   #### getKey\_points

            ```
            @NonNull() List<FixLocation> getKey_points()
            ```

        -   #### setKey\_points

            ```
             void setKey_points(List<FixLocation> pts)
            ```

        -   #### getMap\_matcher\_output

            ```
            @NonNull() MapMatcherOutput getMap_matcher_output()
            ```

        -   #### getOffRoadProba

            ```
             float getOffRoadProba()
            ```

        -   #### getActiveGuidanceInfo

            ```
            @Nullable() ActiveGuidanceInfo getActiveGuidanceInfo()
            ```

        -   #### setActiveGuidanceInfo

            ```
             void setActiveGuidanceInfo(ActiveGuidanceInfo info)
            ```

        -   #### getUpcomingRouteAlerts

            ```
            @NonNull() List<UpcomingRouteAlert> getUpcomingRouteAlerts()
            ```

        -   #### getNextWaypointIndex

            ```
             int getNextWaypointIndex()
            ```

        -   #### equals

            ```
             boolean equals(Object object)
            ```

        -   #### hashCode

            ```
             int hashCode()
            ```

        -   #### toString

            ```
             String toString()
            ```

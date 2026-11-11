---
title: "TrimbleNativeNavigatorImpl"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigation/navigator/internal/TrimbleNativeNavigatorImpl.html"
fetched_at: "2026-11-04T00:00:53.955Z"
---

Package [com.trimblemaps.navigation.navigator.internal](./package-summary.md)

## Object TrimbleNativeNavigatorImpl

-   **All Implemented Interfaces:**

    `com.trimblemaps.navigation.navigator.internal.TrimbleMapsNativeNavigator`

    * * *

    ```
    public class TrimbleNativeNavigatorImpl
     implements TrimbleMapsNativeNavigator

    ```

    Default implementation of [TrimbleMapsNativeNavigator](./TrimbleMapsNativeNavigator.md) interface.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final static [TrimbleNativeNavigatorImpl](./TrimbleNativeNavigatorImpl.md)` | `[INSTANCE](./TrimbleNativeNavigatorImpl.md#INSTANCE)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[TrimbleNativeNavigatorImpl](./TrimbleNativeNavigatorImpl.md)` | `[create](./TrimbleNativeNavigatorImpl.md#create\(com.trimblemaps.navigation.base.options.DeviceProfile,com.trimblemaps.navigator.NavigatorConfig\))(DeviceProfile deviceProfile, [NavigatorConfig](../../../navigator/NavigatorConfig.md) navigatorConfig)` | Create or reset resources. |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[resetRideSession](./TrimbleNativeNavigatorImpl.md#resetRideSession\(\))()` | Reset the navigator state with the same configuration. |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[updateLocation](./TrimbleNativeNavigatorImpl.md#updateLocation\(android.location.Location\))([Location](https://developer.android.com/reference/kotlin/android/location/Location.html) rawLocation)` | Passes in the current raw location of the user. |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[updateSensorData](./TrimbleNativeNavigatorImpl.md#updateSensorData\(com.trimblemaps.navigator.SensorData\))([SensorData](../../../navigator/SensorData.md) sensorData)` | Passes in the current sensor data of the user. |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[checkInDataGrid](./TrimbleNativeNavigatorImpl.md#checkInDataGrid\(android.location.Location\))([Location](https://developer.android.com/reference/kotlin/android/location/Location.html) rawLocation)` |  |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onNetworkStatusChanged](./TrimbleNativeNavigatorImpl.md#onNetworkStatusChanged\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) network)` |  |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[retryMapDownload](./TrimbleNativeNavigatorImpl.md#retryMapDownload\(\))()` |  |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setRetryMapDownload](./TrimbleNativeNavigatorImpl.md#setRetryMapDownload\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) retry)` |  |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setAvailableStorageMB](./TrimbleNativeNavigatorImpl.md#setAvailableStorageMB\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) storageSpaceMB)` |  |
        | `[TripStatus](./TripStatus.md)` | `[getStatus](./TrimbleNativeNavigatorImpl.md#getStatus\(java.lang.Long\))([Long](https://developer.android.com/reference/kotlin/java/lang/Long.html) navigatorPredictionMillis)` | Gets the status as an offset in time from the last fixed location. |
        | `[RouteInitInfo](./RouteInitInfo.md)` | `[setRoute](./TrimbleNativeNavigatorImpl.md#setRoute\(com.trimblemaps.api.directions.v1.models.DirectionsRoute,java.lang.Integer\))(DirectionsRoute route, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) legIndex)` | Sets the route path for the navigator to process. |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[updateAnnotations](./TrimbleNativeNavigatorImpl.md#updateAnnotations\(java.lang.String,java.lang.Integer,java.lang.Integer,java.lang.Integer,kotlin.collections.ArrayList,com.trimblemaps.nativelib.NavigatorCallback\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) legAnnotationJson, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) routeIndex, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) legIndex, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) geometryStartIndex, [ArrayList](https://developer.android.com/reference/kotlin/java/util/ArrayList.html)<[String](https://developer.android.com/reference/kotlin/java/lang/String.html)> fasterAlternates, NavigatorCallback cb)` | Updates annotations so that subsequent calls to getStatus will reflect the most current annotations for the route. |
        | `[BannerInstruction](../../../navigator/BannerInstruction.md)` | `[getBannerInstruction](./TrimbleNativeNavigatorImpl.md#getBannerInstruction\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) index)` | Gets the banner at a specific step index in the route. |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getRouteGeometryWithBuffer](./TrimbleNativeNavigatorImpl.md#getRouteGeometryWithBuffer\(java.lang.Float,java.lang.Short\))([Float](https://developer.android.com/reference/kotlin/java/lang/Float.html) gridSize, [Short](https://developer.android.com/reference/kotlin/java/lang/Short.html) bufferDilation)` | Gets a polygon around the currently loaded route. |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[updateLegIndex](./TrimbleNativeNavigatorImpl.md#updateLegIndex\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) legIndex)` | Follows a new leg of the already loaded directions. |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[cacheLastRoute](./TrimbleNativeNavigatorImpl.md#cacheLastRoute\(\))()` | Caches tiles around the last set route |
        | `[Long](https://developer.android.com/reference/kotlin/java/lang/Long.html)` | `[unpackTiles](./TrimbleNativeNavigatorImpl.md#unpackTiles\(java.lang.String,java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) tarPath, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) destinationPath)` | Passes in an input path to the tar file and output path. |
        | `[Long](https://developer.android.com/reference/kotlin/java/lang/Long.html)` | `[removeTiles](./TrimbleNativeNavigatorImpl.md#removeTiles\(java.lang.String,com.trimblemaps.geojson.Point,com.trimblemaps.geojson.Point\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) tilePath, Point southwest, Point northeast)` | Removes tiles wholly within the supplied bounding box. |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getHistory](./TrimbleNativeNavigatorImpl.md#getHistory\(\))()` | Gets the history of state-changing calls to the navigator. |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[toggleHistory](./TrimbleNativeNavigatorImpl.md#toggleHistory\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) isEnabled)` | Toggles the recording of history on or off. |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[addHistoryEvent](./TrimbleNativeNavigatorImpl.md#addHistoryEvent\(java.lang.String,java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) eventType, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) eventJsonProperties)` | Adds a custom event to the navigator's history. |
        | `[VoiceInstruction](../../../navigator/VoiceInstruction.md)` | `[getVoiceInstruction](./TrimbleNativeNavigatorImpl.md#getVoiceInstruction\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) index)` | Gets the voice instruction at a specific step index in the route. |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setElectronicHorizonObserver](./TrimbleNativeNavigatorImpl.md#setElectronicHorizonObserver\(com.trimblemaps.navigator.ElectronicHorizonObserver\))([ElectronicHorizonObserver](../../../navigator/ElectronicHorizonObserver.md) eHorizonObserver)` | Sets the Electronic Horizon observer |
        | `final NativeFixLocation` | `[toNativeFixLocation](./TrimbleNativeNavigatorImpl.md#toNativeFixLocation\(android.location.Location\))([Location](https://developer.android.com/reference/kotlin/android/location/Location.html) $self)` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### create

            ```
             TrimbleNativeNavigatorImpl create(DeviceProfile deviceProfile, NavigatorConfig navigatorConfig)
            ```

            Create or reset resources. This must be called before calling any functions within TrimbleMapsNativeNavigatorImpl

        -   #### resetRideSession

            ```
             Unit resetRideSession()
            ```

            Reset the navigator state with the same configuration. The location becomes unknown, but the [NavigatorConfig](../../../navigator/NavigatorConfig.md) stays the same. This can be used to transport the navigator to a new location.

        -   #### updateLocation

            ```
             Boolean updateLocation(Location rawLocation)
            ```

            Passes in the current raw location of the user.

            **Parameters:**

            `rawLocation` - The current raw [Location](https://developer.android.com/reference/kotlin/android/location/Location.html) of user.

        -   #### updateSensorData

            ```
             Boolean updateSensorData(SensorData sensorData)
            ```

            Passes in the current sensor data of the user.

            **Parameters:**

            `sensorData` - The current sensor data of user.

        -   #### checkInDataGrid

            ```
             Boolean checkInDataGrid(Location rawLocation)
            ```

        -   #### onNetworkStatusChanged

            ```
             Unit onNetworkStatusChanged(Boolean network)
            ```

        -   #### retryMapDownload

            ```
             Unit retryMapDownload()
            ```

        -   #### setRetryMapDownload

            ```
             Unit setRetryMapDownload(Boolean retry)
            ```

        -   #### setAvailableStorageMB

            ```
             Unit setAvailableStorageMB(Double storageSpaceMB)
            ```

        -   #### getStatus

            ```
             TripStatus getStatus(Long navigatorPredictionMillis)
            ```

            Gets the status as an offset in time from the last fixed location. This allows the caller to get predicted statuses in the future along the route if the device is unable to get fixed locations. Poor reception would be one reason.

            This method uses previous fixes to snap the user's location to the route and verify that the user is still on the route. This method also determines if an instruction needs to be called out for the user.

            **Parameters:**

            `navigatorPredictionMillis` - millis for navigation status predictions.

        -   #### setRoute

            ```
             RouteInitInfo setRoute(DirectionsRoute route, Integer legIndex)
            ```

            Sets the route path for the navigator to process. Returns initialized route state if no errors occurred. Otherwise, it returns a invalid route state.

            **Parameters:**

            `route` - DirectionsRoute to follow.

            `legIndex` - Which leg to follow

        -   #### updateAnnotations

            ```
             Boolean updateAnnotations(String legAnnotationJson, Integer routeIndex, Integer legIndex, Integer geometryStartIndex, ArrayList<String> fasterAlternates, NavigatorCallback cb)
            ```

            Updates annotations so that subsequent calls to getStatus will reflect the most current annotations for the route.

            **Parameters:**

            `legAnnotationJson` - A string containing the json/pbf annotations

            `routeIndex` - Which route to apply the annotation update to

            `legIndex` - Which leg to apply the annotation update to

        -   #### getBannerInstruction

            ```
             BannerInstruction getBannerInstruction(Integer index)
            ```

            Gets the banner at a specific step index in the route. If there is no banner at the specified index method return *null*.

            **Parameters:**

            `index` - Which step you want to get [BannerInstruction](../../../navigator/BannerInstruction.md) for

        -   #### getRouteGeometryWithBuffer

            ```
             String getRouteGeometryWithBuffer(Float gridSize, Short bufferDilation)
            ```

            Gets a polygon around the currently loaded route. The method uses a bitmap approach in which you specify a grid size (pixel size) and a dilation (how many pixels) to expand the initial grid cells that are intersected by the route.

            **Parameters:**

            `gridSize` - the size of the individual grid cells

            `bufferDilation` - the number of pixels to dilate the initial intersection by it can be thought of as controlling the halo thickness around the route

        -   #### updateLegIndex

            ```
             Boolean updateLegIndex(Integer legIndex)
            ```

            Follows a new leg of the already loaded directions. Returns an initialized navigation status if no errors occurred otherwise, it returns an invalid navigation status state.

            **Parameters:**

            `legIndex` - new leg index

        -   #### cacheLastRoute

            ```
             Unit cacheLastRoute()
            ```

            Caches tiles around the last set route

        -   #### unpackTiles

            ```
             Long unpackTiles(String tarPath, String destinationPath)
            ```

            Passes in an input path to the tar file and output path.

            **Parameters:**

            `tarPath` - The path to the packed tiles.

            `destinationPath` - The path to the unpacked files.

        -   #### removeTiles

            ```
             Long removeTiles(String tilePath, Point southwest, Point northeast)
            ```

            Removes tiles wholly within the supplied bounding box. If the tile is not contained completely within the bounding box, it will remain in the cache. After removing files from the cache, any routers should be reconfigured to synchronize their in-memory cache with the disk.

            **Parameters:**

            `tilePath` - The path to the tiles.

            `southwest` - The lower left coord of the bounding box.

            `northeast` - The upper right coord of the bounding box.

        -   #### getHistory

            ```
             String getHistory()
            ```

            Gets the history of state-changing calls to the navigator. This can be used to replay a sequence of events for the purpose of bug fixing.

        -   #### toggleHistory

            ```
             Unit toggleHistory(Boolean isEnabled)
            ```

            Toggles the recording of history on or off. Toggling will reset all history calls [getHistory](./TrimbleNativeNavigatorImpl.md#getHistory\(\)) first before toggling to retain a copy.

            **Parameters:**

            `isEnabled` - set this to true to turn on history recording and false to turn it off

        -   #### addHistoryEvent

            ```
             Unit addHistoryEvent(String eventType, String eventJsonProperties)
            ```

            Adds a custom event to the navigator's history. This can be useful to log things that happen during navigation that are specific to your application.

            **Parameters:**

            `eventType` - the event type in the events log for your custom event

            `eventJsonProperties` - the json to attach to the "properties" key of the event

        -   #### getVoiceInstruction

            ```
             VoiceInstruction getVoiceInstruction(Integer index)
            ```

            Gets the voice instruction at a specific step index in the route. If there is no voice instruction at the specified index, *null* is returned.

            **Parameters:**

            `index` - Which step you want to get [VoiceInstruction](../../../navigator/VoiceInstruction.md) for

        -   #### setElectronicHorizonObserver

            ```
             Unit setElectronicHorizonObserver(ElectronicHorizonObserver eHorizonObserver)
            ```

            Sets the Electronic Horizon observer

        -   #### toNativeFixLocation

            ```
             final NativeFixLocation toNativeFixLocation(Location $self)
            ```

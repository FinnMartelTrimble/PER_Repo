---
title: "ReplayLocationEngine 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/replay/ReplayLocationEngine.html"
fetched_at: "2026-11-03T23:53:57.224Z"
---

Package [com.trimblemaps.navigation.core.replay](./package-summary.md)

## Class ReplayLocationEngine

-   **All Implemented Interfaces:**

    `com.trimblemaps.android.core.location.LocationEngine` , `com.trimblemaps.navigation.core.replay.history.ReplayEventsObserver`

    * * *

    ```
    public final class ReplayLocationEngine
     implements LocationEngine, ReplayEventsObserver

    ```

    Location Engine for replaying route history.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[ReplayLocationEngine](#ReplayLocationEngine\(com.trimblemaps.navigation.core.replay.TrimbleMapsReplayer\))([TrimbleMapsReplayer](./TrimbleMapsReplayer.md) trimbleMapsReplayer)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[requestLocationUpdates](./ReplayLocationEngine.md#requestLocationUpdates\(com.trimblemaps.android.core.location.LocationEngineRequest,com.trimblemaps.navigation.core.replay.EngineCallback,android.os.Looper\))(LocationEngineRequest request, LocationEngineCallback<LocationEngineResult> callback, [Looper](https://developer.android.com/reference/kotlin/android/os/Looper.html) looper)` | Requests location updates with a callback on the specified Looper thread. |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[requestLocationUpdates](./ReplayLocationEngine.md#requestLocationUpdates\(com.trimblemaps.android.core.location.LocationEngineRequest,android.app.PendingIntent\))(LocationEngineRequest request, [PendingIntent](https://developer.android.com/reference/kotlin/android/app/PendingIntent.html) pendingIntent)` | Requests location updates with callback on the specified PendingIntent. |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[removeLocationUpdates](./ReplayLocationEngine.md#removeLocationUpdates\(com.trimblemaps.navigation.core.replay.EngineCallback\))(LocationEngineCallback<LocationEngineResult> callback)` | Removes location updates for the given location engine callback. |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[removeLocationUpdates](./ReplayLocationEngine.md#removeLocationUpdates\(android.app.PendingIntent\))([PendingIntent](https://developer.android.com/reference/kotlin/android/app/PendingIntent.html) pendingIntent)` | Removes location updates for the given pending intent. |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[getLastLocation](./ReplayLocationEngine.md#getLastLocation\(com.trimblemaps.navigation.core.replay.EngineCallback\))(LocationEngineCallback<LocationEngineResult> callback)` | Returns the most recent location currently available. |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[replayEvents](./ReplayLocationEngine.md#replayEvents\(java.util.List\))([List](https://developer.android.com/reference/kotlin/java/util/List.html)<[ReplayEventBase](./history/ReplayEventBase.md)> replayEvents)` | Called with all events that occurred within a time window during replay |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### ReplayLocationEngine

            ```
            ReplayLocationEngine(TrimbleMapsReplayer trimbleMapsReplayer)
            ```

    -   ### Method Detail

        -   #### requestLocationUpdates

            ```
             Unit requestLocationUpdates(LocationEngineRequest request, LocationEngineCallback<LocationEngineResult> callback, Looper looper)
            ```

            Requests location updates with a callback on the specified Looper thread.

        -   #### requestLocationUpdates

            ```
             Unit requestLocationUpdates(LocationEngineRequest request, PendingIntent pendingIntent)
            ```

            Requests location updates with callback on the specified PendingIntent.

        -   #### removeLocationUpdates

            ```
             Unit removeLocationUpdates(LocationEngineCallback<LocationEngineResult> callback)
            ```

            Removes location updates for the given location engine callback.

            It is recommended to remove location requests when the activity is in a paused or stopped state, doing so helps battery performance.

        -   #### removeLocationUpdates

            ```
             Unit removeLocationUpdates(PendingIntent pendingIntent)
            ```

            Removes location updates for the given pending intent.

            It is recommended to remove location requests when the activity is in a paused or stopped state, doing so helps battery performance.

        -   #### getLastLocation

            ```
             Unit getLastLocation(LocationEngineCallback<LocationEngineResult> callback)
            ```

            Returns the most recent location currently available.

            If a location is not available, which should happen very rarely, null will be returned.

        -   #### replayEvents

            ```
             Unit replayEvents(List<ReplayEventBase> replayEvents)
            ```

            Called with all events that occurred within a time window during replay

            **Parameters:**

            `replayEvents` - events in chronological order, index 0 being the oldest

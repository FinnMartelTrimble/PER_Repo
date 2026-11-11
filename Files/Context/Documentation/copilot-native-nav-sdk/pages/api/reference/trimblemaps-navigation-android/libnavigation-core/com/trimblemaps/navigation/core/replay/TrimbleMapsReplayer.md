---
title: "TrimbleMapsReplayer 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/replay/TrimbleMapsReplayer.html"
fetched_at: "2026-11-03T23:53:58.888Z"
---

Package [com.trimblemaps.navigation.core.replay](./package-summary.md)

## Class TrimbleMapsReplayer

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class TrimbleMapsReplayer

    ```

    This class is similar to a music player. It will include controls like play, pause, seek.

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
        | `[TrimbleMapsReplayer](#TrimbleMapsReplayer\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [TrimbleMapsReplayer](./TrimbleMapsReplayer.md)` | `[pushEvents](./TrimbleMapsReplayer.md#pushEvents\(java.util.List\))([List](https://developer.android.com/reference/kotlin/java/util/List.html)<[ReplayEventBase](./history/ReplayEventBase.md)> events)` | Appends events to be replayed. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[clearEvents](./TrimbleMapsReplayer.md#clearEvents\(\))()` | Stops the player, seeks to the beginning, and clears all replay events. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[registerObserver](./TrimbleMapsReplayer.md#registerObserver\(com.trimblemaps.navigation.core.replay.history.ReplayEventsObserver\))([ReplayEventsObserver](./history/ReplayEventsObserver.md) observer)` | Register replay event observers. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[unregisterObserver](./TrimbleMapsReplayer.md#unregisterObserver\(com.trimblemaps.navigation.core.replay.history.ReplayEventsObserver\))([ReplayEventsObserver](./history/ReplayEventsObserver.md) observer)` | Remove registered observers. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[unregisterObservers](./TrimbleMapsReplayer.md#unregisterObservers\(\))()` | Remove all registered observers. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[play](./TrimbleMapsReplayer.md#play\(\))()` | This will begin playing the [ReplayEventBase](./history/ReplayEventBase.md) and notifying observers registered via [registerObserver](./TrimbleMapsReplayer.md#registerObserver\(com.trimblemaps.navigation.core.replay.history.ReplayEventsObserver\)) |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[stop](./TrimbleMapsReplayer.md#stop\(\))()` | Stop playing all remaining and incoming events. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[playbackSpeed](./TrimbleMapsReplayer.md#playbackSpeed\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) scale)` | This determines the speed of event playback. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[playFirstLocation](./TrimbleMapsReplayer.md#playFirstLocation\(\))()` | When initializing or testing an app, it is needed and useful to decide a code location to play the first location from GPS. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[pushRealLocation](./TrimbleMapsReplayer.md#pushRealLocation\(android.content.Context,java.lang.Double\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context, [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) eventTimestamp)` | When initializing or testing an app, it is needed and useful to push a device location. |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[durationSeconds](./TrimbleMapsReplayer.md#durationSeconds\(\))()` | The duration of the replay. |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[eventSeconds](./TrimbleMapsReplayer.md#eventSeconds\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) eventTimestamp)` | The time of an event, relative to the duration of the replay. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[seekTo](./TrimbleMapsReplayer.md#seekTo\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) replayTime)` | Seek to a time to play from. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[seekTo](./TrimbleMapsReplayer.md#seekTo\(com.trimblemaps.navigation.core.replay.history.ReplayEventBase\))([ReplayEventBase](./history/ReplayEventBase.md) replayEvent)` | Seek to the event you want to play from. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[finish](./TrimbleMapsReplayer.md#finish\(\))()` | Convenience function to stop, remove listeners, and clean up the player. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### TrimbleMapsReplayer

            ```
            TrimbleMapsReplayer()
            ```

    -   ### Method Detail

        -   #### pushEvents

            ```
             final TrimbleMapsReplayer pushEvents(List<ReplayEventBase> events)
            ```

            Appends events to be replayed. Notice the basis of your ReplayEventBase.eventTimestamp. When they are drastically different, you may need to [seekTo](./TrimbleMapsReplayer.md#seekTo\(java.lang.Double\)) events.

            **Parameters:**

            `events` - the events to be replayed.

        -   #### clearEvents

            ```
             final Unit clearEvents()
            ```

            Stops the player, seeks to the beginning, and clears all replay events. In order to start playing a new route, [pushEvents](./TrimbleMapsReplayer.md#pushEvents\(java.util.List\)) and then [play](./TrimbleMapsReplayer.md#play\(\)).

        -   #### registerObserver

            ```
             final Unit registerObserver(ReplayEventsObserver observer)
            ```

            Register replay event observers.

            **Parameters:**

            `observer` - the observer registered

        -   #### unregisterObserver

            ```
             final Unit unregisterObserver(ReplayEventsObserver observer)
            ```

            Remove registered observers.

            **Parameters:**

            `observer` - the observer being removed

        -   #### unregisterObservers

            ```
             final Unit unregisterObservers()
            ```

            Remove all registered observers. If the player is still playing, none of the events will be observed.

        -   #### play

            ```
             final Unit play()
            ```

            This will begin playing the [ReplayEventBase](./history/ReplayEventBase.md) and notifying observers registered via [registerObserver](./TrimbleMapsReplayer.md#registerObserver\(com.trimblemaps.navigation.core.replay.history.ReplayEventsObserver\))

        -   #### stop

            ```
             final Unit stop()
            ```

            Stop playing all remaining and incoming events. To play events, you must restart the player by calling [play](./TrimbleMapsReplayer.md#play\(\)).

        -   #### playbackSpeed

            ```
             final Unit playbackSpeed(Double scale)
            ```

            This determines the speed of event playback. Default is 1.0 for 1x playback speed.

            For faster playback, use values greater than one such as 2x, 3x or even 4x. For slower playback, use values between 0 and 1; 0.25 will replay at 1/4th speed. To pause playback, use 0.0

            Negative (going backwards), is not supported. Use [seekTo](./TrimbleMapsReplayer.md#seekTo\(java.lang.Double\)) to go back in time.

        -   #### playFirstLocation

            ```
             final Unit playFirstLocation()
            ```

            When initializing or testing an app, it is needed and useful to decide a code location to play the first location from GPS. When it is early, you may crash. When it is late, you may start in null island - LatLng(0,0). Use this function to play the first location received from your LocationEngine.

        -   #### pushRealLocation

            ```
             final Unit pushRealLocation(Context context, Double eventTimestamp)
            ```

            When initializing or testing an app, it is needed and useful to push a device location. This helper function can be used to push the actual location into the replayer.

        -   #### durationSeconds

            ```
             final Double durationSeconds()
            ```

            The duration of the replay. This value will be between 0.0 and the total duration.

        -   #### eventSeconds

            ```
             final Double eventSeconds(Double eventTimestamp)
            ```

            The time of an event, relative to the duration of the replay.

        -   #### seekTo

            ```
             final Unit seekTo(Double replayTime)
            ```

            Seek to a time to play from.

            **Parameters:**

            `replayTime` - time in seconds between 0.

        -   #### seekTo

            ```
             final Unit seekTo(ReplayEventBase replayEvent)
            ```

            Seek to the event you want to play from.

            **Parameters:**

            `replayEvent` - an event that has been pushed to [pushEvents](./TrimbleMapsReplayer.md#pushEvents\(java.util.List\))

        -   #### finish

            ```
             final Unit finish()
            ```

            Convenience function to stop, remove listeners, and clean up the player.

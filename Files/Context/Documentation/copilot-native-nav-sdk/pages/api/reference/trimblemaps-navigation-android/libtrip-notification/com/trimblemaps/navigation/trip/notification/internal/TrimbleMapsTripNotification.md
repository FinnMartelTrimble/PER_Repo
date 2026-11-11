---
title: "TrimbleMapsTripNotification"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libtrip-notification/com/trimblemaps/navigation/trip/notification/internal/TrimbleMapsTripNotification.html"
fetched_at: "2026-11-04T00:00:30.144Z"
---

Package [com.trimblemaps.navigation.trip.notification.internal](./package-summary.md)

## Class TrimbleMapsTripNotification

-   **All Implemented Interfaces:**

    `com.trimblemaps.navigation.base.trip.notification.TripNotification`

    * * *

    ```
    public final class TrimbleMapsTripNotification
     implements TripNotification

    ```

    Default implementation of TripNotification interface

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public class` | `[TrimbleMapsTripNotification.Companion](./TrimbleMapsTripNotification.Companion.md)` |  |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[currentManeuverType](./TrimbleMapsTripNotification.md#currentManeuverType)` |  |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[currentManeuverModifier](./TrimbleMapsTripNotification.md#currentManeuverModifier)` |  |
        | `public final static [TrimbleMapsTripNotification.Companion](./TrimbleMapsTripNotification.Companion.md)` | `[Companion](./TrimbleMapsTripNotification.md#Companion)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[TrimbleMapsTripNotification](#TrimbleMapsTripNotification\(com.trimblemaps.navigation.base.options.NavigationOptions\))(NavigationOptions navigationOptions)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getCurrentManeuverType](./TrimbleMapsTripNotification.md#getCurrentManeuverType\(\))()` | This indicates the type of current maneuver. |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getCurrentManeuverModifier](./TrimbleMapsTripNotification.md#getCurrentManeuverModifier\(\))()` | This indicates the mode of the maneuver. |
        | `[Notification](https://developer.android.com/reference/kotlin/android/app/Notification.html)` | `[getNotification](./TrimbleMapsTripNotification.md#getNotification\(\))()` | Provides a custom [Notification](https://developer.android.com/reference/kotlin/android/app/Notification.html) to launch with the TripSession, specifically [android.app.Service.startForeground](https://developer.android.com/reference/kotlin/android/app/Service.html#startforeground). |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getNotificationId](./TrimbleMapsTripNotification.md#getNotificationId\(\))()` | An integer id that will be used to start this notification from TripSession with [android.app.Service.startForeground](https://developer.android.com/reference/kotlin/android/app/Service.html#startforeground). |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[updateNotification](./TrimbleMapsTripNotification.md#updateNotification\(com.trimblemaps.navigation.base.trip.model.RouteProgress\))(RouteProgress routeProgress)` | If enabled, this method will be called every time a new RouteProgress is generated. |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onTripSessionStarted](./TrimbleMapsTripNotification.md#onTripSessionStarted\(\))()` | Called when TripSession starts via TripSession. |
        | `[Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onTripSessionStopped](./TrimbleMapsTripNotification.md#onTripSessionStopped\(\))()` | Called when TripSession spos via TripSession. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### TrimbleMapsTripNotification

            ```
            TrimbleMapsTripNotification(NavigationOptions navigationOptions)
            ```

            **Parameters:**

            `navigationOptions` - is NavigationOptions used here to format distance and time

    -   ### Method Detail

        -   #### getCurrentManeuverType

            ```
             final String getCurrentManeuverType()
            ```

            This indicates the type of current maneuver. The same BannerText.type of primary BannerInstructions

        -   #### getCurrentManeuverModifier

            ```
             final String getCurrentManeuverModifier()
            ```

            This indicates the mode of the maneuver. The same BannerText.modifier of primary BannerInstructions

        -   #### getNotification

            ```
             Notification getNotification()
            ```

            Provides a custom [Notification](https://developer.android.com/reference/kotlin/android/app/Notification.html) to launch with the TripSession, specifically [android.app.Service.startForeground](https://developer.android.com/reference/kotlin/android/app/Service.html#startforeground).

        -   #### getNotificationId

            ```
             Integer getNotificationId()
            ```

            An integer id that will be used to start this notification from TripSession with [android.app.Service.startForeground](https://developer.android.com/reference/kotlin/android/app/Service.html#startforeground).

        -   #### updateNotification

            ```
             Unit updateNotification(RouteProgress routeProgress)
            ```

            If enabled, this method will be called every time a new RouteProgress is generated.

            This method can serve as a cue to update a [Notification](https://developer.android.com/reference/kotlin/android/app/Notification.html) with a specific notification id.

            **Parameters:**

            `routeProgress` - with the latest progress data

        -   #### onTripSessionStarted

            ```
             Unit onTripSessionStarted()
            ```

            Called when TripSession starts via TripSession.start

            This callback may be used to perform any actions after the trip session is initialized.

        -   #### onTripSessionStopped

            ```
             Unit onTripSessionStopped()
            ```

            Called when TripSession spos via TripSession.stop

            This callback may be used to clean up any listeners or receivers, preventing leaks.

---
title: "TripNotification"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/notification/TripNotification.html"
fetched_at: "2026-11-03T23:56:34.788Z"
---

Package [com.trimblemaps.navigation.base.trip.notification](./package-summary.md)

## Interface TripNotification

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface TripNotification

    ```

    Defines a contract for [Notification](https://developer.android.com/reference/kotlin/android/app/Notification.html) instance provider and manager. This notification is going to be used in a foreground service managed by a TripSession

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

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `abstract [Notification](https://developer.android.com/reference/kotlin/android/app/Notification.html)` | `[getNotification](./TripNotification.md#getNotification\(\))()` | Provides a custom [Notification](https://developer.android.com/reference/kotlin/android/app/Notification.html) to launch with the TripSession, specifically [android.app.Service.startForeground](https://developer.android.com/reference/kotlin/android/app/Service.html#startforeground). |
        | `abstract [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getNotificationId](./TripNotification.md#getNotificationId\(\))()` | An integer id that will be used to start this notification from TripSession with [android.app.Service.startForeground](https://developer.android.com/reference/kotlin/android/app/Service.html#startforeground). |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[updateNotification](./TripNotification.md#updateNotification\(com.trimblemaps.navigation.base.trip.model.RouteProgress\))([RouteProgress](../model/RouteProgress.md) routeProgress)` | If enabled, this method will be called every time a new [RouteProgress](../model/RouteProgress.md) is generated. |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onTripSessionStarted](./TripNotification.md#onTripSessionStarted\(\))()` | Callback for when trip session is started via TripSession. |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onTripSessionStopped](./TripNotification.md#onTripSessionStopped\(\))()` | Callback for when trip session is stopped via TripSession. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getNotification

            ```
             abstract Notification getNotification()
            ```

            Provides a custom [Notification](https://developer.android.com/reference/kotlin/android/app/Notification.html) to launch with the TripSession, specifically [android.app.Service.startForeground](https://developer.android.com/reference/kotlin/android/app/Service.html#startforeground).

        -   #### getNotificationId

            ```
             abstract Integer getNotificationId()
            ```

            An integer id that will be used to start this notification from TripSession with [android.app.Service.startForeground](https://developer.android.com/reference/kotlin/android/app/Service.html#startforeground).

        -   #### updateNotification

            ```
             abstract Unit updateNotification(RouteProgress routeProgress)
            ```

            If enabled, this method will be called every time a new [RouteProgress](../model/RouteProgress.md) is generated.

            This method can serve as a cue to update a [Notification](https://developer.android.com/reference/kotlin/android/app/Notification.html) with a specific notification id.

            **Parameters:**

            `routeProgress` - with the latest progress data

        -   #### onTripSessionStarted

            ```
             abstract Unit onTripSessionStarted()
            ```

            Callback for when trip session is started via TripSession.start.

            This callback may be used to perform post start initialization

        -   #### onTripSessionStopped

            ```
             abstract Unit onTripSessionStopped()
            ```

            Callback for when trip session is stopped via TripSession.stop.

            This callback may be used to clean up any listeners or receivers, preventing leaks.

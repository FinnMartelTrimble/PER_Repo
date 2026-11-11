---
title: "Companion"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libtrip-notification/com/trimblemaps/navigation/trip/notification/internal/TrimbleMapsTripNotification.Companion.html"
fetched_at: "2026-11-04T00:00:29.713Z"
---

Package [com.trimblemaps.navigation.trip.notification.internal](./package-summary.md)

## Object TrimbleMapsTripNotification.Companion

-   **All Implemented Interfaces:**

    * * *

    ```
    public class TrimbleMapsTripNotification.Companion

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private Channel<NotificationAction>` | `[notificationActionButtonChannel](./TrimbleMapsTripNotification.Companion.md#notificationActionButtonChannel)` |  |
        | `public final static [TrimbleMapsTripNotification.Companion](./TrimbleMapsTripNotification.Companion.md)` | `[INSTANCE](./TrimbleMapsTripNotification.Companion.md#INSTANCE)` |  |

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
        | `final Channel<NotificationAction>` | `[getNotificationActionButtonChannel](./TrimbleMapsTripNotification.Companion.md#getNotificationActionButtonChannel\(\))()` | Broadcast of [TrimbleMapsTripNotification](./TrimbleMapsTripNotification.md) actions |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setNotificationActionButtonChannel](./TrimbleMapsTripNotification.Companion.md#setNotificationActionButtonChannel\(kotlinx.coroutines.channels.Channel\))(Channel<NotificationAction> notificationActionButtonChannel)` | Broadcast of [TrimbleMapsTripNotification](./TrimbleMapsTripNotification.md) actions |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getNotificationActionButtonChannel

            ```
             final Channel<NotificationAction> getNotificationActionButtonChannel()
            ```

            Broadcast of [TrimbleMapsTripNotification](./TrimbleMapsTripNotification.md) actions

        -   #### setNotificationActionButtonChannel

            ```
             final Unit setNotificationActionButtonChannel(Channel<NotificationAction> notificationActionButtonChannel)
            ```

            Broadcast of [TrimbleMapsTripNotification](./TrimbleMapsTripNotification.md) actions

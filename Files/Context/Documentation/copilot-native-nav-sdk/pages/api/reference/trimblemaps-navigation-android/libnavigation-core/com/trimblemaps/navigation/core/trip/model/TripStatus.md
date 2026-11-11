---
title: "TripStatus 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/trip/model/TripStatus.html"
fetched_at: "2026-11-03T23:54:18.437Z"
---

Package [com.trimblemaps.navigation.core.trip.model](./package-summary.md)

## Enum TripStatus

-   **All Implemented Interfaces:**

    `java.io.Serializable` , `kotlin.Comparable`

    * * *

    ```
    public enum TripStatus
    extends Enum<TripStatus>

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[name](../session/TripSessionState.md#name)` |  |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[ordinal](../session/TripSessionState.md#ordinal)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |
        | `[](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/trip/model/TODO)[Planned](./TripStatus.md#Planned)` |  |
        | `[](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/trip/model/TODO)[InProgress](./TripStatus.md#InProgress)` |  |
        | `[](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/trip/model/TODO)[Completed](./TripStatus.md#Completed)` |  |
        | `[](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/trip/model/TODO)[Canceled](./TripStatus.md#Canceled)` |  |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [TripStatus](./TripStatus.md)` | `[valueOf](./TripStatus.md#valueOf\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) value)` | Returns the enum constant of this type with the specified name. |
        | `final [Array](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-array/index.html)<[TripStatus](./TripStatus.md)>` | `[values](./TripStatus.md#values\(\))()` | Returns an array containing the constants of this enum type, in the order they're declared. |

        -   ### Methods inherited from class kotlin.Enum

            `getName, getOrdinal`
        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### valueOf

            ```
             final TripStatus valueOf(String value)
            ```

            Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

        -   #### values

            ```
             final Array<TripStatus> values()
            ```

            Returns an array containing the constants of this enum type, in the order they're declared.

            This method may be used to iterate over the constants.

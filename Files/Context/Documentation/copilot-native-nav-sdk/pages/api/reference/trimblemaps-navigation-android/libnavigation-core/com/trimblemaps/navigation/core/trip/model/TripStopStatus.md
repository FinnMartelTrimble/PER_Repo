---
title: "TripStopStatus 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/trip/model/TripStopStatus.html"
fetched_at: "2026-11-03T23:53:38.029Z"
---

Package [com.trimblemaps.navigation.core.trip.model](./package-summary.md)

## Enum TripStopStatus

-   **All Implemented Interfaces:**

    `java.io.Serializable` , `kotlin.Comparable`

    * * *

    ```
    public enum TripStopStatus
    extends Enum<TripStopStatus>

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[intValue](./TripStopStatus.md#intValue)` |  |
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
        | `[](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/trip/model/TODO)[Open](./TripStopStatus.md#Open)` |  |
        | `[](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/trip/model/TODO)[Arrived](./TripStopStatus.md#Arrived)` |  |
        | `[](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/trip/model/TODO)[Completed](./TripStopStatus.md#Completed)` |  |
        | `[](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/trip/model/TODO)[Canceled](./TripStopStatus.md#Canceled)` |  |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [TripStopStatus](./TripStopStatus.md)` | `[valueOf](./TripStopStatus.md#valueOf\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) value)` | Returns the enum constant of this type with the specified name. |
        | `final [Array](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-array/index.html)<[TripStopStatus](./TripStopStatus.md)>` | `[values](./TripStopStatus.md#values\(\))()` | Returns an array containing the constants of this enum type, in the order they're declared. |
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getIntValue](./TripStopStatus.md#getIntValue\(\))()` |  |

        -   ### Methods inherited from class kotlin.Enum

            `getName, getOrdinal`
        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### valueOf

            ```
             final TripStopStatus valueOf(String value)
            ```

            Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

        -   #### values

            ```
             final Array<TripStopStatus> values()
            ```

            Returns an array containing the constants of this enum type, in the order they're declared.

            This method may be used to iterate over the constants.

        -   #### getIntValue

            ```
             final Integer getIntValue()
            ```

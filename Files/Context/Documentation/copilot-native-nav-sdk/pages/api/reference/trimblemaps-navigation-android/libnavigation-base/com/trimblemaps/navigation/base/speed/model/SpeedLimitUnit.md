---
title: "SpeedLimitUnit"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/speed/model/SpeedLimitUnit.html"
fetched_at: "2026-11-03T23:56:11.069Z"
---

Package [com.trimblemaps.navigation.base.speed.model](./package-summary.md)

## Enum SpeedLimitUnit

-   **All Implemented Interfaces:**

    `java.io.Serializable` , `kotlin.Comparable`

    * * *

    ```
    public enum SpeedLimitUnit
    extends Enum<SpeedLimitUnit>

    ```

    Defines Speed Limit Unit

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[name](../../trip/notification/NotificationAction.md#name)` |  |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[ordinal](../../trip/notification/NotificationAction.md#ordinal)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |
        | `[](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/speed/model/TODO)[KILOMETRES_PER_HOUR](./SpeedLimitUnit.md#KILOMETRES_PER_HOUR)` | Speed limit in kilometers per hour |
        | `[](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/speed/model/TODO)[MILES_PER_HOUR](./SpeedLimitUnit.md#MILES_PER_HOUR)` | Speed limit in miles per hour |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [SpeedLimitUnit](./SpeedLimitUnit.md)` | `[valueOf](./SpeedLimitUnit.md#valueOf\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) value)` | Returns the enum constant of this type with the specified name. |
        | `final [Array](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-array/index.html)<[SpeedLimitUnit](./SpeedLimitUnit.md)>` | `[values](./SpeedLimitUnit.md#values\(\))()` | Returns an array containing the constants of this enum type, in the order they're declared. |

        -   ### Methods inherited from class kotlin.Enum

            `getName, getOrdinal`
        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### valueOf

            ```
             final SpeedLimitUnit valueOf(String value)
            ```

            Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

        -   #### values

            ```
             final Array<SpeedLimitUnit> values()
            ```

            Returns an array containing the constants of this enum type, in the order they're declared.

            This method may be used to iterate over the constants.

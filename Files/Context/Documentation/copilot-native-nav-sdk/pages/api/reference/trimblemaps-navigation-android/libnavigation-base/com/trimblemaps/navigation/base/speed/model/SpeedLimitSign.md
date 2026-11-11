---
title: "SpeedLimitSign"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/speed/model/SpeedLimitSign.html"
fetched_at: "2026-11-03T23:56:10.669Z"
---

Package [com.trimblemaps.navigation.base.speed.model](./package-summary.md)

## Enum SpeedLimitSign

-   **All Implemented Interfaces:**

    `java.io.Serializable` , `kotlin.Comparable`

    * * *

    ```
    public enum SpeedLimitSign
    extends Enum<SpeedLimitSign>

    ```

    Defines Speed Limit Sign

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
        | `[](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/speed/model/TODO)[MUTCD](./SpeedLimitSign.md#MUTCD)` | Speed limit sign that follows MUTCD conventions |
        | `[](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/speed/model/TODO)[VIENNA](./SpeedLimitSign.md#VIENNA)` | Speed limit sign that follows VIENNA conventions |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [SpeedLimitSign](./SpeedLimitSign.md)` | `[valueOf](./SpeedLimitSign.md#valueOf\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) value)` | Returns the enum constant of this type with the specified name. |
        | `final [Array](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-array/index.html)<[SpeedLimitSign](./SpeedLimitSign.md)>` | `[values](./SpeedLimitSign.md#values\(\))()` | Returns an array containing the constants of this enum type, in the order they're declared. |

        -   ### Methods inherited from class kotlin.Enum

            `getName, getOrdinal`
        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### valueOf

            ```
             final SpeedLimitSign valueOf(String value)
            ```

            Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

        -   #### values

            ```
             final Array<SpeedLimitSign> values()
            ```

            Returns an array containing the constants of this enum type, in the order they're declared.

            This method may be used to iterate over the constants.

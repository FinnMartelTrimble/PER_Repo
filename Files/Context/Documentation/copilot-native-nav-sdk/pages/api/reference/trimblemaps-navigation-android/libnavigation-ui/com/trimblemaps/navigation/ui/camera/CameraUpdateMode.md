---
title: "CameraUpdateMode 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/camera/CameraUpdateMode.html"
fetched_at: "2026-11-03T23:58:34.937Z"
---

Package [com.trimblemaps.navigation.ui.camera](./package-summary.md)

## Enum CameraUpdateMode

-   **All Implemented Interfaces:**

    `java.io.Serializable` , `kotlin.Comparable`

    * * *

    ```
    public enum CameraUpdateMode
    extends Enum<CameraUpdateMode>

    ```

    This class is passed to [NavigationCameraUpdate](./NavigationCameraUpdate.md) to determine the update's behavior when passed to [NavigationCamera](./NavigationCamera.md).

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[name](./CameraUpdateMode.md#name)` |  |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[ordinal](./CameraUpdateMode.md#ordinal)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |
        | `[](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/camera/TODO)[DEFAULT](./CameraUpdateMode.md#DEFAULT)` | For a given [NavigationCameraUpdate](./NavigationCameraUpdate.md), this default mode means the [NavigationCamera](./NavigationCamera.md) will ignore the update when tracking is already enabled.If tracking is disabled, the update animation will execute. |
        | `[](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/camera/TODO)[OVERRIDE](./CameraUpdateMode.md#OVERRIDE)` | For a given [NavigationCameraUpdate](./NavigationCameraUpdate.md), this override mode means the [NavigationCamera](./NavigationCamera.md) will stop tracking (if tracking) and execute the given update animation. |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [CameraUpdateMode](./CameraUpdateMode.md)` | `[valueOf](./CameraUpdateMode.md#valueOf\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) value)` | Returns the enum constant of this type with the specified name. |
        | `final [Array](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-array/index.html)<[CameraUpdateMode](./CameraUpdateMode.md)>` | `[values](./CameraUpdateMode.md#values\(\))()` | Returns an array containing the constants of this enum type, in the order they're declared. |

        -   ### Methods inherited from class kotlin.Enum

            `getName, getOrdinal`
        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### valueOf

            ```
             final CameraUpdateMode valueOf(String value)
            ```

            Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

        -   #### values

            ```
             final Array<CameraUpdateMode> values()
            ```

            Returns an array containing the constants of this enum type, in the order they're declared.

            This method may be used to iterate over the constants.

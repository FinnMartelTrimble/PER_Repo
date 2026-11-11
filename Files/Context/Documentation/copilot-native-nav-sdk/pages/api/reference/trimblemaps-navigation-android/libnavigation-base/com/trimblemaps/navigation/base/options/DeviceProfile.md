---
title: "DeviceProfile"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/options/DeviceProfile.html"
fetched_at: "2026-11-03T23:56:03.176Z"
---

Package [com.trimblemaps.navigation.base.options](./package-summary.md)

## Class DeviceProfile

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class DeviceProfile

    ```

    The navigation SDK has algorithms optimized for the type of data being provided. The device profile selects the optimization.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public final class` | `[DeviceProfile.Builder](./DeviceProfile.Builder.md)` | Build a new [DeviceProfile](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/options/com/trimblemaps/navigation/base/options/DeviceProfile.html) |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[customConfig](./DeviceProfile.md#customConfig)` |  |
        | `private final [DeviceType](./DeviceType.md)` | `[deviceType](./DeviceProfile.md#deviceType)` |  |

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
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getCustomConfig](./DeviceProfile.md#getCustomConfig\(\))()` |  |
        | `final [DeviceType](./DeviceType.md)` | `[getDeviceType](./DeviceProfile.md#getDeviceType\(\))()` |  |
        | `final [DeviceProfile.Builder](./DeviceProfile.Builder.md)` | `[toBuilder](./DeviceProfile.md#toBuilder\(\))()` |  |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[equals](./DeviceProfile.md#equals\(java.lang.Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) other)` | Regenerate whenever a change is made |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[hashCode](./DeviceProfile.md#hashCode\(\))()` | Regenerate whenever a change is made |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./DeviceProfile.md#toString\(\))()` | Returns a string representation of the object. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getCustomConfig

            ```
             final String getCustomConfig()
            ```

        -   #### getDeviceType

            ```
             final DeviceType getDeviceType()
            ```

        -   #### toBuilder

            ```
             final DeviceProfile.Builder toBuilder()
            ```

        -   #### equals

            ```
             Boolean equals(Object other)
            ```

            Regenerate whenever a change is made

        -   #### hashCode

            ```
             Integer hashCode()
            ```

            Regenerate whenever a change is made

        -   #### toString

            ```
             String toString()
            ```

            Returns a string representation of the object.

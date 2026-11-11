---
title: "Builder"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/options/DeviceProfile.Builder.html"
fetched_at: "2026-11-03T23:56:42.503Z"
---

Package [com.trimblemaps.navigation.base.options](./package-summary.md)

## Class DeviceProfile.Builder

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class DeviceProfile.Builder

    ```

    Build a new [DeviceProfile](./DeviceProfile.md)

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
        | `[DeviceProfile.Builder](#DeviceProfile.Builder\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [DeviceProfile.Builder](./DeviceProfile.Builder.md)` | `[customConfig](./DeviceProfile.Builder.md#customConfig\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) customConfig)` | Json custom configuration used by the navigator |
        | `final [DeviceProfile.Builder](./DeviceProfile.Builder.md)` | `[deviceType](./DeviceProfile.Builder.md#deviceType\(com.trimblemaps.navigation.base.options.DeviceType\))([DeviceType](./DeviceType.md) deviceType)` | Change the [DeviceType](./DeviceType.md) |
        | `final [DeviceProfile](./DeviceProfile.md)` | `[build](./DeviceProfile.Builder.md#build\(\))()` | Build the [DeviceType](./DeviceType.md) |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### DeviceProfile.Builder

            ```
            DeviceProfile.Builder()
            ```

    -   ### Method Detail

        -   #### customConfig

            ```
             final DeviceProfile.Builder customConfig(String customConfig)
            ```

            Json custom configuration used by the navigator

        -   #### deviceType

            ```
             final DeviceProfile.Builder deviceType(DeviceType deviceType)
            ```

            Change the [DeviceType](./DeviceType.md)

        -   #### build

            ```
             final DeviceProfile build()
            ```

            Build the [DeviceType](./DeviceType.md)

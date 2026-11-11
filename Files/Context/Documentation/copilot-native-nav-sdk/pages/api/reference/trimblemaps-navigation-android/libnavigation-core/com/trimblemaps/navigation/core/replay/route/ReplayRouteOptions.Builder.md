---
title: "Builder 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/replay/route/ReplayRouteOptions.Builder.html"
fetched_at: "2026-11-03T23:54:51.367Z"
---

Package [com.trimblemaps.navigation.core.replay.route](./package-summary.md)

## Class ReplayRouteOptions.Builder

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class ReplayRouteOptions.Builder

    ```

    Used to build [ReplayRouteOptions](./ReplayRouteOptions.md).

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
        | `[ReplayRouteOptions.Builder](#ReplayRouteOptions.Builder\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [ReplayRouteOptions](./ReplayRouteOptions.md)` | `[build](./ReplayRouteOptions.Builder.md#build\(\))()` | Build your [ReplayRouteOptions](./ReplayRouteOptions.md). |
        | `final [ReplayRouteOptions.Builder](./ReplayRouteOptions.Builder.md)` | `[maxSpeedMps](./ReplayRouteOptions.Builder.md#maxSpeedMps\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) maxSpeedMps)` | Max speed the driver will drive on straight-aways |
        | `final [ReplayRouteOptions.Builder](./ReplayRouteOptions.Builder.md)` | `[turnSpeedMps](./ReplayRouteOptions.Builder.md#turnSpeedMps\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) minSpeedMps)` | Speed the driver will slow down for turns approaching 90 degrees |
        | `final [ReplayRouteOptions.Builder](./ReplayRouteOptions.Builder.md)` | `[uTurnSpeedMps](./ReplayRouteOptions.Builder.md#uTurnSpeedMps\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) uTurnSpeedMps)` | Speed the driver will go when facing a u-turn |
        | `final [ReplayRouteOptions.Builder](./ReplayRouteOptions.Builder.md)` | `[maxAcceleration](./ReplayRouteOptions.Builder.md#maxAcceleration\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) maxAcceleration)` | How fast the driver will accelerate to [maxSpeedMps](./ReplayRouteOptions.Builder.md#maxSpeedMps\(java.lang.Double\)) |
        | `final [ReplayRouteOptions.Builder](./ReplayRouteOptions.Builder.md)` | `[minAcceleration](./ReplayRouteOptions.Builder.md#minAcceleration\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) minAcceleration)` | How fast the driver will decelerate |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### ReplayRouteOptions.Builder

            ```
            ReplayRouteOptions.Builder()
            ```

    -   ### Method Detail

        -   #### build

            ```
             final ReplayRouteOptions build()
            ```

            Build your [ReplayRouteOptions](./ReplayRouteOptions.md).

        -   #### maxSpeedMps

            ```
             final ReplayRouteOptions.Builder maxSpeedMps(Double maxSpeedMps)
            ```

            Max speed the driver will drive on straight-aways

        -   #### turnSpeedMps

            ```
             final ReplayRouteOptions.Builder turnSpeedMps(Double minSpeedMps)
            ```

            Speed the driver will slow down for turns approaching 90 degrees

        -   #### uTurnSpeedMps

            ```
             final ReplayRouteOptions.Builder uTurnSpeedMps(Double uTurnSpeedMps)
            ```

            Speed the driver will go when facing a u-turn

        -   #### maxAcceleration

            ```
             final ReplayRouteOptions.Builder maxAcceleration(Double maxAcceleration)
            ```

            How fast the driver will accelerate to [maxSpeedMps](./ReplayRouteOptions.Builder.md#maxSpeedMps\(java.lang.Double\))

            **Parameters:**

            `maxAcceleration` - in mps^2

        -   #### minAcceleration

            ```
             final ReplayRouteOptions.Builder minAcceleration(Double minAcceleration)
            ```

            How fast the driver will decelerate

            **Parameters:**

            `minAcceleration` - in mps^2

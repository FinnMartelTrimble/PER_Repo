---
title: "SimpleCamera 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/camera/SimpleCamera.html"
fetched_at: "2026-11-03T23:58:36.874Z"
---

Package [com.trimblemaps.navigation.ui.camera](./package-summary.md)

## Class SimpleCamera

-   **All Implemented Interfaces:**

    * * *

    ```
    public class SimpleCamera
    extends Camera

    ```

    The default camera used by TrimbleMapsNavigation.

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
        | `[SimpleCamera](#SimpleCamera\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[tilt](./SimpleCamera.md#tilt\(com.trimblemaps.navigation.ui.camera.RouteInformation\))([RouteInformation](./RouteInformation.md) routeInformation)` | The angle, in degrees, of the camera angle from the nadir (directly facing the Earth). |
        | `[Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[zoom](./SimpleCamera.md#zoom\(com.trimblemaps.navigation.ui.camera.RouteInformation\))([RouteInformation](./RouteInformation.md) routeInformation)` | Zoom level near the center of the screen. |
        | `[List](https://developer.android.com/reference/kotlin/java/util/List.html)<Point>` | `[overview](./SimpleCamera.md#overview\(com.trimblemaps.navigation.ui.camera.RouteInformation\))([RouteInformation](./RouteInformation.md) routeInformation)` | Return a list of route coordinates that should be visible when creating the route's overview. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### SimpleCamera

            ```
            SimpleCamera()
            ```

    -   ### Method Detail

        -   #### tilt

            ```
             Double tilt(RouteInformation routeInformation)
            ```

            The angle, in degrees, of the camera angle from the nadir (directly facing the Earth).

            See CameraPosition.Builder.tilt for constraints.

        -   #### zoom

            ```
             Double zoom(RouteInformation routeInformation)
            ```

            Zoom level near the center of the screen.

            See CameraPosition.Builder.zoom for constraints.

        -   #### overview

            ```
             List<Point> overview(RouteInformation routeInformation)
            ```

            Return a list of route coordinates that should be visible when creating the route's overview.

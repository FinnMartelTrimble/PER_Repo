---
title: "Camera 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/camera/Camera.html"
fetched_at: "2026-11-03T23:58:33.934Z"
---

Package [com.trimblemaps.navigation.ui.camera](./package-summary.md)

## Class Camera

-   **All Implemented Interfaces:**

    * * *

    ```
    public abstract class Camera

    ```

    This class handles calculating camera's zoom and tilt properties while routing. The [NavigationTrimbleMapsMap](../map/NavigationTrimbleMapsMap.md) uses a [SimpleCamera](./SimpleCamera.md) by default. If you would like to customize the camera properties, create a concrete implementation of this class or subclass [SimpleCamera](./SimpleCamera.md) and update NavigationTrimbleMapsMap.setCamera or NavigationViewOptions.Builder.camera.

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
        | `[Camera](#Camera\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `abstract [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[tilt](./Camera.md#tilt\(com.trimblemaps.navigation.ui.camera.RouteInformation\))([RouteInformation](./RouteInformation.md) routeInformation)` | The angle, in degrees, of the camera angle from the nadir (directly facing the Earth). |
        | `abstract [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[zoom](./Camera.md#zoom\(com.trimblemaps.navigation.ui.camera.RouteInformation\))([RouteInformation](./RouteInformation.md) routeInformation)` | Zoom level near the center of the screen. |
        | `abstract [List](https://developer.android.com/reference/kotlin/java/util/List.html)<Point>` | `[overview](./Camera.md#overview\(com.trimblemaps.navigation.ui.camera.RouteInformation\))([RouteInformation](./RouteInformation.md) routeInformation)` | Return a list of route coordinates that should be visible when creating the route's overview. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### Camera

            ```
            Camera()
            ```

    -   ### Method Detail

        -   #### tilt

            ```
             abstract Double tilt(RouteInformation routeInformation)
            ```

            The angle, in degrees, of the camera angle from the nadir (directly facing the Earth).

            See CameraPosition.Builder.tilt for constraints.

        -   #### zoom

            ```
             abstract Double zoom(RouteInformation routeInformation)
            ```

            Zoom level near the center of the screen.

            See CameraPosition.Builder.zoom for constraints.

        -   #### overview

            ```
             abstract List<Point> overview(RouteInformation routeInformation)
            ```

            Return a list of route coordinates that should be visible when creating the route's overview.

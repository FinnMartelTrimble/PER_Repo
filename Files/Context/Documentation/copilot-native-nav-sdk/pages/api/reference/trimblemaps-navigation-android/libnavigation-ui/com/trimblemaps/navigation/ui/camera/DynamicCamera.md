---
title: "DynamicCamera 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/camera/DynamicCamera.html"
fetched_at: "2026-11-03T23:58:30.612Z"
---

Package [com.trimblemaps.navigation.ui.camera](./package-summary.md)

## Class DynamicCamera

-   **All Implemented Interfaces:**

    * * *

    ```
    public class DynamicCamera
    extends SimpleCamera

    ```

    Extension that recalculates the camera position on each progress update.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final static SimpleCamera.Companion` | `[Companion](./DynamicCamera.md#Companion)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[DynamicCamera](#DynamicCamera\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))(TrimbleMapsMap trimbleMapsMap)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `double` | `[tilt](./DynamicCamera.md#tilt\(com.trimblemaps.navigation.ui.camera.RouteInformation\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [RouteInformation](./RouteInformation.md) routeInformation)` | The angle, in degrees, of the camera angle from the nadir (directly facing the Earth). |
        | `double` | `[zoom](./DynamicCamera.md#zoom\(com.trimblemaps.navigation.ui.camera.RouteInformation\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [RouteInformation](./RouteInformation.md) routeInformation)` | Zoom level near the center of the screen. |
        | `void` | `[forceResetZoomLevel](./DynamicCamera.md#forceResetZoomLevel\(\))()` | Called when the zoom level should force update on the next usage of zoom. |
        | `void` | `[clearMap](./DynamicCamera.md#clearMap\(\))()` |  |

        -   ### Methods inherited from class com.trimblemaps.navigation.ui.camera.SimpleCamera

            `overview`
        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### DynamicCamera

            ```
            DynamicCamera(TrimbleMapsMap trimbleMapsMap)
            ```

    -   ### Method Detail

        -   #### tilt

            ```
             double tilt(@NonNull() RouteInformation routeInformation)
            ```

            The angle, in degrees, of the camera angle from the nadir (directly facing the Earth).

            See CameraPosition.Builder.tilt for constraints.

        -   #### zoom

            ```
             double zoom(@NonNull() RouteInformation routeInformation)
            ```

            Zoom level near the center of the screen.

            See CameraPosition.Builder.zoom for constraints.

        -   #### forceResetZoomLevel

            ```
             void forceResetZoomLevel()
            ```

            Called when the zoom level should force update on the next usage of zoom.

        -   #### clearMap

            ```
             void clearMap()
            ```

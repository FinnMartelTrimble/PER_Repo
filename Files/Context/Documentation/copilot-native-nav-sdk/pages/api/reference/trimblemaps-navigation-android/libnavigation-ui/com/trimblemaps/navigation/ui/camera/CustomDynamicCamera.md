---
title: "CustomDynamicCamera 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/camera/CustomDynamicCamera.html"
fetched_at: "2026-11-03T23:58:29.910Z"
---

Package [com.trimblemaps.navigation.ui.camera](./package-summary.md)

## Class CustomDynamicCamera

-   **All Implemented Interfaces:**

    * * *

    ```
    public class CustomDynamicCamera
    extends DynamicCamera

    ```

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
        | `[CustomDynamicCamera](#CustomDynamicCamera\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))(TrimbleMapsMap trimbleMapsMap)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `boolean` | `[isIs2D](./CustomDynamicCamera.md#isIs2D\(\))()` |  |
        | `double` | `[tilt](./CustomDynamicCamera.md#tilt\(com.trimblemaps.navigation.ui.camera.RouteInformation\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() @NotNull() [RouteInformation](./RouteInformation.md) routeInformation)` | The angle, in degrees, of the camera angle from the nadir (directly facing the Earth). |
        | `void` | `[setIs2D](./CustomDynamicCamera.md#setIs2D\(boolean\))(boolean is2D)` |  |

        -   ### Methods inherited from class com.trimblemaps.navigation.ui.camera.DynamicCamera

            `clearMap, forceResetZoomLevel, zoom`
        -   ### Methods inherited from class com.trimblemaps.navigation.ui.camera.SimpleCamera

            `overview, tilt, zoom`
        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### CustomDynamicCamera

            ```
            CustomDynamicCamera(TrimbleMapsMap trimbleMapsMap)
            ```

    -   ### Method Detail

        -   #### isIs2D

            ```
             boolean isIs2D()
            ```

        -   #### tilt

            ```
             double tilt(@NonNull() @NotNull() RouteInformation routeInformation)
            ```

            The angle, in degrees, of the camera angle from the nadir (directly facing the Earth).

            See CameraPosition.Builder.tilt for constraints.

        -   #### setIs2D

            ```
             void setIs2D(boolean is2D)
            ```

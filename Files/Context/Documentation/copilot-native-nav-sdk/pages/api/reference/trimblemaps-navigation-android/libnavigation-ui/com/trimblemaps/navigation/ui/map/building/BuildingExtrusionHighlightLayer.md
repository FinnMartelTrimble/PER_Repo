---
title: "BuildingExtrusionHighlightLayer 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/map/building/BuildingExtrusionHighlightLayer.html"
fetched_at: "2026-11-03T23:59:19.648Z"
---

Package [com.trimblemaps.navigation.ui.map.building](./package-summary.md)

## Class BuildingExtrusionHighlightLayer

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class BuildingExtrusionHighlightLayer

    ```

    This layer handles the creation and customization of a FillExtrusionLayer to show 3D buildings.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[HIGHLIGHTED_BUILDING_EXTRUSION_LAYER_ID](./BuildingExtrusionHighlightLayer.md#HIGHLIGHTED_BUILDING_EXTRUSION_LAYER_ID)` |  |
        | `private LatLng` | `[queryLatLng](./BuildingExtrusionHighlightLayer.md#queryLatLng)` |  |
        | `private [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[color](./BuildingExtrusionHighlightLayer.md#color)` |  |
        | `private [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[opacity](./BuildingExtrusionHighlightLayer.md#opacity)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[BuildingExtrusionHighlightLayer](#BuildingExtrusionHighlightLayer\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))(TrimbleMapsMap trimbleMapsMap)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final LatLng` | `[getQueryLatLng](./BuildingExtrusionHighlightLayer.md#getQueryLatLng\(\))()` | This LatLng is used to determine what associated extrusion should be highlighted. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setQueryLatLng](./BuildingExtrusionHighlightLayer.md#setQueryLatLng\(com.trimblemaps.mapsdk.geometry.LatLng\))(LatLng queryLatLng)` | Set the LatLng location of the building extrusion highlight layer. |
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getColor](./BuildingExtrusionHighlightLayer.md#getColor\(\))()` | Retrieve the latest set color of the highlighted extrusion layer. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setColor](./BuildingExtrusionHighlightLayer.md#setColor\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) color)` | Set the color of the highlighted extrusion layer. |
        | `final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[getOpacity](./BuildingExtrusionHighlightLayer.md#getOpacity\(\))()` | Retrieve the latest set opacity of the highlighted extrusion layer. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setOpacity](./BuildingExtrusionHighlightLayer.md#setOpacity\(java.lang.Float\))([Float](https://developer.android.com/reference/kotlin/java/lang/Float.html) opacity)` | Set the opacity of the highlighted extrusion layer. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[updateVisibility](./BuildingExtrusionHighlightLayer.md#updateVisibility\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) visible)` | Toggles the visibility of the highlighted extrusion layer. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### BuildingExtrusionHighlightLayer

            ```
            BuildingExtrusionHighlightLayer(TrimbleMapsMap trimbleMapsMap)
            ```

    -   ### Method Detail

        -   #### getQueryLatLng

            ```
             final LatLng getQueryLatLng()
            ```

            This LatLng is used to determine what associated extrusion should be highlighted.

        -   #### setQueryLatLng

            ```
             final Unit setQueryLatLng(LatLng queryLatLng)
            ```

            Set the LatLng location of the building extrusion highlight layer. The LatLng passed through this method is used to see whether its within the footprint of a specific building. If so, that building's footprint is used for the 3D highlighted extrusion.

            **Parameters:**

            `queryLatLng` - the new coordinates to use in querying the building layer to get the associated Polygon to eventually highlight.

        -   #### getColor

            ```
             final Integer getColor()
            ```

            Retrieve the latest set color of the highlighted extrusion layer.

        -   #### setColor

            ```
             final Unit setColor(Integer color)
            ```

            Set the color of the highlighted extrusion layer.

            **Parameters:**

            `color` - the new color value

        -   #### getOpacity

            ```
             final Float getOpacity()
            ```

            Retrieve the latest set opacity of the highlighted extrusion layer.

        -   #### setOpacity

            ```
             final Unit setOpacity(Float opacity)
            ```

            Set the opacity of the highlighted extrusion layer.

            **Parameters:**

            `opacity` - the new opacity value

        -   #### updateVisibility

            ```
             final Unit updateVisibility(Boolean visible)
            ```

            Toggles the visibility of the highlighted extrusion layer.

            **Parameters:**

            `visible` - true if the layer should be displayed.

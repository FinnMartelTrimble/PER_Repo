---
title: "BuildingFootprintHighlightLayer 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/map/building/BuildingFootprintHighlightLayer.html"
fetched_at: "2026-11-03T23:59:20.070Z"
---

Package [com.trimblemaps.navigation.ui.map.building](./package-summary.md)

## Class BuildingFootprintHighlightLayer

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class BuildingFootprintHighlightLayer

    ```

    This layer handles the creation and customization of a FillLayer to highlight the footprint of an individual building.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[HIGHLIGHTED_BUILDING_FOOTPRINT_LAYER_ID](./BuildingFootprintHighlightLayer.md#HIGHLIGHTED_BUILDING_FOOTPRINT_LAYER_ID)` |  |
        | `private LatLng` | `[queryLatLng](./BuildingFootprintHighlightLayer.md#queryLatLng)` |  |
        | `private [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[color](./BuildingFootprintHighlightLayer.md#color)` |  |
        | `private [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[opacity](./BuildingFootprintHighlightLayer.md#opacity)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[BuildingFootprintHighlightLayer](#BuildingFootprintHighlightLayer\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))(TrimbleMapsMap trimbleMapsMap)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final LatLng` | `[getQueryLatLng](./BuildingFootprintHighlightLayer.md#getQueryLatLng\(\))()` | This LatLng is used to determine what associated footprint should be highlighted. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setQueryLatLng](./BuildingFootprintHighlightLayer.md#setQueryLatLng\(com.trimblemaps.mapsdk.geometry.LatLng\))(LatLng queryLatLng)` | Set the LatLng location of the building footprint highlight layer. |
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getColor](./BuildingFootprintHighlightLayer.md#getColor\(\))()` | Retrieve the latest set color of the building footprint highlight layer. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setColor](./BuildingFootprintHighlightLayer.md#setColor\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) color)` | Set the color of the building footprint highlight layer. |
        | `final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[getOpacity](./BuildingFootprintHighlightLayer.md#getOpacity\(\))()` | Retrieve the latest set opacity of the building footprint highlight layer. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setOpacity](./BuildingFootprintHighlightLayer.md#setOpacity\(java.lang.Float\))([Float](https://developer.android.com/reference/kotlin/java/lang/Float.html) opacity)` | Set the opacity of the building footprint highlight layer. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[updateVisibility](./BuildingFootprintHighlightLayer.md#updateVisibility\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) visible)` | Toggles the visibility of the building footprint highlight layer. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### BuildingFootprintHighlightLayer

            ```
            BuildingFootprintHighlightLayer(TrimbleMapsMap trimbleMapsMap)
            ```

    -   ### Method Detail

        -   #### getQueryLatLng

            ```
             final LatLng getQueryLatLng()
            ```

            This LatLng is used to determine what associated footprint should be highlighted.

        -   #### setQueryLatLng

            ```
             final Unit setQueryLatLng(LatLng queryLatLng)
            ```

            Set the LatLng location of the building footprint highlight layer. The LatLng passed through this method is used to see whether its within the footprint of a specific building. If so, that building's footprint is used for a 2D highlighted footprint.

            **Parameters:**

            `queryLatLng` - the new coordinates to use in querying the building layer to get the associated Polygon to eventually highlight.

        -   #### getColor

            ```
             final Integer getColor()
            ```

            Retrieve the latest set color of the building footprint highlight layer.

        -   #### setColor

            ```
             final Unit setColor(Integer color)
            ```

            Set the color of the building footprint highlight layer.

            **Parameters:**

            `color` - the new color value

        -   #### getOpacity

            ```
             final Float getOpacity()
            ```

            Retrieve the latest set opacity of the building footprint highlight layer.

        -   #### setOpacity

            ```
             final Unit setOpacity(Float opacity)
            ```

            Set the opacity of the building footprint highlight layer.

            **Parameters:**

            `opacity` - the new opacity value

        -   #### updateVisibility

            ```
             final Unit updateVisibility(Boolean visible)
            ```

            Toggles the visibility of the building footprint highlight layer.

            **Parameters:**

            `visible` - true if the layer should be displayed.

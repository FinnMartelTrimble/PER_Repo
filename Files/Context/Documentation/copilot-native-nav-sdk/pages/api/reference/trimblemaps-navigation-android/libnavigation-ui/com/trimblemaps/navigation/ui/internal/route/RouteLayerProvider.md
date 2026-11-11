---
title: "RouteLayerProvider 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/internal/route/RouteLayerProvider.html"
fetched_at: "2026-11-03T23:58:54.485Z"
---

Package [com.trimblemaps.navigation.ui.internal.route](./package-summary.md)

## Interface RouteLayerProvider

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface RouteLayerProvider

    ```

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

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `abstract LineLayer` | `[initializePrimaryRouteCasingLayer](./RouteLayerProvider.md#initializePrimaryRouteCasingLayer\(com.trimblemaps.mapsdk.maps.Style,java.lang.Integer\))(Style style, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) color)` |  |
        | `abstract LineLayer` | `[initializeAlternativeRouteCasingLayer](./RouteLayerProvider.md#initializeAlternativeRouteCasingLayer\(com.trimblemaps.mapsdk.maps.Style,java.lang.Integer\))(Style style, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) color)` |  |
        | `abstract LineLayer` | `[initializePrimaryRouteLayer](./RouteLayerProvider.md#initializePrimaryRouteLayer\(com.trimblemaps.mapsdk.maps.Style,java.lang.Boolean,java.lang.Integer\))(Style style, [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) roundedLineCap, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) color)` |  |
        | `abstract LineLayer` | `[initializePrimaryRouteTrafficLayer](./RouteLayerProvider.md#initializePrimaryRouteTrafficLayer\(com.trimblemaps.mapsdk.maps.Style,java.lang.Boolean,java.lang.Integer\))(Style style, [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) roundedLineCap, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) color)` |  |
        | `abstract LineLayer` | `[initializeAlternativeRouteLayer](./RouteLayerProvider.md#initializeAlternativeRouteLayer\(com.trimblemaps.mapsdk.maps.Style,java.lang.Boolean,java.lang.Integer\))(Style style, [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) roundedLineCap, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) color)` |  |
        | `abstract SymbolLayer` | `[initializeWayPointLayer](./RouteLayerProvider.md#initializeWayPointLayer\(com.trimblemaps.mapsdk.maps.Style,android.graphics.drawable.Drawable,android.graphics.drawable.Drawable,android.graphics.drawable.Drawable\))(Style style, [Drawable](https://developer.android.com/reference/kotlin/android/graphics/drawable/Drawable.html) originIcon, [Drawable](https://developer.android.com/reference/kotlin/android/graphics/drawable/Drawable.html) intermediateIcon, [Drawable](https://developer.android.com/reference/kotlin/android/graphics/drawable/Drawable.html) destinationIcon)` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### initializePrimaryRouteCasingLayer

            ```
             abstract LineLayer initializePrimaryRouteCasingLayer(Style style, Integer color)
            ```

        -   #### initializeAlternativeRouteCasingLayer

            ```
             abstract LineLayer initializeAlternativeRouteCasingLayer(Style style, Integer color)
            ```

        -   #### initializePrimaryRouteLayer

            ```
             abstract LineLayer initializePrimaryRouteLayer(Style style, Boolean roundedLineCap, Integer color)
            ```

        -   #### initializePrimaryRouteTrafficLayer

            ```
             abstract LineLayer initializePrimaryRouteTrafficLayer(Style style, Boolean roundedLineCap, Integer color)
            ```

        -   #### initializeAlternativeRouteLayer

            ```
             abstract LineLayer initializeAlternativeRouteLayer(Style style, Boolean roundedLineCap, Integer color)
            ```

        -   #### initializeWayPointLayer

            ```
             abstract SymbolLayer initializeWayPointLayer(Style style, Drawable originIcon, Drawable intermediateIcon, Drawable destinationIcon)
            ```

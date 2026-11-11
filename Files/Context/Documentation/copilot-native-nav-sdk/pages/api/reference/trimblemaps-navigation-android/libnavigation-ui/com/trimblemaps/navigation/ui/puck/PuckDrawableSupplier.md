---
title: "PuckDrawableSupplier 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/puck/PuckDrawableSupplier.html"
fetched_at: "2026-11-03T23:59:21.710Z"
---

Package [com.trimblemaps.navigation.ui.puck](./package-summary.md)

## Interface PuckDrawableSupplier

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface PuckDrawableSupplier

    ```

    Allows custom implementation of different drawables for puck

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
        | `abstract [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getPuckDrawable](./PuckDrawableSupplier.md#getPuckDrawable\(com.trimblemaps.navigation.base.trip.model.RouteProgressState\))(RouteProgressState routeProgressState)` | Based on the @param routeProgressState return a drawable resource int to represent the puck used on the map while navigating. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getPuckDrawable

            ```
            @DrawableRes() abstract Integer getPuckDrawable(RouteProgressState routeProgressState)
            ```

            Based on the @param routeProgressState return a drawable resource int to represent the puck used on the map while navigating.

            **Parameters:**

            `routeProgressState` - various progress state that can occur while navigating

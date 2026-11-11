---
title: "OnWayNameChangedListener 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/map/OnWayNameChangedListener.html"
fetched_at: "2026-11-03T23:58:08.035Z"
---

Package [com.trimblemaps.navigation.ui.map](./package-summary.md)

## Interface OnWayNameChangedListener

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface OnWayNameChangedListener

    ```

    A listener that can be added to the [NavigationTrimbleMapsMap](./NavigationTrimbleMapsMap.md) with [addOnWayNameChangedListener](./NavigationTrimbleMapsMap.md#addOnWayNameChangedListener\(com.trimblemaps.navigation.ui.map.OnWayNameChangedListener\)).

    This listener is triggered when a new way name is found along the route and it only triggers after [updateWaynameQueryMap](./NavigationTrimbleMapsMap.md#updateWaynameQueryMap\(boolean\)) fires. This listener will be triggered regardless of the map way name visibility. ([setWayNameActive](../NavigationView.md#setWayNameActive\(boolean\))). This is so you can hide our implementation of the way name UI and update your own if you'd like.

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
        | `abstract void` | `[onWayNameChanged](./OnWayNameChangedListener.md#onWayNameChanged\(java.lang.String\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [String](https://developer.android.com/reference/kotlin/java/lang/String.html) wayName)` | Triggered every time a new way name is found along the route. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onWayNameChanged

            ```
             abstract void onWayNameChanged(@NonNull() String wayName)
            ```

            Triggered every time a new way name is found along the route. This will mainly be when transitioning steps, onto new roads.

            **Parameters:**

            `wayName` - found along the route

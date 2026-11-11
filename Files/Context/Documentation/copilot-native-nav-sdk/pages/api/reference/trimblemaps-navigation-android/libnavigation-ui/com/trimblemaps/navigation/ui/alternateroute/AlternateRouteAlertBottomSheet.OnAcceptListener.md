---
title: "OnAcceptListener 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/alternateroute/AlternateRouteAlertBottomSheet.OnAcceptListener.html"
fetched_at: "2026-11-03T23:58:12.726Z"
---

Package [com.trimblemaps.navigation.ui.alternateroute](./package-summary.md)

## Interface AlternateRouteAlertBottomSheet.OnAcceptListener

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface AlternateRouteAlertBottomSheet.OnAcceptListener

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onAccept](./AlternateRouteAlertBottomSheet.OnAcceptListener.md#onAccept\(com.trimblemaps.api.directions.v1.models.DirectionsResponse\))(DirectionsResponse selectedFasterRoute)` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onAccept

            ```
             abstract Unit onAccept(DirectionsResponse selectedFasterRoute)
            ```

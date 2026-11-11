---
title: "RouteStyleDescriptor 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/route/RouteStyleDescriptor.html"
fetched_at: "2026-11-03T23:59:11.165Z"
---

Package [com.trimblemaps.navigation.ui.route](./package-summary.md)

## Class RouteStyleDescriptor

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class RouteStyleDescriptor

    ```

    This class is used for describing the route line color(s) at runtime.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[routeIdentifier](./RouteStyleDescriptor.md#routeIdentifier)` |  |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[lineColorResourceId](./RouteStyleDescriptor.md#lineColorResourceId)` |  |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[lineShieldColorResourceId](./RouteStyleDescriptor.md#lineShieldColorResourceId)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[RouteStyleDescriptor](#RouteStyleDescriptor\(java.lang.String,java.lang.Integer,java.lang.Integer\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) routeIdentifier, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) lineColorResourceId, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) lineShieldColorResourceId)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getRouteIdentifier](./RouteStyleDescriptor.md#getRouteIdentifier\(\))()` |  |
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getLineColorResourceId](./RouteStyleDescriptor.md#getLineColorResourceId\(\))()` |  |
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getLineShieldColorResourceId](./RouteStyleDescriptor.md#getLineShieldColorResourceId\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### RouteStyleDescriptor

            ```
            RouteStyleDescriptor(String routeIdentifier, Integer lineColorResourceId, Integer lineShieldColorResourceId)
            ```

            **Parameters:**

            `routeIdentifier` - a string that identifies routes which should have their color overridden

            `lineColorResourceId` - the color of the route line

            `lineShieldColorResourceId` - the color of the shield line which appears below the route line and is normally wider providing a visual border for the route line.

    -   ### Method Detail

        -   #### getRouteIdentifier

            ```
             final String getRouteIdentifier()
            ```

        -   #### getLineColorResourceId

            ```
             final Integer getLineColorResourceId()
            ```

        -   #### getLineShieldColorResourceId

            ```
             final Integer getLineShieldColorResourceId()
            ```

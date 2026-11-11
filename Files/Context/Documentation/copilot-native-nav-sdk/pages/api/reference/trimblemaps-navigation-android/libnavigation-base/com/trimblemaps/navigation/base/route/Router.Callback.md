---
title: "Callback"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/route/Router.Callback.html"
fetched_at: "2026-11-03T23:56:44.656Z"
---

Package [com.trimblemaps.navigation.base.route](./package-summary.md)

## Interface Router.Callback

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface Router.Callback

    ```

    Callback for Router fetching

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
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onResponse](./Router.Callback.md#onResponse\(com.trimblemaps.api.directions.v1.models.DirectionsResponse\))(DirectionsResponse response)` | Non-empty list of DirectionsRoute |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onFailure](./Router.Callback.md#onFailure\(java.lang.Throwable\))([Throwable](https://developer.android.com/reference/kotlin/java/lang/Throwable.html) throwable)` |  |
        | `abstract [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[onCanceled](./Router.Callback.md#onCanceled\(\))()` | Called whenever a route request is canceled. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onResponse

            ```
             abstract Unit onResponse(DirectionsResponse response)
            ```

            Non-empty list of DirectionsRoute

        -   #### onFailure

            ```
             abstract Unit onFailure(Throwable throwable)
            ```

            **Parameters:**

            `throwable` - Throwable safety error.

        -   #### onCanceled

            ```
             abstract Unit onCanceled()
            ```

            Called whenever a route request is canceled.

---
title: "SummaryModel 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/summary/SummaryModel.html"
fetched_at: "2026-11-03T23:59:12.436Z"
---

Package [com.trimblemaps.navigation.ui.summary](./package-summary.md)

## Class SummaryModel

-   **All Implemented Interfaces:**

    * * *

    ```
    public class SummaryModel

    ```

    Model that transforms the current route progress to formatted display data.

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
        | `static [SummaryModel](./SummaryModel.md)` | `[create](./SummaryModel.md#create\(android.content.Context,com.trimblemaps.navigation.base.formatter.DistanceFormatter,com.trimblemaps.navigation.base.trip.model.RouteProgress,int,java.lang.String\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context, @[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() DistanceFormatter distanceFormatter, @[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() RouteProgress progress, int timeFormatType, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) timeZone)` | Creates a new summary display model. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### create

            ```
            @NonNull() static SummaryModel create(@NonNull() Context context, @NonNull() DistanceFormatter distanceFormatter, @NonNull() RouteProgress progress, int timeFormatType, String timeZone)
            ```

            Creates a new summary display model.

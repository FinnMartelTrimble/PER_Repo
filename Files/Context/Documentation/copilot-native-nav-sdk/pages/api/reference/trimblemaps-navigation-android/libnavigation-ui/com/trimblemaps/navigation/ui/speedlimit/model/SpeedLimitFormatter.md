---
title: "SpeedLimitFormatter 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/speedlimit/model/SpeedLimitFormatter.html"
fetched_at: "2026-11-03T23:59:23.793Z"
---

Package [com.trimblemaps.navigation.ui.speedlimit.model](./package-summary.md)

## Class SpeedLimitFormatter

-   **All Implemented Interfaces:**

    `com.trimblemaps.navigation.base.formatter.ValueFormatter`

    * * *

    ```
    public final class SpeedLimitFormatter
     implements ValueFormatter<UpdateSpeedLimitValue, String>

    ```

    Formats speed limit data to a string for displaying to a user.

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
        | `[SpeedLimitFormatter](#SpeedLimitFormatter\(android.content.Context\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[format](./SpeedLimitFormatter.md#format\(com.trimblemaps.navigation.ui.speedlimit.model.UpdateSpeedLimitValue\))([UpdateSpeedLimitValue](./UpdateSpeedLimitValue.md) update)` | Formats speed limit data. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### SpeedLimitFormatter

            ```
            SpeedLimitFormatter(Context context)
            ```

    -   ### Method Detail

        -   #### format

            ```
             String format(UpdateSpeedLimitValue update)
            ```

            Formats speed limit data.

            **Parameters:**

            `update` - a state containing speed limit related data

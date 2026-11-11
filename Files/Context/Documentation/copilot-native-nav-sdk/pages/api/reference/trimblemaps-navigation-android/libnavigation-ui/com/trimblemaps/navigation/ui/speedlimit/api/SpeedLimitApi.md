---
title: "SpeedLimitApi 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/speedlimit/api/SpeedLimitApi.html"
fetched_at: "2026-11-03T23:59:22.120Z"
---

Package [com.trimblemaps.navigation.ui.speedlimit.api](./package-summary.md)

## Class SpeedLimitApi

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class SpeedLimitApi

    ```

    An implementation of the [SpeedLimitApi](./SpeedLimitApi.md) for formatting speed limit view related data.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private ValueFormatter<[UpdateSpeedLimitValue](../model/UpdateSpeedLimitValue.md), [String](https://developer.android.com/reference/kotlin/java/lang/String.html)>` | `[formatter](./SpeedLimitApi.md#formatter)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[SpeedLimitApi](#SpeedLimitApi\(com.trimblemaps.navigation.base.formatter.ValueFormatter\))(ValueFormatter<[UpdateSpeedLimitValue](../model/UpdateSpeedLimitValue.md), [String](https://developer.android.com/reference/kotlin/java/lang/String.html)> formatter)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final ValueFormatter<[UpdateSpeedLimitValue](../model/UpdateSpeedLimitValue.md), [String](https://developer.android.com/reference/kotlin/java/lang/String.html)>` | `[getFormatter](./SpeedLimitApi.md#getFormatter\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setFormatter](./SpeedLimitApi.md#setFormatter\(com.trimblemaps.navigation.base.formatter.ValueFormatter\))(ValueFormatter<[UpdateSpeedLimitValue](../model/UpdateSpeedLimitValue.md), [String](https://developer.android.com/reference/kotlin/java/lang/String.html)> formatter)` |  |
        | `final Expected<[UpdateSpeedLimitValue](../model/UpdateSpeedLimitValue.md), [UpdateSpeedLimitError](../model/UpdateSpeedLimitError.md)>` | `[updateSpeedLimit](./SpeedLimitApi.md#updateSpeedLimit\(com.trimblemaps.navigation.base.speed.model.SpeedLimit\))(SpeedLimit speedLimit)` | Evaluates the SpeedLimit data into a state that can be rendered by the view. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### SpeedLimitApi

            ```
            SpeedLimitApi(ValueFormatter<UpdateSpeedLimitValue, String> formatter)
            ```

            **Parameters:**

            `formatter` - formats the speed limit data into a string for displaying in the UI

    -   ### Method Detail

        -   #### getFormatter

            ```
             final ValueFormatter<UpdateSpeedLimitValue, String> getFormatter()
            ```

        -   #### setFormatter

            ```
             final Unit setFormatter(ValueFormatter<UpdateSpeedLimitValue, String> formatter)
            ```

            **Parameters:**

            `formatter` - formats the speed limit data into a string for displaying in the UI

        -   #### updateSpeedLimit

            ```
             final Expected<UpdateSpeedLimitValue, UpdateSpeedLimitError> updateSpeedLimit(SpeedLimit speedLimit)
            ```

            Evaluates the SpeedLimit data into a state that can be rendered by the view.

            **Parameters:**

            `speedLimit` - a [speedLimit](./SpeedLimitApi.md#updateSpeedLimit\(com.trimblemaps.navigation.base.speed.model.SpeedLimit\)) instance

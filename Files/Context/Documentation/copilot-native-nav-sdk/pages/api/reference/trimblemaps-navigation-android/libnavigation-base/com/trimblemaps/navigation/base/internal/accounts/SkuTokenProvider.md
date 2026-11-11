---
title: "SkuTokenProvider"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/internal/accounts/SkuTokenProvider.html"
fetched_at: "2026-11-03T23:55:53.385Z"
---

Package [com.trimblemaps.navigation.base.internal.accounts](./package-summary.md)

## Interface SkuTokenProvider

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface SkuTokenProvider

    ```

    Internal usage.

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
        | `abstract [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[obtainSkuToken](./SkuTokenProvider.md#obtainSkuToken\(\))()` | Returns current SDK SKU token needed for API Routing Tiles. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### obtainSkuToken

            ```
             abstract String obtainSkuToken()
            ```

            Returns current SDK SKU token needed for API Routing Tiles.

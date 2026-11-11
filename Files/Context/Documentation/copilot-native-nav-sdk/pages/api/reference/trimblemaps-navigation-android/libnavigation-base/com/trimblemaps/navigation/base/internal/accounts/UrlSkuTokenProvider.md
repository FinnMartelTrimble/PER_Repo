---
title: "UrlSkuTokenProvider"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/internal/accounts/UrlSkuTokenProvider.html"
fetched_at: "2026-11-03T23:55:54.075Z"
---

Package [com.trimblemaps.navigation.base.internal.accounts](./package-summary.md)

## Interface UrlSkuTokenProvider

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface UrlSkuTokenProvider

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
        | `abstract [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[obtainUrlWithSkuToken](./UrlSkuTokenProvider.md#obtainUrlWithSkuToken\(java.lang.String,java.lang.Integer\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) resourceUrl, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) querySize)` | Returns a token attached to the URL query or the given [resourceUrl](./UrlSkuTokenProvider.md#obtainUrlWithSkuToken\(java.lang.String,java.lang.Integer\)). |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### obtainUrlWithSkuToken

            ```
             abstract String obtainUrlWithSkuToken(String resourceUrl, Integer querySize)
            ```

            Returns a token attached to the URL query or the given [resourceUrl](./UrlSkuTokenProvider.md#obtainUrlWithSkuToken\(java.lang.String,java.lang.Integer\)).

---
title: "DistanceFormatter"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/formatter/DistanceFormatter.html"
fetched_at: "2026-11-03T23:55:50.270Z"
---

Package [com.trimblemaps.navigation.base.formatter](./package-summary.md)

## Interface DistanceFormatter

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface DistanceFormatter

    ```

    An interface, which provides correctly formatted distances.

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
        | `abstract [SpannableString](https://developer.android.com/reference/kotlin/android/text/SpannableString.html)` | `[formatDistance](./DistanceFormatter.md#formatDistance\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) distance)` | Returns a formatted SpannableString |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### formatDistance

            ```
             abstract SpannableString formatDistance(Double distance)
            ```

            Returns a formatted SpannableString

            **Parameters:**

            `distance` - in meters

---
title: "TrimbleMapsDistanceFormatter 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/internal/formatter/TrimbleMapsDistanceFormatter.html"
fetched_at: "2026-11-03T23:53:52.812Z"
---

Package [com.trimblemaps.navigation.core.internal.formatter](./package-summary.md)

## Class TrimbleMapsDistanceFormatter

-   **All Implemented Interfaces:**

    `com.trimblemaps.navigation.base.formatter.DistanceFormatter`

    * * *

    ```
    public final class TrimbleMapsDistanceFormatter
     implements DistanceFormatter

    ```

    Creates an instance of DistanceFormatter, which can format distances in meters based on a language format and unit type.

    This constructor will infer device language and unit type using the device locale.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public final class` | `[TrimbleMapsDistanceFormatter.Builder](./TrimbleMapsDistanceFormatter.Builder.md)` | Builder of [TrimbleMapsDistanceFormatter](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/internal/formatter/com/trimblemaps/navigation/core/internal/formatter/TrimbleMapsDistanceFormatter.html) |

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
        | `final [TrimbleMapsDistanceFormatter.Builder](./TrimbleMapsDistanceFormatter.Builder.md)` | `[toBuilder](./TrimbleMapsDistanceFormatter.md#toBuilder\(\))()` |  |
        | `[SpannableString](https://developer.android.com/reference/kotlin/android/text/SpannableString.html)` | `[formatDistance](./TrimbleMapsDistanceFormatter.md#formatDistance\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) distance)` | Returns a formatted SpannableString with bold and size formatting. |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[equals](./TrimbleMapsDistanceFormatter.md#equals\(java.lang.Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) other)` |  |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[hashCode](./TrimbleMapsDistanceFormatter.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./TrimbleMapsDistanceFormatter.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### toBuilder

            ```
             final TrimbleMapsDistanceFormatter.Builder toBuilder()
            ```

        -   #### formatDistance

            ```
             SpannableString formatDistance(Double distance)
            ```

            Returns a formatted SpannableString with bold and size formatting. I.e., "10 mi", "350 m"

            **Parameters:**

            `distance` - in meters

        -   #### equals

            ```
             Boolean equals(Object other)
            ```

        -   #### hashCode

            ```
             Integer hashCode()
            ```

        -   #### toString

            ```
             String toString()
            ```

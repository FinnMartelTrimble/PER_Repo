---
title: "EHorizonOptions"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/options/EHorizonOptions.html"
fetched_at: "2026-11-03T23:56:03.822Z"
---

Package [com.trimblemaps.navigation.base.options](./package-summary.md)

## Class EHorizonOptions

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class EHorizonOptions

    ```

    Defines options for EHorizon.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public final class` | `[EHorizonOptions.Builder](./EHorizonOptions.Builder.md)` | Build a new [EHorizonOptions](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/options/com/trimblemaps/navigation/base/options/EHorizonOptions.html) |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[length](./EHorizonOptions.md#length)` |  |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[expansion](./EHorizonOptions.md#expansion)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[branchLength](./EHorizonOptions.md#branchLength)` |  |
        | `private final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[includeGeometries](./EHorizonOptions.md#includeGeometries)` |  |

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
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getLength](./EHorizonOptions.md#getLength\(\))()` |  |
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getExpansion](./EHorizonOptions.md#getExpansion\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getBranchLength](./EHorizonOptions.md#getBranchLength\(\))()` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[getIncludeGeometries](./EHorizonOptions.md#getIncludeGeometries\(\))()` |  |
        | `final [EHorizonOptions.Builder](./EHorizonOptions.Builder.md)` | `[toBuilder](./EHorizonOptions.md#toBuilder\(\))()` | Get a builder to customize a subset of current options. |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[equals](./EHorizonOptions.md#equals\(java.lang.Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) other)` | Regenerate whenever a change is made |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[hashCode](./EHorizonOptions.md#hashCode\(\))()` | Regenerate whenever a change is made |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./EHorizonOptions.md#toString\(\))()` | Returns a string representation of the object. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getLength

            ```
             final Double getLength()
            ```

        -   #### getExpansion

            ```
             final Integer getExpansion()
            ```

        -   #### getBranchLength

            ```
             final Double getBranchLength()
            ```

        -   #### getIncludeGeometries

            ```
             final Boolean getIncludeGeometries()
            ```

        -   #### toBuilder

            ```
             final EHorizonOptions.Builder toBuilder()
            ```

            Get a builder to customize a subset of current options.

        -   #### equals

            ```
             Boolean equals(Object other)
            ```

            Regenerate whenever a change is made

        -   #### hashCode

            ```
             Integer hashCode()
            ```

            Regenerate whenever a change is made

        -   #### toString

            ```
             String toString()
            ```

            Returns a string representation of the object.

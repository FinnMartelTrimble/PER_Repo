---
title: "Builder"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/options/EHorizonOptions.Builder.html"
fetched_at: "2026-11-03T23:56:43.275Z"
---

Package [com.trimblemaps.navigation.base.options](./package-summary.md)

## Class EHorizonOptions.Builder

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class EHorizonOptions.Builder

    ```

    Build a new [EHorizonOptions](./EHorizonOptions.md)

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
        | `[EHorizonOptions.Builder](#EHorizonOptions.Builder\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [EHorizonOptions.Builder](./EHorizonOptions.Builder.md)` | `[length](./EHorizonOptions.Builder.md#length\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) length)` | Override he minimum length of the EHorizon ahead of the current position. |
        | `final [EHorizonOptions.Builder](./EHorizonOptions.Builder.md)` | `[expansion](./EHorizonOptions.Builder.md#expansion\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) expansion)` | Override the number of levels to expand. |
        | `final [EHorizonOptions.Builder](./EHorizonOptions.Builder.md)` | `[branchLength](./EHorizonOptions.Builder.md#branchLength\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) branchLength)` | Override the minimum length to expand branches. |
        | `final [EHorizonOptions.Builder](./EHorizonOptions.Builder.md)` | `[includeGeometries](./EHorizonOptions.Builder.md#includeGeometries\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) includeGeometries)` | Override the flag to enable/disable geometries in the EHorizon. |
        | `final [EHorizonOptions](./EHorizonOptions.md)` | `[build](./EHorizonOptions.Builder.md#build\(\))()` | Build the [EHorizonOptions](./EHorizonOptions.md) |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### EHorizonOptions.Builder

            ```
            EHorizonOptions.Builder()
            ```

    -   ### Method Detail

        -   #### length

            ```
             final EHorizonOptions.Builder length(Double length)
            ```

            Override he minimum length of the EHorizon ahead of the current position.

        -   #### expansion

            ```
             final EHorizonOptions.Builder expansion(Integer expansion)
            ```

            Override the number of levels to expand.

        -   #### branchLength

            ```
             final EHorizonOptions.Builder branchLength(Double branchLength)
            ```

            Override the minimum length to expand branches.

        -   #### includeGeometries

            ```
             final EHorizonOptions.Builder includeGeometries(Boolean includeGeometries)
            ```

            Override the flag to enable/disable geometries in the EHorizon.

        -   #### build

            ```
             final EHorizonOptions build()
            ```

            Build the [EHorizonOptions](./EHorizonOptions.md)

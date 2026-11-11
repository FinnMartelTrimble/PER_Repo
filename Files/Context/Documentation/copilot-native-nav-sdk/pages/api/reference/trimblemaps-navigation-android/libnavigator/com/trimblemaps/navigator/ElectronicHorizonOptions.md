---
title: "ElectronicHorizonOptions"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/ElectronicHorizonOptions.html"
fetched_at: "2026-11-04T00:01:00.845Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class ElectronicHorizonOptions

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class ElectronicHorizonOptions
     implements Serializable

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final double` | `[length](./ElectronicHorizonOptions.md#length)` |  |
        | `public final byte` | `[expansion](./ElectronicHorizonOptions.md#expansion)` |  |
        | `public final double` | `[branchLength](./ElectronicHorizonOptions.md#branchLength)` |  |
        | `public final boolean` | `[includeGeometries](./ElectronicHorizonOptions.md#includeGeometries)` |  |
        | `public final boolean` | `[doNotRecalculateInUncertainState](./ElectronicHorizonOptions.md#doNotRecalculateInUncertainState)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[ElectronicHorizonOptions](#ElectronicHorizonOptions\(double,byte,double,boolean,boolean\))(double length, byte expansion, double branchLength, boolean includeGeometries, boolean doNotRecalculateInUncertainState)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `double` | `[getLength](./ElectronicHorizonOptions.md#getLength\(\))()` |  |
        | `byte` | `[getExpansion](./ElectronicHorizonOptions.md#getExpansion\(\))()` |  |
        | `double` | `[getBranchLength](./ElectronicHorizonOptions.md#getBranchLength\(\))()` |  |
        | `boolean` | `[getIncludeGeometries](./ElectronicHorizonOptions.md#getIncludeGeometries\(\))()` |  |
        | `boolean` | `[getDoNotRecalculateInUncertainState](./ElectronicHorizonOptions.md#getDoNotRecalculateInUncertainState\(\))()` |  |
        | `boolean` | `[equals](./ElectronicHorizonOptions.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./ElectronicHorizonOptions.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./ElectronicHorizonOptions.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### ElectronicHorizonOptions

            ```
            ElectronicHorizonOptions(double length, byte expansion, double branchLength, boolean includeGeometries, boolean doNotRecalculateInUncertainState)
            ```

    -   ### Method Detail

        -   #### getLength

            ```
             double getLength()
            ```

        -   #### getExpansion

            ```
             byte getExpansion()
            ```

        -   #### getBranchLength

            ```
             double getBranchLength()
            ```

        -   #### getIncludeGeometries

            ```
             boolean getIncludeGeometries()
            ```

        -   #### getDoNotRecalculateInUncertainState

            ```
             boolean getDoNotRecalculateInUncertainState()
            ```

        -   #### equals

            ```
             boolean equals(Object object)
            ```

        -   #### hashCode

            ```
             int hashCode()
            ```

        -   #### toString

            ```
             String toString()
            ```

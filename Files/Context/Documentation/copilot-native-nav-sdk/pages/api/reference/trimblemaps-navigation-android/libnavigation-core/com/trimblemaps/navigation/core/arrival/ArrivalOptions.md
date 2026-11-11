---
title: "ArrivalOptions 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/arrival/ArrivalOptions.html"
fetched_at: "2026-11-03T23:53:36.149Z"
---

Package [com.trimblemaps.navigation.core.arrival](./package-summary.md)

## Class ArrivalOptions

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class ArrivalOptions

    ```

    Choose when to be notified of arrival.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public final class` | `[ArrivalOptions.Builder](./ArrivalOptions.Builder.md)` | Build your [ArrivalOptions](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/arrival/com/trimblemaps/navigation/core/arrival/ArrivalOptions.html). |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[arrivalInSeconds](./ArrivalOptions.md#arrivalInSeconds)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[arrivalInMeters](./ArrivalOptions.md#arrivalInMeters)` |  |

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
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getArrivalInSeconds](./ArrivalOptions.md#getArrivalInSeconds\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getArrivalInMeters](./ArrivalOptions.md#getArrivalInMeters\(\))()` |  |
        | `final [ArrivalOptions.Builder](./ArrivalOptions.Builder.md)` | `[toBuilder](./ArrivalOptions.md#toBuilder\(\))()` |  |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[equals](./ArrivalOptions.md#equals\(java.lang.Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) other)` | Regenerate whenever a change is made |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[hashCode](./ArrivalOptions.md#hashCode\(\))()` | Regenerate whenever a change is made |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./ArrivalOptions.md#toString\(\))()` | Returns a string representation of the object. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getArrivalInSeconds

            ```
             final Double getArrivalInSeconds()
            ```

        -   #### getArrivalInMeters

            ```
             final Double getArrivalInMeters()
            ```

        -   #### toBuilder

            ```
             final ArrivalOptions.Builder toBuilder()
            ```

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

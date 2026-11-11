---
title: "IncidentCongestion"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/alert/IncidentCongestion.html"
fetched_at: "2026-11-03T23:56:18.497Z"
---

Package [com.trimblemaps.navigation.base.trip.model.alert](./package-summary.md)

## Class IncidentCongestion

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class IncidentCongestion

    ```

    Quantitative descriptor of congestion of [IncidentAlert](./IncidentAlert.md).

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public final class` | `[IncidentCongestion.Builder](./IncidentCongestion.Builder.md)` | Use to create a new instance. |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[value](./IncidentCongestion.md#value)` |  |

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
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getValue](./IncidentCongestion.md#getValue\(\))()` |  |
        | `final [IncidentCongestion.Builder](./IncidentCongestion.Builder.md)` | `[toBuilder](./IncidentCongestion.md#toBuilder\(\))()` | Transform this object into a builder to mutate the values. |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[equals](./IncidentCongestion.md#equals\(java.lang.Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) other)` | Indicates whether some other object is "equal to" this one. |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[hashCode](./IncidentCongestion.md#hashCode\(\))()` | Returns a hash code value for the object. |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./IncidentCongestion.md#toString\(\))()` | Returns a string representation of the object. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getValue

            ```
             final Integer getValue()
            ```

        -   #### toBuilder

            ```
             final IncidentCongestion.Builder toBuilder()
            ```

            Transform this object into a builder to mutate the values.

        -   #### equals

            ```
             Boolean equals(Object other)
            ```

            Indicates whether some other object is "equal to" this one.

        -   #### hashCode

            ```
             Integer hashCode()
            ```

            Returns a hash code value for the object.

        -   #### toString

            ```
             String toString()
            ```

            Returns a string representation of the object.

---
title: "IncidentInfo"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/alert/IncidentInfo.html"
fetched_at: "2026-11-03T23:56:20.277Z"
---

Package [com.trimblemaps.navigation.base.trip.model.alert](./package-summary.md)

## Class IncidentInfo

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class IncidentInfo

    ```

    Additional info of [IncidentAlert](./IncidentAlert.md).

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public final class` | `[IncidentInfo.Builder](./IncidentInfo.Builder.md)` | Use to create a new instance. |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[id](./IncidentInfo.md#id)` |  |
        | `private final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[type](./IncidentInfo.md#type)` |  |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[impact](./IncidentInfo.md#impact)` |  |
        | `private final [IncidentCongestion](./IncidentCongestion.md)` | `[congestion](./IncidentInfo.md#congestion)` |  |
        | `private final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isClosed](./IncidentInfo.md#isClosed\(\))` |  |
        | `private final [Date](https://developer.android.com/reference/kotlin/java/util/Date.html)` | `[creationTime](./IncidentInfo.md#creationTime)` |  |
        | `private final [Date](https://developer.android.com/reference/kotlin/java/util/Date.html)` | `[startTime](./IncidentInfo.md#startTime)` |  |
        | `private final [Date](https://developer.android.com/reference/kotlin/java/util/Date.html)` | `[endTime](./IncidentInfo.md#endTime)` |  |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[description](./IncidentInfo.md#description)` |  |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[subType](./IncidentInfo.md#subType)` |  |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[subTypeDescription](./IncidentInfo.md#subTypeDescription)` |  |
        | `private final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)>` | `[alertcCodes](./IncidentInfo.md#alertcCodes)` |  |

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
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getId](./IncidentInfo.md#getId\(\))()` |  |
        | `final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getType](./IncidentInfo.md#getType\(\))()` |  |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getImpact](./IncidentInfo.md#getImpact\(\))()` |  |
        | `final [IncidentCongestion](./IncidentCongestion.md)` | `[getCongestion](./IncidentInfo.md#getCongestion\(\))()` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isClosed](./IncidentInfo.md#isClosed\(\))()` |  |
        | `final [Date](https://developer.android.com/reference/kotlin/java/util/Date.html)` | `[getCreationTime](./IncidentInfo.md#getCreationTime\(\))()` |  |
        | `final [Date](https://developer.android.com/reference/kotlin/java/util/Date.html)` | `[getStartTime](./IncidentInfo.md#getStartTime\(\))()` |  |
        | `final [Date](https://developer.android.com/reference/kotlin/java/util/Date.html)` | `[getEndTime](./IncidentInfo.md#getEndTime\(\))()` |  |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getDescription](./IncidentInfo.md#getDescription\(\))()` |  |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getSubType](./IncidentInfo.md#getSubType\(\))()` |  |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getSubTypeDescription](./IncidentInfo.md#getSubTypeDescription\(\))()` |  |
        | `final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)>` | `[getAlertcCodes](./IncidentInfo.md#getAlertcCodes\(\))()` |  |
        | `final [IncidentInfo.Builder](./IncidentInfo.Builder.md)` | `[toBuilder](./IncidentInfo.md#toBuilder\(\))()` | Transform this object into a builder to mutate the values. |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[equals](./IncidentInfo.md#equals\(java.lang.Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) other)` | Indicates whether some other object is "equal to" this one. |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[hashCode](./IncidentInfo.md#hashCode\(\))()` | Returns a hash code value for the object. |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./IncidentInfo.md#toString\(\))()` | Returns a string representation of the object. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getId

            ```
             final String getId()
            ```

        -   #### getType

            ```
             final Integer getType()
            ```

        -   #### getImpact

            ```
             final String getImpact()
            ```

        -   #### getCongestion

            ```
             final IncidentCongestion getCongestion()
            ```

        -   #### isClosed

            ```
             final Boolean isClosed()
            ```

        -   #### getCreationTime

            ```
             final Date getCreationTime()
            ```

        -   #### getStartTime

            ```
             final Date getStartTime()
            ```

        -   #### getEndTime

            ```
             final Date getEndTime()
            ```

        -   #### getDescription

            ```
             final String getDescription()
            ```

        -   #### getSubType

            ```
             final String getSubType()
            ```

        -   #### getSubTypeDescription

            ```
             final String getSubTypeDescription()
            ```

        -   #### getAlertcCodes

            ```
             final List<Integer> getAlertcCodes()
            ```

        -   #### toBuilder

            ```
             final IncidentInfo.Builder toBuilder()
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

---
title: "Builder"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/alert/IncidentInfo.Builder.html"
fetched_at: "2026-11-03T23:55:36.833Z"
---

Package [com.trimblemaps.navigation.base.trip.model.alert](./package-summary.md)

## Class IncidentInfo.Builder

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class IncidentInfo.Builder

    ```

    Use to create a new instance.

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
        | `[IncidentInfo.Builder](#IncidentInfo.Builder\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) id)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [IncidentInfo.Builder](./IncidentInfo.Builder.md)` | `[type](./IncidentInfo.Builder.md#type\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) incidentType)` | One of [IncidentType](./IncidentType.md). |
        | `final [IncidentInfo.Builder](./IncidentInfo.Builder.md)` | `[impact](./IncidentInfo.Builder.md#impact\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) impact)` | Severity level of incident. |
        | `final [IncidentInfo.Builder](./IncidentInfo.Builder.md)` | `[congestion](./IncidentInfo.Builder.md#congestion\(com.trimblemaps.navigation.base.trip.model.alert.IncidentCongestion\))([IncidentCongestion](./IncidentCongestion.md) congestion)` | Quantitative descriptor of congestion. |
        | `final [IncidentInfo.Builder](./IncidentInfo.Builder.md)` | `[isClosed](./IncidentInfo.Builder.md#isClosed\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) isClosed)` | True if road is closed and no possibility to pass through there. |
        | `final [IncidentInfo.Builder](./IncidentInfo.Builder.md)` | `[creationTime](./IncidentInfo.Builder.md#creationTime\(java.util.Date\))([Date](https://developer.android.com/reference/kotlin/java/util/Date.html) creationTime)` | Time the incident was created/updated in ISO8601 format. |
        | `final [IncidentInfo.Builder](./IncidentInfo.Builder.md)` | `[startTime](./IncidentInfo.Builder.md#startTime\(java.util.Date\))([Date](https://developer.android.com/reference/kotlin/java/util/Date.html) startTime)` | Start time of the incident in ISO8601 format. |
        | `final [IncidentInfo.Builder](./IncidentInfo.Builder.md)` | `[endTime](./IncidentInfo.Builder.md#endTime\(java.util.Date\))([Date](https://developer.android.com/reference/kotlin/java/util/Date.html) endTime)` | End time of the incident in ISO8601 format. |
        | `final [IncidentInfo.Builder](./IncidentInfo.Builder.md)` | `[description](./IncidentInfo.Builder.md#description\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) description)` | Human-readable description of the incident suitable for displaying to the users. |
        | `final [IncidentInfo.Builder](./IncidentInfo.Builder.md)` | `[subType](./IncidentInfo.Builder.md#subType\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) subType)` | Sub-type of the incident. |
        | `final [IncidentInfo.Builder](./IncidentInfo.Builder.md)` | `[subTypeDescription](./IncidentInfo.Builder.md#subTypeDescription\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) subTypeDescription)` | Sub-type-specific description. |
        | `final [IncidentInfo.Builder](./IncidentInfo.Builder.md)` | `[alertcCodes](./IncidentInfo.Builder.md#alertcCodes\(java.util.List\))([List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)> alertcCodes)` | AlertC codes. |
        | `final [IncidentInfo](./IncidentInfo.md)` | `[build](./IncidentInfo.Builder.md#build\(\))()` | Build the object instance. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### IncidentInfo.Builder

            ```
            IncidentInfo.Builder(String id)
            ```

    -   ### Method Detail

        -   #### type

            ```
             final IncidentInfo.Builder type(Integer incidentType)
            ```

            One of [IncidentType](./IncidentType.md).

        -   #### impact

            ```
             final IncidentInfo.Builder impact(String impact)
            ```

            Severity level of incident.

        -   #### congestion

            ```
             final IncidentInfo.Builder congestion(IncidentCongestion congestion)
            ```

            Quantitative descriptor of congestion.

        -   #### isClosed

            ```
             final IncidentInfo.Builder isClosed(Boolean isClosed)
            ```

            True if road is closed and no possibility to pass through there. False otherwise.

        -   #### creationTime

            ```
             final IncidentInfo.Builder creationTime(Date creationTime)
            ```

            Time the incident was created/updated in ISO8601 format. The incident alert can be created/updated at a different time than its occurrence.

        -   #### startTime

            ```
             final IncidentInfo.Builder startTime(Date startTime)
            ```

            Start time of the incident in ISO8601 format.

        -   #### endTime

            ```
             final IncidentInfo.Builder endTime(Date endTime)
            ```

            End time of the incident in ISO8601 format.

        -   #### description

            ```
             final IncidentInfo.Builder description(String description)
            ```

            Human-readable description of the incident suitable for displaying to the users.

        -   #### subType

            ```
             final IncidentInfo.Builder subType(String subType)
            ```

            Sub-type of the incident.

        -   #### subTypeDescription

            ```
             final IncidentInfo.Builder subTypeDescription(String subTypeDescription)
            ```

            Sub-type-specific description.

        -   #### alertcCodes

            ```
             final IncidentInfo.Builder alertcCodes(List<Integer> alertcCodes)
            ```

            AlertC codes.

        -   #### build

            ```
             final IncidentInfo build()
            ```

            Build the object instance.

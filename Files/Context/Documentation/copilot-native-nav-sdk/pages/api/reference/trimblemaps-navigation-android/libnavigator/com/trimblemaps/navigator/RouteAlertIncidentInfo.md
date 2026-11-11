---
title: "RouteAlertIncidentInfo"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/RouteAlertIncidentInfo.html"
fetched_at: "2026-11-04T00:01:15.356Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class RouteAlertIncidentInfo

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class RouteAlertIncidentInfo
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
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[id](./RouteAlertIncidentInfo.md#id)` |  |
        | `public final [RouteAlertIncidentType](./RouteAlertIncidentType.md)` | `[type](./RouteAlertIncidentInfo.md#type)` |  |
        | `public final [Date](https://developer.android.com/reference/kotlin/java/util/Date.html)` | `[startTime](./RouteAlertIncidentInfo.md#startTime)` |  |
        | `public final [Date](https://developer.android.com/reference/kotlin/java/util/Date.html)` | `[endTime](./RouteAlertIncidentInfo.md#endTime)` |  |
        | `public final [Date](https://developer.android.com/reference/kotlin/java/util/Date.html)` | `[creationTime](./RouteAlertIncidentInfo.md#creationTime)` |  |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[iso_3166_1_alpha2](./RouteAlertIncidentInfo.md#iso_3166_1_alpha2)` |  |
        | `public final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[String](https://developer.android.com/reference/kotlin/java/lang/String.html)>` | `[lanesBlocked](./RouteAlertIncidentInfo.md#lanesBlocked)` |  |
        | `public final boolean` | `[closed](./RouteAlertIncidentInfo.md#closed)` |  |
        | `public final [RouteAlertIncidentCongestionInfo](./RouteAlertIncidentCongestionInfo.md)` | `[congestion](./RouteAlertIncidentInfo.md#congestion)` |  |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[impact](./RouteAlertIncidentInfo.md#impact)` |  |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[description](./RouteAlertIncidentInfo.md#description)` |  |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[subType](./RouteAlertIncidentInfo.md#subType)` |  |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[subTypeDescription](./RouteAlertIncidentInfo.md#subTypeDescription)` |  |
        | `public final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)>` | `[alertcCodes](./RouteAlertIncidentInfo.md#alertcCodes)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[RouteAlertIncidentInfo](#RouteAlertIncidentInfo\(java.lang.String,com.trimblemaps.navigator.RouteAlertIncidentType,java.util.Date,java.util.Date,java.util.Date,java.lang.String,java.util.List,boolean,com.trimblemaps.navigator.RouteAlertIncidentCongestionInfo,java.lang.String,java.lang.String,java.lang.String,java.lang.String,java.util.List\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) id, [RouteAlertIncidentType](./RouteAlertIncidentType.md) type, [Date](https://developer.android.com/reference/kotlin/java/util/Date.html) startTime, [Date](https://developer.android.com/reference/kotlin/java/util/Date.html) endTime, [Date](https://developer.android.com/reference/kotlin/java/util/Date.html) creationTime, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) iso_3166_1_alpha2, [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[String](https://developer.android.com/reference/kotlin/java/lang/String.html)> lanesBlocked, boolean closed, [RouteAlertIncidentCongestionInfo](./RouteAlertIncidentCongestionInfo.md) congestion, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) impact, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) description, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) subType, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) subTypeDescription, [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)> alertcCodes)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getId](./RouteAlertIncidentInfo.md#getId\(\))()` |  |
        | `[RouteAlertIncidentType](./RouteAlertIncidentType.md)` | `[getType](./RouteAlertIncidentInfo.md#getType\(\))()` |  |
        | `[Date](https://developer.android.com/reference/kotlin/java/util/Date.html)` | `[getStartTime](./RouteAlertIncidentInfo.md#getStartTime\(\))()` |  |
        | `[Date](https://developer.android.com/reference/kotlin/java/util/Date.html)` | `[getEndTime](./RouteAlertIncidentInfo.md#getEndTime\(\))()` |  |
        | `[Date](https://developer.android.com/reference/kotlin/java/util/Date.html)` | `[getCreationTime](./RouteAlertIncidentInfo.md#getCreationTime\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getIso_3166_1_alpha2](./RouteAlertIncidentInfo.md#getIso_3166_1_alpha2\(\))()` |  |
        | `[List](https://developer.android.com/reference/kotlin/java/util/List.html)<[String](https://developer.android.com/reference/kotlin/java/lang/String.html)>` | `[getLanesBlocked](./RouteAlertIncidentInfo.md#getLanesBlocked\(\))()` |  |
        | `boolean` | `[getClosed](./RouteAlertIncidentInfo.md#getClosed\(\))()` |  |
        | `[RouteAlertIncidentCongestionInfo](./RouteAlertIncidentCongestionInfo.md)` | `[getCongestion](./RouteAlertIncidentInfo.md#getCongestion\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getImpact](./RouteAlertIncidentInfo.md#getImpact\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getDescription](./RouteAlertIncidentInfo.md#getDescription\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getSubType](./RouteAlertIncidentInfo.md#getSubType\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getSubTypeDescription](./RouteAlertIncidentInfo.md#getSubTypeDescription\(\))()` |  |
        | `[List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)>` | `[getAlertcCodes](./RouteAlertIncidentInfo.md#getAlertcCodes\(\))()` |  |
        | `boolean` | `[equals](./RouteAlertIncidentInfo.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./RouteAlertIncidentInfo.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./RouteAlertIncidentInfo.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### RouteAlertIncidentInfo

            ```
            RouteAlertIncidentInfo(String id, RouteAlertIncidentType type, Date startTime, Date endTime, Date creationTime, String iso_3166_1_alpha2, List<String> lanesBlocked, boolean closed, RouteAlertIncidentCongestionInfo congestion, String impact, String description, String subType, String subTypeDescription, List<Integer> alertcCodes)
            ```

    -   ### Method Detail

        -   #### getId

            ```
            @NonNull() String getId()
            ```

        -   #### getType

            ```
            @NonNull() RouteAlertIncidentType getType()
            ```

        -   #### getStartTime

            ```
            @Nullable() Date getStartTime()
            ```

        -   #### getEndTime

            ```
            @Nullable() Date getEndTime()
            ```

        -   #### getCreationTime

            ```
            @Nullable() Date getCreationTime()
            ```

        -   #### getIso\_3166\_1\_alpha2

            ```
            @Nullable() String getIso_3166_1_alpha2()
            ```

        -   #### getLanesBlocked

            ```
            @NonNull() List<String> getLanesBlocked()
            ```

        -   #### getClosed

            ```
             boolean getClosed()
            ```

        -   #### getCongestion

            ```
            @Nullable() RouteAlertIncidentCongestionInfo getCongestion()
            ```

        -   #### getImpact

            ```
            @Nullable() String getImpact()
            ```

        -   #### getDescription

            ```
            @Nullable() String getDescription()
            ```

        -   #### getSubType

            ```
            @Nullable() String getSubType()
            ```

        -   #### getSubTypeDescription

            ```
            @Nullable() String getSubTypeDescription()
            ```

        -   #### getAlertcCodes

            ```
            @NonNull() List<Integer> getAlertcCodes()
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

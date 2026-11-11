---
title: "Edge 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/trip/model/eh/Edge.html"
fetched_at: "2026-11-03T23:54:24.033Z"
---

Package [com.trimblemaps.navigation.core.trip.model.eh](./package-summary.md)

## Class Edge

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class Edge

    ```

    Basic Edge class

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [Long](https://developer.android.com/reference/kotlin/java/lang/Long.html)` | `[id](./Edge.md#id)` |  |
        | `private final [Byte](https://developer.android.com/reference/kotlin/java/lang/Byte.html)` | `[level](./Edge.md#level)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[probability](./Edge.md#probability)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[heading](./Edge.md#heading)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[length](./Edge.md#length)` |  |
        | `private final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Edge](./Edge.md)>` | `[out](./Edge.md#out)` |  |
        | `private [Edge](./Edge.md)` | `[parent](./Edge.md#parent)` |  |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[functionRoadClass](./Edge.md#functionRoadClass)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[speed](./Edge.md#speed)` |  |
        | `private final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[ramp](./Edge.md#ramp)` |  |
        | `private final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[motorway](./Edge.md#motorway)` |  |
        | `private final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[bridge](./Edge.md#bridge)` |  |
        | `private final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[tunnel](./Edge.md#tunnel)` |  |
        | `private final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[toll](./Edge.md#toll)` |  |
        | `private final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[NameInfo](./NameInfo.md)>` | `[names](./Edge.md#names)` |  |
        | `private final [Byte](https://developer.android.com/reference/kotlin/java/lang/Byte.html)` | `[curvature](./Edge.md#curvature)` |  |
        | `private final LineString` | `[geometry](./Edge.md#geometry)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[speedLimit](./Edge.md#speedLimit)` |  |
        | `private final [Byte](https://developer.android.com/reference/kotlin/java/lang/Byte.html)` | `[laneCount](./Edge.md#laneCount)` |  |
        | `private final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[meanElevation](./Edge.md#meanElevation)` |  |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[countryCode](./Edge.md#countryCode)` |  |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[stateCode](./Edge.md#stateCode)` |  |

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
        | `final [Long](https://developer.android.com/reference/kotlin/java/lang/Long.html)` | `[getId](./Edge.md#getId\(\))()` |  |
        | `final [Byte](https://developer.android.com/reference/kotlin/java/lang/Byte.html)` | `[getLevel](./Edge.md#getLevel\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getProbability](./Edge.md#getProbability\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getHeading](./Edge.md#getHeading\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getLength](./Edge.md#getLength\(\))()` |  |
        | `final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Edge](./Edge.md)>` | `[getOut](./Edge.md#getOut\(\))()` |  |
        | `final [Edge](./Edge.md)` | `[getParent](./Edge.md#getParent\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setParent](./Edge.md#setParent\(com.trimblemaps.navigation.core.trip.model.eh.Edge\))([Edge](./Edge.md) parent)` |  |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getFunctionRoadClass](./Edge.md#getFunctionRoadClass\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getSpeed](./Edge.md#getSpeed\(\))()` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[getRamp](./Edge.md#getRamp\(\))()` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[getMotorway](./Edge.md#getMotorway\(\))()` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[getBridge](./Edge.md#getBridge\(\))()` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[getTunnel](./Edge.md#getTunnel\(\))()` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[getToll](./Edge.md#getToll\(\))()` |  |
        | `final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[NameInfo](./NameInfo.md)>` | `[getNames](./Edge.md#getNames\(\))()` |  |
        | `final [Byte](https://developer.android.com/reference/kotlin/java/lang/Byte.html)` | `[getCurvature](./Edge.md#getCurvature\(\))()` |  |
        | `final LineString` | `[getGeometry](./Edge.md#getGeometry\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getSpeedLimit](./Edge.md#getSpeedLimit\(\))()` |  |
        | `final [Byte](https://developer.android.com/reference/kotlin/java/lang/Byte.html)` | `[getLaneCount](./Edge.md#getLaneCount\(\))()` |  |
        | `final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getMeanElevation](./Edge.md#getMeanElevation\(\))()` |  |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getCountryCode](./Edge.md#getCountryCode\(\))()` |  |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getStateCode](./Edge.md#getStateCode\(\))()` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isMpp](./Edge.md#isMpp\(\))()` |  |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[equals](./Edge.md#equals\(java.lang.Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) other)` | Regenerate whenever a change is made |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[hashCode](./Edge.md#hashCode\(\))()` | Regenerate whenever a change is made |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./Edge.md#toString\(\))()` | Returns a string representation of the object. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getId

            ```
             final Long getId()
            ```

        -   #### getLevel

            ```
             final Byte getLevel()
            ```

        -   #### getProbability

            ```
             final Double getProbability()
            ```

        -   #### getHeading

            ```
             final Double getHeading()
            ```

        -   #### getLength

            ```
             final Double getLength()
            ```

        -   #### getOut

            ```
             final List<Edge> getOut()
            ```

        -   #### getParent

            ```
             final Edge getParent()
            ```

        -   #### setParent

            ```
             final Unit setParent(Edge parent)
            ```

            **Parameters:**

            `parent` - the parent Edge

        -   #### getFunctionRoadClass

            ```
             final String getFunctionRoadClass()
            ```

        -   #### getSpeed

            ```
             final Double getSpeed()
            ```

        -   #### getRamp

            ```
             final Boolean getRamp()
            ```

        -   #### getMotorway

            ```
             final Boolean getMotorway()
            ```

        -   #### getBridge

            ```
             final Boolean getBridge()
            ```

        -   #### getTunnel

            ```
             final Boolean getTunnel()
            ```

        -   #### getToll

            ```
             final Boolean getToll()
            ```

        -   #### getNames

            ```
             final List<NameInfo> getNames()
            ```

        -   #### getCurvature

            ```
             final Byte getCurvature()
            ```

        -   #### getGeometry

            ```
             final LineString getGeometry()
            ```

        -   #### getSpeedLimit

            ```
             final Double getSpeedLimit()
            ```

        -   #### getLaneCount

            ```
             final Byte getLaneCount()
            ```

        -   #### getMeanElevation

            ```
             final Double getMeanElevation()
            ```

        -   #### getCountryCode

            ```
             final String getCountryCode()
            ```

        -   #### getStateCode

            ```
             final String getStateCode()
            ```

        -   #### isMpp

            ```
             final Boolean isMpp()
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

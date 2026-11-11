---
title: "ElectronicHorizonEdge"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/ElectronicHorizonEdge.html"
fetched_at: "2026-11-04T00:00:59.236Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class ElectronicHorizonEdge

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class ElectronicHorizonEdge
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
        | `public final long` | `[id](./ElectronicHorizonEdge.md#id)` |  |
        | `public final byte` | `[level](./ElectronicHorizonEdge.md#level)` |  |
        | `public final double` | `[probability](./ElectronicHorizonEdge.md#probability)` |  |
        | `public final double` | `[heading](./ElectronicHorizonEdge.md#heading)` |  |
        | `public final double` | `[length](./ElectronicHorizonEdge.md#length)` |  |
        | `public final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[ElectronicHorizonEdge](./ElectronicHorizonEdge.md)>` | `[out](./ElectronicHorizonEdge.md#out)` |  |
        | `public final [FRC](./FRC.md)` | `[frc](./ElectronicHorizonEdge.md#frc)` |  |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[wayId](./ElectronicHorizonEdge.md#wayId)` |  |
        | `public final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[speedLimit](./ElectronicHorizonEdge.md#speedLimit)` |  |
        | `public final double` | `[speed](./ElectronicHorizonEdge.md#speed)` |  |
        | `public final boolean` | `[ramp](./ElectronicHorizonEdge.md#ramp)` |  |
        | `public final boolean` | `[motorway](./ElectronicHorizonEdge.md#motorway)` |  |
        | `public final boolean` | `[bridge](./ElectronicHorizonEdge.md#bridge)` |  |
        | `public final boolean` | `[tunnel](./ElectronicHorizonEdge.md#tunnel)` |  |
        | `public final boolean` | `[toll](./ElectronicHorizonEdge.md#toll)` |  |
        | `public final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[RoadNameInfo](./RoadNameInfo.md)>` | `[names](./ElectronicHorizonEdge.md#names)` |  |
        | `public final [Byte](https://developer.android.com/reference/kotlin/java/lang/Byte.html)` | `[laneCount](./ElectronicHorizonEdge.md#laneCount)` |  |
        | `public final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[meanElevation](./ElectronicHorizonEdge.md#meanElevation)` |  |
        | `public final byte` | `[curvature](./ElectronicHorizonEdge.md#curvature)` |  |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[countryCode](./ElectronicHorizonEdge.md#countryCode)` |  |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[stateCode](./ElectronicHorizonEdge.md#stateCode)` |  |
        | `public final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<Point>` | `[geometry](./ElectronicHorizonEdge.md#geometry)` |  |
        | `public final boolean` | `[positiveDirection](./ElectronicHorizonEdge.md#positiveDirection)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[ElectronicHorizonEdge](#ElectronicHorizonEdge\(long,byte,double,double,double,java.util.List,com.trimblemaps.navigator.FRC,java.lang.String,java.lang.Double,double,boolean,boolean,boolean,boolean,boolean,java.util.List,java.lang.Byte,java.lang.Double,byte,java.lang.String,java.lang.String,java.util.List,boolean\))(long id, byte level, double probability, double heading, double length, [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[ElectronicHorizonEdge](./ElectronicHorizonEdge.md)> out, [FRC](./FRC.md) frc, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) wayId, [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) speedLimit, double speed, boolean ramp, boolean motorway, boolean bridge, boolean tunnel, boolean toll, [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[RoadNameInfo](./RoadNameInfo.md)> names, [Byte](https://developer.android.com/reference/kotlin/java/lang/Byte.html) laneCount, [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) meanElevation, byte curvature, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) countryCode, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) stateCode, [List](https://developer.android.com/reference/kotlin/java/util/List.html)<Point> geometry, boolean positiveDirection)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `long` | `[getId](./ElectronicHorizonEdge.md#getId\(\))()` |  |
        | `byte` | `[getLevel](./ElectronicHorizonEdge.md#getLevel\(\))()` |  |
        | `double` | `[getProbability](./ElectronicHorizonEdge.md#getProbability\(\))()` |  |
        | `double` | `[getHeading](./ElectronicHorizonEdge.md#getHeading\(\))()` |  |
        | `double` | `[getLength](./ElectronicHorizonEdge.md#getLength\(\))()` |  |
        | `[List](https://developer.android.com/reference/kotlin/java/util/List.html)<[ElectronicHorizonEdge](./ElectronicHorizonEdge.md)>` | `[getOut](./ElectronicHorizonEdge.md#getOut\(\))()` |  |
        | `[FRC](./FRC.md)` | `[getFrc](./ElectronicHorizonEdge.md#getFrc\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getWayId](./ElectronicHorizonEdge.md#getWayId\(\))()` |  |
        | `[Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getSpeedLimit](./ElectronicHorizonEdge.md#getSpeedLimit\(\))()` |  |
        | `double` | `[getSpeed](./ElectronicHorizonEdge.md#getSpeed\(\))()` |  |
        | `boolean` | `[getRamp](./ElectronicHorizonEdge.md#getRamp\(\))()` |  |
        | `boolean` | `[getMotorway](./ElectronicHorizonEdge.md#getMotorway\(\))()` |  |
        | `boolean` | `[getBridge](./ElectronicHorizonEdge.md#getBridge\(\))()` |  |
        | `boolean` | `[getTunnel](./ElectronicHorizonEdge.md#getTunnel\(\))()` |  |
        | `boolean` | `[getToll](./ElectronicHorizonEdge.md#getToll\(\))()` |  |
        | `[List](https://developer.android.com/reference/kotlin/java/util/List.html)<[RoadNameInfo](./RoadNameInfo.md)>` | `[getNames](./ElectronicHorizonEdge.md#getNames\(\))()` |  |
        | `[Byte](https://developer.android.com/reference/kotlin/java/lang/Byte.html)` | `[getLaneCount](./ElectronicHorizonEdge.md#getLaneCount\(\))()` |  |
        | `[Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getMeanElevation](./ElectronicHorizonEdge.md#getMeanElevation\(\))()` |  |
        | `byte` | `[getCurvature](./ElectronicHorizonEdge.md#getCurvature\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getCountryCode](./ElectronicHorizonEdge.md#getCountryCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getStateCode](./ElectronicHorizonEdge.md#getStateCode\(\))()` |  |
        | `[List](https://developer.android.com/reference/kotlin/java/util/List.html)<Point>` | `[getGeometry](./ElectronicHorizonEdge.md#getGeometry\(\))()` |  |
        | `boolean` | `[getPositiveDirection](./ElectronicHorizonEdge.md#getPositiveDirection\(\))()` |  |
        | `boolean` | `[equals](./ElectronicHorizonEdge.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./ElectronicHorizonEdge.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./ElectronicHorizonEdge.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### ElectronicHorizonEdge

            ```
            ElectronicHorizonEdge(long id, byte level, double probability, double heading, double length, List<ElectronicHorizonEdge> out, FRC frc, String wayId, Double speedLimit, double speed, boolean ramp, boolean motorway, boolean bridge, boolean tunnel, boolean toll, List<RoadNameInfo> names, Byte laneCount, Double meanElevation, byte curvature, String countryCode, String stateCode, List<Point> geometry, boolean positiveDirection)
            ```

    -   ### Method Detail

        -   #### getId

            ```
             long getId()
            ```

        -   #### getLevel

            ```
             byte getLevel()
            ```

        -   #### getProbability

            ```
             double getProbability()
            ```

        -   #### getHeading

            ```
             double getHeading()
            ```

        -   #### getLength

            ```
             double getLength()
            ```

        -   #### getOut

            ```
            @NonNull() List<ElectronicHorizonEdge> getOut()
            ```

        -   #### getFrc

            ```
            @NonNull() FRC getFrc()
            ```

        -   #### getWayId

            ```
            @NonNull() String getWayId()
            ```

        -   #### getSpeedLimit

            ```
            @Nullable() Double getSpeedLimit()
            ```

        -   #### getSpeed

            ```
             double getSpeed()
            ```

        -   #### getRamp

            ```
             boolean getRamp()
            ```

        -   #### getMotorway

            ```
             boolean getMotorway()
            ```

        -   #### getBridge

            ```
             boolean getBridge()
            ```

        -   #### getTunnel

            ```
             boolean getTunnel()
            ```

        -   #### getToll

            ```
             boolean getToll()
            ```

        -   #### getNames

            ```
            @NonNull() List<RoadNameInfo> getNames()
            ```

        -   #### getLaneCount

            ```
            @Nullable() Byte getLaneCount()
            ```

        -   #### getMeanElevation

            ```
            @Nullable() Double getMeanElevation()
            ```

        -   #### getCurvature

            ```
             byte getCurvature()
            ```

        -   #### getCountryCode

            ```
            @Nullable() String getCountryCode()
            ```

        -   #### getStateCode

            ```
            @Nullable() String getStateCode()
            ```

        -   #### getGeometry

            ```
            @Nullable() List<Point> getGeometry()
            ```

        -   #### getPositiveDirection

            ```
             boolean getPositiveDirection()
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

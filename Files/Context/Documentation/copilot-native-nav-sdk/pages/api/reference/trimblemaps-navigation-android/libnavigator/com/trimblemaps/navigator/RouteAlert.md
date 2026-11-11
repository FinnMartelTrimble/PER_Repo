---
title: "RouteAlert"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/RouteAlert.html"
fetched_at: "2026-11-04T00:01:11.818Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class RouteAlert

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class RouteAlert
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
        | `public final [RouteAlertType](./RouteAlertType.md)` | `[type](./RouteAlert.md#type)` |  |
        | `public final double` | `[distance](./RouteAlert.md#distance)` |  |
        | `public final [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[length](./RouteAlert.md#length)` |  |
        | `public final Point` | `[beginCoordinate](./RouteAlert.md#beginCoordinate)` |  |
        | `public final int` | `[beginGeometryIndex](./RouteAlert.md#beginGeometryIndex)` |  |
        | `public final Point` | `[endCoordinate](./RouteAlert.md#endCoordinate)` |  |
        | `public final int` | `[endGeometryIndex](./RouteAlert.md#endGeometryIndex)` |  |
        | `public final [RouteAlertIncidentInfo](./RouteAlertIncidentInfo.md)` | `[incidentInfo](./RouteAlert.md#incidentInfo)` |  |
        | `public final [RouteAlertTunnelInfo](./RouteAlertTunnelInfo.md)` | `[tunnelInfo](./RouteAlert.md#tunnelInfo)` |  |
        | `public final [RouteAlertBorderCrossingInfo](./RouteAlertBorderCrossingInfo.md)` | `[borderCrossingInfo](./RouteAlert.md#borderCrossingInfo)` |  |
        | `public final [RouteAlertTollCollectionInfo](./RouteAlertTollCollectionInfo.md)` | `[tollCollectionInfo](./RouteAlert.md#tollCollectionInfo)` |  |
        | `public final [RouteAlertServiceAreaInfo](./RouteAlertServiceAreaInfo.md)` | `[serviceAreaInfo](./RouteAlert.md#serviceAreaInfo)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[RouteAlert](#RouteAlert\(com.trimblemaps.navigator.RouteAlertType,double,java.lang.Double,com.trimblemaps.geojson.Point,int,com.trimblemaps.geojson.Point,int,com.trimblemaps.navigator.RouteAlertIncidentInfo,com.trimblemaps.navigator.RouteAlertTunnelInfo,com.trimblemaps.navigator.RouteAlertBorderCrossingInfo,com.trimblemaps.navigator.RouteAlertTollCollectionInfo,com.trimblemaps.navigator.RouteAlertServiceAreaInfo\))([RouteAlertType](./RouteAlertType.md) type, double distance, [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) length, Point beginCoordinate, int beginGeometryIndex, Point endCoordinate, int endGeometryIndex, [RouteAlertIncidentInfo](./RouteAlertIncidentInfo.md) incidentInfo, [RouteAlertTunnelInfo](./RouteAlertTunnelInfo.md) tunnelInfo, [RouteAlertBorderCrossingInfo](./RouteAlertBorderCrossingInfo.md) borderCrossingInfo, [RouteAlertTollCollectionInfo](./RouteAlertTollCollectionInfo.md) tollCollectionInfo, [RouteAlertServiceAreaInfo](./RouteAlertServiceAreaInfo.md) serviceAreaInfo)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[RouteAlertType](./RouteAlertType.md)` | `[getType](./RouteAlert.md#getType\(\))()` |  |
        | `double` | `[getDistance](./RouteAlert.md#getDistance\(\))()` |  |
        | `[Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[getLength](./RouteAlert.md#getLength\(\))()` |  |
        | `Point` | `[getBeginCoordinate](./RouteAlert.md#getBeginCoordinate\(\))()` |  |
        | `int` | `[getBeginGeometryIndex](./RouteAlert.md#getBeginGeometryIndex\(\))()` |  |
        | `Point` | `[getEndCoordinate](./RouteAlert.md#getEndCoordinate\(\))()` |  |
        | `int` | `[getEndGeometryIndex](./RouteAlert.md#getEndGeometryIndex\(\))()` |  |
        | `[RouteAlertIncidentInfo](./RouteAlertIncidentInfo.md)` | `[getIncidentInfo](./RouteAlert.md#getIncidentInfo\(\))()` |  |
        | `[RouteAlertTunnelInfo](./RouteAlertTunnelInfo.md)` | `[getTunnelInfo](./RouteAlert.md#getTunnelInfo\(\))()` |  |
        | `[RouteAlertBorderCrossingInfo](./RouteAlertBorderCrossingInfo.md)` | `[getBorderCrossingInfo](./RouteAlert.md#getBorderCrossingInfo\(\))()` |  |
        | `[RouteAlertTollCollectionInfo](./RouteAlertTollCollectionInfo.md)` | `[getTollCollectionInfo](./RouteAlert.md#getTollCollectionInfo\(\))()` |  |
        | `[RouteAlertServiceAreaInfo](./RouteAlertServiceAreaInfo.md)` | `[getServiceAreaInfo](./RouteAlert.md#getServiceAreaInfo\(\))()` |  |
        | `boolean` | `[equals](./RouteAlert.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./RouteAlert.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./RouteAlert.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### RouteAlert

            ```
            RouteAlert(RouteAlertType type, double distance, Double length, Point beginCoordinate, int beginGeometryIndex, Point endCoordinate, int endGeometryIndex, RouteAlertIncidentInfo incidentInfo, RouteAlertTunnelInfo tunnelInfo, RouteAlertBorderCrossingInfo borderCrossingInfo, RouteAlertTollCollectionInfo tollCollectionInfo, RouteAlertServiceAreaInfo serviceAreaInfo)
            ```

    -   ### Method Detail

        -   #### getType

            ```
            @NonNull() RouteAlertType getType()
            ```

        -   #### getDistance

            ```
             double getDistance()
            ```

        -   #### getLength

            ```
            @Nullable() Double getLength()
            ```

        -   #### getBeginCoordinate

            ```
            @NonNull() Point getBeginCoordinate()
            ```

        -   #### getBeginGeometryIndex

            ```
             int getBeginGeometryIndex()
            ```

        -   #### getEndCoordinate

            ```
            @NonNull() Point getEndCoordinate()
            ```

        -   #### getEndGeometryIndex

            ```
             int getEndGeometryIndex()
            ```

        -   #### getIncidentInfo

            ```
            @Nullable() RouteAlertIncidentInfo getIncidentInfo()
            ```

        -   #### getTunnelInfo

            ```
            @Nullable() RouteAlertTunnelInfo getTunnelInfo()
            ```

        -   #### getBorderCrossingInfo

            ```
            @Nullable() RouteAlertBorderCrossingInfo getBorderCrossingInfo()
            ```

        -   #### getTollCollectionInfo

            ```
            @Nullable() RouteAlertTollCollectionInfo getTollCollectionInfo()
            ```

        -   #### getServiceAreaInfo

            ```
            @Nullable() RouteAlertServiceAreaInfo getServiceAreaInfo()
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

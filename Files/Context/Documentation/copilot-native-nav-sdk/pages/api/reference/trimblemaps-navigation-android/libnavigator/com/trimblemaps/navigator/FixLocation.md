---
title: "FixLocation"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/FixLocation.html"
fetched_at: "2026-11-04T00:01:02.438Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class FixLocation

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class FixLocation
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
        | `public final Point` | `[coordinate](./FixLocation.md#coordinate)` |  |
        | `public final long` | `[monotonicTimestampNanoseconds](./FixLocation.md#monotonicTimestampNanoseconds)` |  |
        | `public final [Date](https://developer.android.com/reference/kotlin/java/util/Date.html)` | `[time](./FixLocation.md#time)` |  |
        | `public final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[speed](./FixLocation.md#speed)` |  |
        | `public final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[bearing](./FixLocation.md#bearing)` |  |
        | `public final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[altitude](./FixLocation.md#altitude)` |  |
        | `public final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[accuracyHorizontal](./FixLocation.md#accuracyHorizontal)` |  |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[provider](./FixLocation.md#provider)` |  |
        | `public final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[bearingAccuracy](./FixLocation.md#bearingAccuracy)` |  |
        | `public final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[speedAccuracy](./FixLocation.md#speedAccuracy)` |  |
        | `public final [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[verticalAccuracy](./FixLocation.md#verticalAccuracy)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[FixLocation](#FixLocation\(com.trimblemaps.geojson.Point,long,java.util.Date,java.lang.Float,java.lang.Float,java.lang.Float,java.lang.Float,java.lang.String,java.lang.Float,java.lang.Float,java.lang.Float\))(Point coordinate, long monotonicTimestampNanoseconds, [Date](https://developer.android.com/reference/kotlin/java/util/Date.html) time, [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html) speed, [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html) bearing, [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html) altitude, [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html) accuracyHorizontal, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) provider, [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html) bearingAccuracy, [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html) speedAccuracy, [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html) verticalAccuracy)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `Point` | `[getCoordinate](./FixLocation.md#getCoordinate\(\))()` |  |
        | `long` | `[getMonotonicTimestampNanoseconds](./FixLocation.md#getMonotonicTimestampNanoseconds\(\))()` |  |
        | `[Date](https://developer.android.com/reference/kotlin/java/util/Date.html)` | `[getTime](./FixLocation.md#getTime\(\))()` |  |
        | `[Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[getSpeed](./FixLocation.md#getSpeed\(\))()` |  |
        | `[Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[getBearing](./FixLocation.md#getBearing\(\))()` |  |
        | `[Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[getAltitude](./FixLocation.md#getAltitude\(\))()` |  |
        | `[Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[getAccuracyHorizontal](./FixLocation.md#getAccuracyHorizontal\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getProvider](./FixLocation.md#getProvider\(\))()` |  |
        | `[Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[getBearingAccuracy](./FixLocation.md#getBearingAccuracy\(\))()` |  |
        | `[Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[getSpeedAccuracy](./FixLocation.md#getSpeedAccuracy\(\))()` |  |
        | `[Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[getVerticalAccuracy](./FixLocation.md#getVerticalAccuracy\(\))()` |  |
        | `boolean` | `[equals](./FixLocation.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./FixLocation.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./FixLocation.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### FixLocation

            ```
            FixLocation(Point coordinate, long monotonicTimestampNanoseconds, Date time, Float speed, Float bearing, Float altitude, Float accuracyHorizontal, String provider, Float bearingAccuracy, Float speedAccuracy, Float verticalAccuracy)
            ```

    -   ### Method Detail

        -   #### getCoordinate

            ```
            @NonNull() Point getCoordinate()
            ```

        -   #### getMonotonicTimestampNanoseconds

            ```
             long getMonotonicTimestampNanoseconds()
            ```

        -   #### getTime

            ```
            @NonNull() Date getTime()
            ```

        -   #### getSpeed

            ```
            @Nullable() Float getSpeed()
            ```

        -   #### getBearing

            ```
            @Nullable() Float getBearing()
            ```

        -   #### getAltitude

            ```
            @Nullable() Float getAltitude()
            ```

        -   #### getAccuracyHorizontal

            ```
            @Nullable() Float getAccuracyHorizontal()
            ```

        -   #### getProvider

            ```
            @Nullable() String getProvider()
            ```

        -   #### getBearingAccuracy

            ```
            @Nullable() Float getBearingAccuracy()
            ```

        -   #### getSpeedAccuracy

            ```
            @Nullable() Float getSpeedAccuracy()
            ```

        -   #### getVerticalAccuracy

            ```
            @Nullable() Float getVerticalAccuracy()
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

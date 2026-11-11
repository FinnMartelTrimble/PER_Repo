---
title: "Class TruckRestrictionsFilter"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/TruckRestrictionsFilter.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:26.461Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Class TruckRestrictionsFilter

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.maps.TruckRestrictionsFilter

* * *

public class TruckRestrictionsFilter extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

-   ## Nested Class Summary

    Nested Classes

    | Modifier and Type | Class | Description |
    | --- | --- | --- |
    | `static class`  | `[TruckRestrictionsFilter.Builder](../TruckRestrictionsFilter.Builder/index.md)` |   |
    | `static enum`  | `[TruckRestrictionsFilter.CATEGORY](../TruckRestrictionsFilter.CATEGORY/index.md)` |
    These values MUST match the strings that appear in the "category" property in the map

     |
    | `static enum`  | `[TruckRestrictionsFilter.HAZMAT_TYPE](../TruckRestrictionsFilter.HAZMAT_TYPE/index.md)` |

    These values MUST match the strings that appear in the "hazmatType" property in the map

     |
    | `static enum`  | `[TruckRestrictionsFilter.UNITS](../TruckRestrictionsFilter.UNITS/index.md)` |   |
    | `static enum`  | `[TruckRestrictionsFilter.VEHICLE_TYPE](../TruckRestrictionsFilter.VEHICLE_TYPE/index.md)` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `int` | `[axleLoad](./index.md#axleLoad\(\))()` |   |
    | `[TruckRestrictionsFilter.CATEGORY](../TruckRestrictionsFilter.CATEGORY/index.md)[]` | `[categories](./index.md#categories\(\))()` |   |
    | `[TruckRestrictionsFilter.HAZMAT_TYPE](../TruckRestrictionsFilter.HAZMAT_TYPE/index.md)` | `[hazmatType](./index.md#hazmatType\(\))()` |   |
    | `float` | `[height](./index.md#height\(\))()` |   |
    | `[Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")` | `[lcv](./index.md#lcv\(\))()` |   |
    | `float` | `[length](./index.md#length\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[tunnelCategory](./index.md#tunnelCategory\(\))()` |   |
    | `[TruckRestrictionsFilter.VEHICLE_TYPE](../TruckRestrictionsFilter.VEHICLE_TYPE/index.md)` | `[vehicleType](./index.md#vehicleType\(\))()` |   |
    | `float` | `[weight](./index.md#weight\(\))()` |   |
    | `float` | `[width](./index.md#width\(\))()` |   |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details

    -   ### categories

        ```
        public TruckRestrictionsFilter.CATEGORY[] categories()
        ```

    -   ### vehicleType

        ```
        public TruckRestrictionsFilter.VEHICLE_TYPE vehicleType()
        ```

    -   ### height

        ```
        public float height()
        ```

    -   ### width

        ```
        public float width()
        ```

    -   ### length

        ```
        public float length()
        ```

    -   ### weight

        ```
        public float weight()
        ```

    -   ### axleLoad

        ```
        public int axleLoad()
        ```

    -   ### lcv

        ```
        public Boolean lcv()
        ```

    -   ### hazmatType

        ```
        public TruckRestrictionsFilter.HAZMAT_TYPE hazmatType()
        ```

    -   ### tunnelCategory

        ```
        public String tunnelCategory()
        ```

---
title: "Class TruckRestrictionsFilter.Builder"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/TruckRestrictionsFilter.Builder.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:26.798Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Class TruckRestrictionsFilter.Builder

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.maps.TruckRestrictionsFilter.Builder

-   **Enclosing class:** [TruckRestrictionsFilter](../TruckRestrictionsFilter/index.md)

* * *

public static class TruckRestrictionsFilter.Builder extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[Builder](./index.md#%3Cinit%3E\(\))()` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `[TruckRestrictionsFilter.Builder](./index.md)` | `[axleLoad](./index.md#axleLoad\(int\))(int value)` |
    Set vehicle axle load filter.

     |
    | `[TruckRestrictionsFilter](../TruckRestrictionsFilter/index.md)` | `[build](./index.md#build\(\))()` |

    Build a TruckRestrictionsFilter

     |
    | `[TruckRestrictionsFilter.Builder](./index.md)` | `[categories](./index.md#categories\(com.trimblemaps.mapsdk.maps.TruckRestrictionsFilter.CATEGORY%5B%5D\))([TruckRestrictionsFilter.CATEGORY](../TruckRestrictionsFilter.CATEGORY/index.md)[] value)` |

    Set the array of categories to show

     |
    | `[TruckRestrictionsFilter.Builder](./index.md)` | `[hazmatType](./index.md#hazmatType\(com.trimblemaps.mapsdk.maps.TruckRestrictionsFilter.HAZMAT_TYPE\))([TruckRestrictionsFilter.HAZMAT_TYPE](../TruckRestrictionsFilter.HAZMAT_TYPE/index.md) value)` |

    Set hazmat type filter.

     |
    | `[TruckRestrictionsFilter.Builder](./index.md)` | `[height](./index.md#height\(float\))(float value)` |

    Set vehicle height (in inches) filter.

     |
    | `[TruckRestrictionsFilter.Builder](./index.md)` | `[height](./index.md#height\(float,com.trimblemaps.mapsdk.maps.TruckRestrictionsFilter.UNITS\))(float value, [TruckRestrictionsFilter.UNITS](../TruckRestrictionsFilter.UNITS/index.md) units)` |

    Set vehicle height filter.

     |
    | `[TruckRestrictionsFilter.Builder](./index.md)` | `[lcv](./index.md#lcv\(java.lang.Boolean\))([Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") value)` |

    Set vehicle LCV filter.

     |
    | `[TruckRestrictionsFilter.Builder](./index.md)` | `[length](./index.md#length\(float\))(float value)` |

    Set vehicle length (in inches) filter.

     |
    | `[TruckRestrictionsFilter.Builder](./index.md)` | `[length](./index.md#length\(float,com.trimblemaps.mapsdk.maps.TruckRestrictionsFilter.UNITS\))(float value, [TruckRestrictionsFilter.UNITS](../TruckRestrictionsFilter.UNITS/index.md) units)` |

    Set vehicle length filter.

     |
    | `float` | `[toInches](./index.md#toInches\(float,com.trimblemaps.mapsdk.maps.TruckRestrictionsFilter.UNITS\))(float value, [TruckRestrictionsFilter.UNITS](../TruckRestrictionsFilter.UNITS/index.md) units)` |

    Convert a value, units pair to inches

     |
    | `float` | `[toPounds](./index.md#toPounds\(float,com.trimblemaps.mapsdk.maps.TruckRestrictionsFilter.UNITS\))(float value, [TruckRestrictionsFilter.UNITS](../TruckRestrictionsFilter.UNITS/index.md) units)` |

    Convert a value, units pair to pounds

     |
    | `[TruckRestrictionsFilter.Builder](./index.md)` | `[tunnelCategory](./index.md#tunnelCategory\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)` |

    Set tunnel category filter.

     |
    | `[TruckRestrictionsFilter.Builder](./index.md)` | `[vehicleType](./index.md#vehicleType\(com.trimblemaps.mapsdk.maps.TruckRestrictionsFilter.VEHICLE_TYPE\))([TruckRestrictionsFilter.VEHICLE_TYPE](../TruckRestrictionsFilter.VEHICLE_TYPE/index.md) value)` |

    Set vehicle type filter.

     |
    | `[TruckRestrictionsFilter.Builder](./index.md)` | `[weight](./index.md#weight\(float\))(float value)` |

    Set vehicle weight (in pounds) filter.

     |
    | `[TruckRestrictionsFilter.Builder](./index.md)` | `[weight](./index.md#weight\(float,com.trimblemaps.mapsdk.maps.TruckRestrictionsFilter.UNITS\))(float value, [TruckRestrictionsFilter.UNITS](../TruckRestrictionsFilter.UNITS/index.md) units)` |

    Set vehicle weight filter.

     |
    | `[TruckRestrictionsFilter.Builder](./index.md)` | `[width](./index.md#width\(float\))(float value)` |

    Set vehicle width (in inches) filter.

     |
    | `[TruckRestrictionsFilter.Builder](./index.md)` | `[width](./index.md#width\(float,com.trimblemaps.mapsdk.maps.TruckRestrictionsFilter.UNITS\))(float value, [TruckRestrictionsFilter.UNITS](../TruckRestrictionsFilter.UNITS/index.md) units)` |

    Set vehicle width filter.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### Builder

        ```
        public Builder()
        ```

-   ## Method Details

    -   ### categories

        ```
        public TruckRestrictionsFilter.Builder categories(@Nullable TruckRestrictionsFilter.CATEGORY[] value)
        ```

        Set the array of categories to show

        -   **Parameters:** `value` - array of categories or null to show all categories
        -   **Returns:** builder for chaining

    -   ### vehicleType

        ```
        public TruckRestrictionsFilter.Builder vehicleType(TruckRestrictionsFilter.VEHICLE_TYPE value)
        ```

        Set vehicle type filter. Will show only restrictions that match this vehicle type

        -   **Parameters:** `value` - vehicle type filter
        -   **Returns:** builder for chaining

    -   ### height

        ```
        public TruckRestrictionsFilter.Builder height(float value)
        ```

        Set vehicle height (in inches) filter. Will show only restrictions that are smaller than this value

        -   **Parameters:** `value` - vehicle height in inches
        -   **Returns:** builder for chaining

    -   ### height

        ```
        public TruckRestrictionsFilter.Builder height(float value, TruckRestrictionsFilter.UNITS units)
        ```

        Set vehicle height filter. Will show only restrictions that are smaller than this value

        -   **Parameters:** `value` - vehicle height in units
        -   **Returns:** builder for chaining

    -   ### width

        ```
        public TruckRestrictionsFilter.Builder width(float value)
        ```

        Set vehicle width (in inches) filter. Will show only restrictions that are smaller than this value

        -   **Parameters:** `value` - vehicle width in inches
        -   **Returns:** builder for chaining

    -   ### width

        ```
        public TruckRestrictionsFilter.Builder width(float value, TruckRestrictionsFilter.UNITS units)
        ```

        Set vehicle width filter. Will show only restrictions that are smaller than this value

        -   **Parameters:** `value` - vehicle width in units
        -   **Returns:** builder for chaining

    -   ### length

        ```
        public TruckRestrictionsFilter.Builder length(float value)
        ```

        Set vehicle length (in inches) filter. Will show only restrictions that are smaller than this value

        -   **Parameters:** `value` - vehicle length in inches
        -   **Returns:** builder for chaining

    -   ### length

        ```
        public TruckRestrictionsFilter.Builder length(float value, TruckRestrictionsFilter.UNITS units)
        ```

        Set vehicle length filter. Will show only restrictions that are smaller than this value

        -   **Parameters:** `value` - vehicle length in units
        -   **Returns:** builder for chaining

    -   ### weight

        ```
        public TruckRestrictionsFilter.Builder weight(float value)
        ```

        Set vehicle weight (in pounds) filter. Will show only restrictions that are smaller than this value

        -   **Parameters:** `value` - vehicle weight in pounds
        -   **Returns:** builder for chaining

    -   ### weight

        ```
        public TruckRestrictionsFilter.Builder weight(float value, TruckRestrictionsFilter.UNITS units)
        ```

        Set vehicle weight filter. Will show only restrictions that are smaller than this value

        -   **Parameters:** `value` - vehicle weight in units
        -   **Returns:** builder for chaining

    -   ### axleLoad

        ```
        public TruckRestrictionsFilter.Builder axleLoad(int value)
        ```

        Set vehicle axle load filter. Will show only restrictions that are smaller than this value

        -   **Parameters:** `value` - vehicle axle load
        -   **Returns:** builder for chaining

    -   ### lcv

        ```
        public TruckRestrictionsFilter.Builder lcv(@Nullable Boolean value)
        ```

        Set vehicle LCV filter. Will show only restrictions that are match this value

        -   **Parameters:** `value` - LCV true or false
        -   **Returns:** builder for chaining

    -   ### hazmatType

        ```
        public TruckRestrictionsFilter.Builder hazmatType(@Nullable TruckRestrictionsFilter.HAZMAT_TYPE value)
        ```

        Set hazmat type filter. Will show only restrictions that match this value

        -   **Parameters:** `value` - hazmat type
        -   **Returns:** builder for chaining

    -   ### tunnelCategory

        ```
        public TruckRestrictionsFilter.Builder tunnelCategory(@Nullable String value)
        ```

        Set tunnel category filter. Will show only restrictions that match this value

        -   **Parameters:** `value` - tunnel category
        -   **Returns:** builder for chaining

    -   ### build

        ```
        public TruckRestrictionsFilter build()
        ```

        Build a TruckRestrictionsFilter

        -   **Returns:** newly constructed TruckRestrictionsFilter

    -   ### toInches

        ```
        public float toInches(float value, TruckRestrictionsFilter.UNITS units)
        ```

        Convert a value, units pair to inches

        -   **Parameters:** `value` - value
        -   **Returns:** value converted to inches

    -   ### toPounds

        ```
        public float toPounds(float value, TruckRestrictionsFilter.UNITS units)
        ```

        Convert a value, units pair to pounds

        -   **Parameters:** `value` - value
        -   **Returns:** value converted to pounds

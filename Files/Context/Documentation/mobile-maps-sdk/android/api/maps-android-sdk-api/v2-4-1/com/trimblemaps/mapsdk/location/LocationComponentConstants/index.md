---
title: "Class LocationComponentConstants"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/location/LocationComponentConstants.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:27.662Z"
---
Package [com.trimblemaps.mapsdk.location](../package-summary/index.md)

# Class LocationComponentConstants

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.location.LocationComponentConstants

* * *

public final class LocationComponentConstants extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Contains all the constants being used for the [`LocationComponent`](../LocationComponent/index.md).

-   ## Field Summary

    Fields

    | Modifier and Type | Field | Description |
    | --- | --- | --- |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[ACCURACY_LAYER](./index.md#ACCURACY_LAYER)` |
    Layer ID of the location accuracy.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[BACKGROUND_LAYER](./index.md#BACKGROUND_LAYER)` |

    Layer ID of the location background icon.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[BEARING_LAYER](./index.md#BEARING_LAYER)` |

    Layer ID of the location bearing icon.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[FOREGROUND_LAYER](./index.md#FOREGROUND_LAYER)` |

    Layer ID of the location foreground icon or the only runtime layer added if [`LocationComponentActivationOptions.useSpecializedLocationLayer()`](../LocationComponentActivationOptions/index.md#useSpecializedLocationLayer\(\)) is used.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[LOCATION_SOURCE](./index.md#LOCATION_SOURCE)` |

    Source ID of the location's GeoJsonSource.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[PULSING_CIRCLE_LAYER](./index.md#PULSING_CIRCLE_LAYER)` |

    Layer ID of the location pulsing circle.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[SHADOW_LAYER](./index.md#SHADOW_LAYER)` |

    Layer ID of the location shadow.

     |

-   ## Method Summary

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details

    -   ### LOCATION\_SOURCE

        ```
        public static final String LOCATION_SOURCE
        ```

        Source ID of the location's GeoJsonSource.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.location.LocationComponentConstants.LOCATION_SOURCE)

    -   ### SHADOW\_LAYER

        ```
        public static final String SHADOW_LAYER
        ```

        Layer ID of the location shadow.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.location.LocationComponentConstants.SHADOW_LAYER)

    -   ### FOREGROUND\_LAYER

        ```
        public static final String FOREGROUND_LAYER
        ```

        Layer ID of the location foreground icon or the only runtime layer added if [`LocationComponentActivationOptions.useSpecializedLocationLayer()`](../LocationComponentActivationOptions/index.md#useSpecializedLocationLayer\(\)) is used.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.location.LocationComponentConstants.FOREGROUND_LAYER)

    -   ### BACKGROUND\_LAYER

        ```
        public static final String BACKGROUND_LAYER
        ```

        Layer ID of the location background icon.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.location.LocationComponentConstants.BACKGROUND_LAYER)

    -   ### ACCURACY\_LAYER

        ```
        public static final String ACCURACY_LAYER
        ```

        Layer ID of the location accuracy.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.location.LocationComponentConstants.ACCURACY_LAYER)

    -   ### BEARING\_LAYER

        ```
        public static final String BEARING_LAYER
        ```

        Layer ID of the location bearing icon.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.location.LocationComponentConstants.BEARING_LAYER)

    -   ### PULSING\_CIRCLE\_LAYER

        ```
        public static final String PULSING_CIRCLE_LAYER
        ```

        Layer ID of the location pulsing circle.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.location.LocationComponentConstants.PULSING_CIRCLE_LAYER)

---
title: "Class LocationComponentActivationOptions"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/location/LocationComponentActivationOptions.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:26.531Z"
---
Package [com.trimblemaps.mapsdk.location](../package-summary/index.md)

# Class LocationComponentActivationOptions

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.location.LocationComponentActivationOptions

* * *

public class LocationComponentActivationOptions extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

A class which holds the various options for activating the Maps SDK's [`LocationComponent`](../LocationComponent/index.md) to eventually show the device location on the map.

-   ## Nested Class Summary

    Nested Classes

    | Modifier and Type | Class | Description |
    | --- | --- | --- |
    | `static class`  | `[LocationComponentActivationOptions.Builder](../LocationComponentActivationOptions.Builder/index.md)` |
    Builder class for constructing a new instance of [`LocationComponentActivationOptions`](./index.md).

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `static [LocationComponentActivationOptions.Builder](../LocationComponentActivationOptions.Builder/index.md)` | `[builder](./index.md#builder\(android.content.Context,com.trimblemaps.mapsdk.maps.Style\))(android.content.Context context, [Style](../../maps/Style/index.md) fullyLoadedMapStyle)` |
    Convenience method to retrieve a [`LocationComponentActivationOptions`](./index.md) object which is ready to build with

     |
    | `android.content.Context` | `[context](./index.md#context\(\))()` |

    The application's current context

     |
    | `[LocationComponentOptions](../LocationComponentOptions/index.md)` | `[locationComponentOptions](./index.md#locationComponentOptions\(\))()` |

    A built [`LocationComponentOptions`](../LocationComponentOptions/index.md) object, which holds the various [`LocationComponent`](../LocationComponent/index.md) styling options

     |
    | `com.trimblemaps.android.core.location.LocationEngine` | `[locationEngine](./index.md#locationEngine\(\))()` |

    The `LocationEngine` which the [`LocationComponent`](../LocationComponent/index.md) should use

     |
    | `com.trimblemaps.android.core.location.LocationEngineRequest` | `[locationEngineRequest](./index.md#locationEngineRequest\(\))()` |

    The location request which the [`LocationComponent`](../LocationComponent/index.md) should use

     |
    | `[Style](../../maps/Style/index.md)` | `[style](./index.md#style\(\))()` |

    The proxy object for current map style.

     |
    | `int` | `[styleRes](./index.md#styleRes\(\))()` |

    The LocationComponent style resource (e.g.

     |
    | `boolean` | `[useDefaultLocationEngine](./index.md#useDefaultLocationEngine\(\))()` |

    True if you want to initialize and use the built-in location engine or false if there should be no location engine initialized

     |
    | `boolean` | `[useSpecializedLocationLayer](./index.md#useSpecializedLocationLayer\(\))()` |

    True if you want to initialize and use the specialized location layer to render the location puck.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details

    -   ### builder

        ```
        @NonNull public static LocationComponentActivationOptions.Builder builder(@NonNull android.content.Context context, @NonNull Style fullyLoadedMapStyle)
        ```

        Convenience method to retrieve a [`LocationComponentActivationOptions`](./index.md) object which is ready to build with

        -   **Returns:** a builder object

    -   ### context

        ```
        @NonNull public android.content.Context context()
        ```

        The application's current context

        -   **Returns:** the application's current context

    -   ### style

        ```
        @NonNull public Style style()
        ```

        The proxy object for current map style. More info at [`Style`](../../maps/Style/index.md)

        -   **Returns:** the map's fully loaded Style object

    -   ### locationEngine

        ```
        @Nullable public com.trimblemaps.android.core.location.LocationEngine locationEngine()
        ```

        The `LocationEngine` which the [`LocationComponent`](../LocationComponent/index.md) should use

        -   **Returns:** the engine

    -   ### locationEngineRequest

        ```
        @Nullable public com.trimblemaps.android.core.location.LocationEngineRequest locationEngineRequest()
        ```

        The location request which the [`LocationComponent`](../LocationComponent/index.md) should use

        -   **Returns:** the LocationEngineRequest object

    -   ### locationComponentOptions

        ```
        @Nullable public LocationComponentOptions locationComponentOptions()
        ```

        A built [`LocationComponentOptions`](../LocationComponentOptions/index.md) object, which holds the various [`LocationComponent`](../LocationComponent/index.md) styling options

        -   **Returns:** the options for styling the actual LocationComponent

    -   ### styleRes

        ```
        public int styleRes()
        ```

        The LocationComponent style resource (e.g. R.style.style\_name)

        -   **Returns:** the style resource.

    -   ### useDefaultLocationEngine

        ```
        public boolean useDefaultLocationEngine()
        ```

        True if you want to initialize and use the built-in location engine or false if there should be no location engine initialized

        -   **Returns:** whether the default LocationEngine is used

    -   ### useSpecializedLocationLayer

        ```
        public boolean useSpecializedLocationLayer()
        ```

        True if you want to initialize and use the specialized location layer to render the location puck.

        The specialized layer is not based on runtime styling. This brings significant performance improvements, but since it's not based on the runtime styling, it's not fully compatible with the traditional implementation. The incompatibilities are:

        -   Constants like [`LocationComponentConstants.BACKGROUND_LAYER`](../LocationComponentConstants/index.md#BACKGROUND_LAYER), [`LocationComponentConstants.ACCURACY_LAYER`](../LocationComponentConstants/index.md#ACCURACY_LAYER) or [`LocationComponentConstants.LOCATION_SOURCE`](../LocationComponentConstants/index.md#LOCATION_SOURCE) are ignored. The only usable and valid for relative positioning layer ID is [`LocationComponentConstants.FOREGROUND_LAYER`](../LocationComponentConstants/index.md#FOREGROUND_LAYER).
        -   All options that alter the image ID, like [`LocationComponentOptions.foregroundName()`](../LocationComponentOptions/index.md#foregroundName\(\)), are ignored. Use [`LocationComponentOptions.foregroundDrawable()`](../LocationComponentOptions/index.md#foregroundDrawable\(\)) to alter the image rendered as the puck.
        -   The LocationComponent's pulsing effect. Any of the [`LocationComponentOptions`](../LocationComponentOptions/index.md)' pulsing methods such as [`LocationComponentOptions.pulseEnabled()`](../LocationComponentOptions/index.md#pulseEnabled\(\)) or [`LocationComponentOptions.pulseColor()`](../LocationComponentOptions/index.md#pulseColor\(\)), are useless when using the the specialized location layer.

        -   **Returns:** whether the default specialized location layer is used

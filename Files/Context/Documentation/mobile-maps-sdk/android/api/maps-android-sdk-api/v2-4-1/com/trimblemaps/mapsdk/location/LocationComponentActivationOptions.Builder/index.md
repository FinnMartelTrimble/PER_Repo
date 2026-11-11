---
title: "Class LocationComponentActivationOptions.Builder"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/location/LocationComponentActivationOptions.Builder.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:26.789Z"
---
Package [com.trimblemaps.mapsdk.location](../package-summary/index.md)

# Class LocationComponentActivationOptions.Builder

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.location.LocationComponentActivationOptions.Builder

-   **Enclosing class:** [LocationComponentActivationOptions](../LocationComponentActivationOptions/index.md)

* * *

public static class LocationComponentActivationOptions.Builder extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Builder class for constructing a new instance of [`LocationComponentActivationOptions`](../LocationComponentActivationOptions/index.md).

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[Builder](./index.md#%3Cinit%3E\(android.content.Context,com.trimblemaps.mapsdk.maps.Style\))(android.content.Context context, [Style](../../maps/Style/index.md) style)` |
    Constructor for the [`LocationComponentActivationOptions`](../LocationComponentActivationOptions/index.md) builder class.

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `[LocationComponentActivationOptions](../LocationComponentActivationOptions/index.md)` | `[build](./index.md#build\(\))()` |
    Method which actually builds the [`LocationComponentActivationOptions`](../LocationComponentActivationOptions/index.md) object while taking the various options into account.

     |
    | `[LocationComponentActivationOptions.Builder](./index.md)` | `[locationComponentOptions](./index.md#locationComponentOptions\(com.trimblemaps.mapsdk.location.LocationComponentOptions\))([LocationComponentOptions](../LocationComponentOptions/index.md) locationComponentOptions)` |   |
    | `[LocationComponentActivationOptions.Builder](./index.md)` | `[locationEngine](./index.md#locationEngine\(com.trimblemaps.android.core.location.LocationEngine\))(com.trimblemaps.android.core.location.LocationEngine locationEngine)` |

    Deliver your own `LocationEngine` to the LocationComponent.

     |
    | `[LocationComponentActivationOptions.Builder](./index.md)` | `[locationEngineRequest](./index.md#locationEngineRequest\(com.trimblemaps.android.core.location.LocationEngineRequest\))(com.trimblemaps.android.core.location.LocationEngineRequest locationEngineRequest)` |   |
    | `[LocationComponentActivationOptions.Builder](./index.md)` | `[styleRes](./index.md#styleRes\(int\))(int styleRes)` |   |
    | `[LocationComponentActivationOptions.Builder](./index.md)` | `[useDefaultLocationEngine](./index.md#useDefaultLocationEngine\(boolean\))(boolean useDefaultLocationEngine)` |   |
    | `[LocationComponentActivationOptions.Builder](./index.md)` | `[useSpecializedLocationLayer](./index.md#useSpecializedLocationLayer\(boolean\))(boolean useSpecializedLocationLayer)` |

    True if you want to initialize and use the specialized location layer to render the location puck.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### Builder

        ```
        public Builder(@NonNull android.content.Context context, @NonNull Style style)
        ```

        Constructor for the [`LocationComponentActivationOptions`](../LocationComponentActivationOptions/index.md) builder class. While other activation options are optional, the activation process always requires context and a fully-loaded map [`Style`](../../maps/Style/index.md) object, which is why the two are in this constructor.

-   ## Method Details

    -   ### locationEngine

        ```
        @NonNull public LocationComponentActivationOptions.Builder locationEngine(@Nullable com.trimblemaps.android.core.location.LocationEngine locationEngine)
        ```

        Deliver your own `LocationEngine` to the LocationComponent.

        The true/false [`LocationComponentActivationOptions.useDefaultLocationEngine()`](../LocationComponentActivationOptions/index.md#useDefaultLocationEngine\(\)) activation option is ignored when a non-null `LocationEngine` is set via this \`locationEngine()\` method.

        -   **Parameters:** `locationEngine` - a `LocationEngine` object
        -   **Returns:** the [`LocationComponentActivationOptions.Builder`](./index.md) object being constructed

    -   ### locationEngineRequest

        ```
        public LocationComponentActivationOptions.Builder locationEngineRequest(com.trimblemaps.android.core.location.LocationEngineRequest locationEngineRequest)
        ```

        -   **Parameters:** `locationEngineRequest` - the location request which the [`LocationComponent`](../LocationComponent/index.md) should use
        -   **Returns:** the [`LocationComponentActivationOptions.Builder`](./index.md) object being constructed

    -   ### locationComponentOptions

        ```
        public LocationComponentActivationOptions.Builder locationComponentOptions(LocationComponentOptions locationComponentOptions)
        ```

        -   **Parameters:** `locationComponentOptions` - a built [`LocationComponentOptions`](../LocationComponentOptions/index.md) object, which holds the various [`LocationComponent`](../LocationComponent/index.md) styling options
        -   **Returns:** the [`LocationComponentActivationOptions.Builder`](./index.md) object being constructed

    -   ### styleRes

        ```
        public LocationComponentActivationOptions.Builder styleRes(int styleRes)
        ```

        -   **Parameters:** `styleRes` - the LocationComponent style resource (e.g. R.style.style\_name)
        -   **Returns:** the [`LocationComponentActivationOptions.Builder`](./index.md) object being constructed

    -   ### useDefaultLocationEngine

        ```
        public LocationComponentActivationOptions.Builder useDefaultLocationEngine(boolean useDefaultLocationEngine)
        ```

        -   **Parameters:** `useDefaultLocationEngine` - true if you want to initialize and use the built-in location engine or false if there should be no location engine initialized This is ignored when null is set as the parameter for [`(Context, Style)#locationEngine()`](../LocationComponentActivationOptions/index.md#builder\(android.content.Context,com.trimblemaps.mapsdk.maps.Style\)).
        -   **Returns:** the [`LocationComponentActivationOptions.Builder`](./index.md) object being constructed

    -   ### useSpecializedLocationLayer

        ```
        public LocationComponentActivationOptions.Builder useSpecializedLocationLayer(boolean useSpecializedLocationLayer)
        ```

        True if you want to initialize and use the specialized location layer to render the location puck.

        The specialized layer is not based on runtime styling. This brings significant performance improvements, but since it's not based on the runtime styling, it's not fully compatible with the traditional implementation. The incompatibilities are:

        -   Constants like [`LocationComponentConstants.BACKGROUND_LAYER`](../LocationComponentConstants/index.md#BACKGROUND_LAYER), [`LocationComponentConstants.ACCURACY_LAYER`](../LocationComponentConstants/index.md#ACCURACY_LAYER) or [`LocationComponentConstants.LOCATION_SOURCE`](../LocationComponentConstants/index.md#LOCATION_SOURCE) are ignored. The only usable and valid for relative positioning layer ID is [`LocationComponentConstants.FOREGROUND_LAYER`](../LocationComponentConstants/index.md#FOREGROUND_LAYER).
        -   All options that alter the image ID, like [`LocationComponentOptions.foregroundName()`](../LocationComponentOptions/index.md#foregroundName\(\)), are ignored. Use [`LocationComponentOptions.foregroundDrawable()`](../LocationComponentOptions/index.md#foregroundDrawable\(\)) to alter the image rendered as the puck.
        -   The LocationComponent's pulsing effect. Any of the [`LocationComponentOptions`](../LocationComponentOptions/index.md)' pulsing methods such as [`LocationComponentOptions.pulseEnabled()`](../LocationComponentOptions/index.md#pulseEnabled\(\)) or [`LocationComponentOptions.pulseColor()`](../LocationComponentOptions/index.md#pulseColor\(\)), are useless when using the the specialized location layer.

        -   **Parameters:** `useSpecializedLocationLayer` - true if you want to initialize and use the specialized location layer. Defaults to false.
        -   **Returns:** the [`LocationComponentActivationOptions.Builder`](./index.md) object being constructed

    -   ### build

        ```
        public LocationComponentActivationOptions build()
        ```

        Method which actually builds the [`LocationComponentActivationOptions`](../LocationComponentActivationOptions/index.md) object while taking the various options into account.

        -   **Returns:** a built [`LocationComponentActivationOptions`](../LocationComponentActivationOptions/index.md) object

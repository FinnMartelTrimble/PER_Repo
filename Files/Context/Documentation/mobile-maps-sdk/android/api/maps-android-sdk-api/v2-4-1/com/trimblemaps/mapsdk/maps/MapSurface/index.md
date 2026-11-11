---
title: "Class MapSurface"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/MapSurface.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:45.345Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Class MapSurface

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.maps.MapSurface

* * *

public class MapSurface extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

A `MapView` provides an embeddable map interface. You use this class to display map information and to manipulate the map contents from your application. You can center the map on a given coordinate, specify the size of the area you want to display, and style the features of the map to fit your application's use case.

Use of `MapView` requires a TrimbleMaps API access token. Obtain an access token on the [TrimbleMaps account page](https://developer.trimblemaps.com/mobile-maps-sdk/guide/getting-started/).

**Warning:** Please note that you are responsible for getting permission to use the map data, and for ensuring your use adheres to the relevant terms of use.

-   ## Field Summary

    Fields

    | Modifier and Type | Field | Description |
    | --- | --- | --- |
    | `[TrimbleMapsGLSurface](../renderer/glsurfaceview/TrimbleMapsGLSurface/index.md)` | `[glSurfaceView](./index.md#glSurfaceView)` |   |

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[MapSurface](./index.md#%3Cinit%3E\(android.content.Context,android.view.Surface\))(android.content.Context context, android.view.Surface surface)` |   |
    | `[MapSurface](./index.md#%3Cinit%3E\(android.content.Context,android.view.Surface,com.trimblemaps.mapsdk.maps.TrimbleMapsMapOptions\))(android.content.Context context, android.view.Surface surface, [TrimbleMapsMapOptions](../TrimbleMapsMapOptions/index.md) options)` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[addOnCameraDidChangeListener](./index.md#addOnCameraDidChangeListener\(com.trimblemaps.mapsdk.maps.MapView.OnCameraDidChangeListener\))([MapView.OnCameraDidChangeListener](../MapView.OnCameraDidChangeListener/index.md) listener)` |
    Set a callback that's invoked when the camera region did change.

     |
    | `void` | `[addOnCameraIsChangingListener](./index.md#addOnCameraIsChangingListener\(com.trimblemaps.mapsdk.maps.MapView.OnCameraIsChangingListener\))([MapView.OnCameraIsChangingListener](../MapView.OnCameraIsChangingListener/index.md) listener)` |

    Set a callback that's invoked when the camera is changing.

     |
    | `void` | `[addOnCameraWillChangeListener](./index.md#addOnCameraWillChangeListener\(com.trimblemaps.mapsdk.maps.MapView.OnCameraWillChangeListener\))([MapView.OnCameraWillChangeListener](../MapView.OnCameraWillChangeListener/index.md) listener)` |

    Set a callback that's invoked when the camera region will change.

     |
    | `void` | `[addOnCanRemoveUnusedStyleImageListener](./index.md#addOnCanRemoveUnusedStyleImageListener\(com.trimblemaps.mapsdk.maps.MapView.OnCanRemoveUnusedStyleImageListener\))([MapView.OnCanRemoveUnusedStyleImageListener](../MapView.OnCanRemoveUnusedStyleImageListener/index.md) listener)` |

    Set a callback that's invoked when map needs to release unused image resources.

     |
    | `void` | `[addOnDidBecomeIdleListener](./index.md#addOnDidBecomeIdleListener\(com.trimblemaps.mapsdk.maps.MapView.OnDidBecomeIdleListener\))([MapView.OnDidBecomeIdleListener](../MapView.OnDidBecomeIdleListener/index.md) listener)` |

    Set a callback that's invoked when the map has entered the idle state.

     |
    | `void` | `[addOnDidFailLoadingMapListener](./index.md#addOnDidFailLoadingMapListener\(com.trimblemaps.mapsdk.maps.MapView.OnDidFailLoadingMapListener\))([MapView.OnDidFailLoadingMapListener](../MapView.OnDidFailLoadingMapListener/index.md) listener)` |

    Set a callback that's invoked when the map failed to load.

     |
    | `void` | `[addOnDidFinishLoadingMapListener](./index.md#addOnDidFinishLoadingMapListener\(com.trimblemaps.mapsdk.maps.MapView.OnDidFinishLoadingMapListener\))([MapView.OnDidFinishLoadingMapListener](../MapView.OnDidFinishLoadingMapListener/index.md) listener)` |

    Set a callback that's invoked when the map has finished loading.

     |
    | `void` | `[addOnDidFinishLoadingStyleListener](./index.md#addOnDidFinishLoadingStyleListener\(com.trimblemaps.mapsdk.maps.MapView.OnDidFinishLoadingStyleListener\))([MapView.OnDidFinishLoadingStyleListener](../MapView.OnDidFinishLoadingStyleListener/index.md) listener)` |

    Set a callback that's invoked when the style has finished loading.

     |
    | `void` | `[addOnDidFinishRenderingFrameListener](./index.md#addOnDidFinishRenderingFrameListener\(com.trimblemaps.mapsdk.maps.MapView.OnDidFinishRenderingFrameListener\))([MapView.OnDidFinishRenderingFrameListener](../MapView.OnDidFinishRenderingFrameListener/index.md) listener)` |

    Set a callback that's invoked when the map has finished rendering a frame.

     |
    | `void` | `[addOnDidFinishRenderingMapListener](./index.md#addOnDidFinishRenderingMapListener\(com.trimblemaps.mapsdk.maps.MapView.OnDidFinishRenderingMapListener\))([MapView.OnDidFinishRenderingMapListener](../MapView.OnDidFinishRenderingMapListener/index.md) listener)` |

    Set a callback that's invoked when the map has finished rendering.

     |
    | `void` | `[addOnSourceChangedListener](./index.md#addOnSourceChangedListener\(com.trimblemaps.mapsdk.maps.MapView.OnSourceChangedListener\))([MapView.OnSourceChangedListener](../MapView.OnSourceChangedListener/index.md) listener)` |

    Set a callback that's invoked when a map source has changed.

     |
    | `void` | `[addOnStyleImageMissingListener](./index.md#addOnStyleImageMissingListener\(com.trimblemaps.mapsdk.maps.MapView.OnStyleImageMissingListener\))([MapView.OnStyleImageMissingListener](../MapView.OnStyleImageMissingListener/index.md) listener)` |

    Set a callback that's invoked when the id of an icon is missing.

     |
    | `void` | `[addOnWillStartLoadingMapListener](./index.md#addOnWillStartLoadingMapListener\(com.trimblemaps.mapsdk.maps.MapView.OnWillStartLoadingMapListener\))([MapView.OnWillStartLoadingMapListener](../MapView.OnWillStartLoadingMapListener/index.md) listener)` |

    Set a callback that's invoked when the map will start loading.

     |
    | `void` | `[addOnWillStartRenderingFrameListener](./index.md#addOnWillStartRenderingFrameListener\(com.trimblemaps.mapsdk.maps.MapView.OnWillStartRenderingFrameListener\))([MapView.OnWillStartRenderingFrameListener](../MapView.OnWillStartRenderingFrameListener/index.md) listener)` |

    Set a callback that's invoked when the map will start rendering a frame.

     |
    | `void` | `[addOnWillStartRenderingMapListener](./index.md#addOnWillStartRenderingMapListener\(com.trimblemaps.mapsdk.maps.MapView.OnWillStartRenderingMapListener\))([MapView.OnWillStartRenderingMapListener](../MapView.OnWillStartRenderingMapListener/index.md) listener)` |

    Set a callback that's invoked when the map will start rendering.

     |
    | `android.content.Context` | `[getContext](./index.md#getContext\(\))()` |   |
    | `float` | `[getHeight](./index.md#getHeight\(\))()` |   |
    | `void` | `[getMapAsync](./index.md#getMapAsync\(com.trimblemaps.mapsdk.maps.OnMapReadyCallback\))([OnMapReadyCallback](../OnMapReadyCallback/index.md) callback)` |

    Sets a callback object which will be triggered when the [`TrimbleMapsMap`](../TrimbleMapsMap/index.md) instance is ready to be used.

     |
    | `float` | `[getPixelRatio](./index.md#getPixelRatio\(\))()` |

    Returns the map pixel ratio, by default it returns the device pixel ratio.

     |
    | `float` | `[getWidth](./index.md#getWidth\(\))()` |   |
    | `protected void` | `[initialize](./index.md#initialize\(android.content.Context,com.trimblemaps.mapsdk.maps.TrimbleMapsMapOptions\))(android.content.Context context, [TrimbleMapsMapOptions](../TrimbleMapsMapOptions/index.md) options)` |   |
    | `boolean` | `[isDestroyed](./index.md#isDestroyed\(\))()` |

    Returns if the map has been destroyed.

     |
    | `void` | `[onCreate](./index.md#onCreate\(android.os.Bundle\))(android.os.Bundle savedInstanceState)` |

    You must call this method from the parent's Activity#onCreate(Bundle)} or Fragment#onViewCreated(View, Bundle).

     |
    | `void` | `[onDestroy](./index.md#onDestroy\(\))()` |

    You must call this method from the parent's Activity#onDestroy() or Fragment#onDestroyView().

     |
    | `void` | `[onLowMemory](./index.md#onLowMemory\(\))()` |

    You must call this method from the parent's Activity#onLowMemory() or Fragment#onLowMemory().

     |
    | `void` | `[onPause](./index.md#onPause\(\))()` |

    You must call this method from the parent's Activity#onPause() or Fragment#onPause().

     |
    | `void` | `[onResume](./index.md#onResume\(\))()` |

    You must call this method from the parent's Activity#onResume() or Fragment#onResume().

     |
    | `void` | `[onSaveInstanceState](./index.md#onSaveInstanceState\(android.os.Bundle\))(android.os.Bundle outState)` |

    You must call this method from the parent's Activity#onSaveInstanceState(Bundle) or Fragment#onSaveInstanceState(Bundle).

     |
    | `void` | `[onSizeChanged](./index.md#onSizeChanged\(int,int,int,int\))(int width, int height, int oldw, int oldh)` |   |
    | `void` | `[onStart](./index.md#onStart\(\))()` |

    You must call this method from the parent's Activity#onStart() or Fragment#onStart()

     |
    | `void` | `[onStop](./index.md#onStop\(\))()` |

    You must call this method from the parent's Activity#onStop() or Fragment#onStop().

     |
    | `void` | `[queueEvent](./index.md#queueEvent\(java.lang.Runnable\))([Runnable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Runnable.html "class or interface in java.lang") runnable)` |

    Queue a runnable to be executed on the map renderer thread.

     |
    | `void` | `[removeOnCameraDidChangeListener](./index.md#removeOnCameraDidChangeListener\(com.trimblemaps.mapsdk.maps.MapView.OnCameraDidChangeListener\))([MapView.OnCameraDidChangeListener](../MapView.OnCameraDidChangeListener/index.md) listener)` |

    Set a callback that's invoked when the camera region did change.

     |
    | `void` | `[removeOnCameraIsChangingListener](./index.md#removeOnCameraIsChangingListener\(com.trimblemaps.mapsdk.maps.MapView.OnCameraIsChangingListener\))([MapView.OnCameraIsChangingListener](../MapView.OnCameraIsChangingListener/index.md) listener)` |

    Remove a callback that's invoked when the camera is changing.

     |
    | `void` | `[removeOnCameraWillChangeListener](./index.md#removeOnCameraWillChangeListener\(com.trimblemaps.mapsdk.maps.MapView.OnCameraWillChangeListener\))([MapView.OnCameraWillChangeListener](../MapView.OnCameraWillChangeListener/index.md) listener)` |

    Remove a callback that's invoked when the camera region will change.

     |
    | `void` | `[removeOnCanRemoveUnusedStyleImageListener](./index.md#removeOnCanRemoveUnusedStyleImageListener\(com.trimblemaps.mapsdk.maps.MapView.OnCanRemoveUnusedStyleImageListener\))([MapView.OnCanRemoveUnusedStyleImageListener](../MapView.OnCanRemoveUnusedStyleImageListener/index.md) listener)` |

    Removes a callback that's invoked when map needs to release unused image resources.

     |
    | `void` | `[removeOnDidBecomeIdleListener](./index.md#removeOnDidBecomeIdleListener\(com.trimblemaps.mapsdk.maps.MapView.OnDidBecomeIdleListener\))([MapView.OnDidBecomeIdleListener](../MapView.OnDidBecomeIdleListener/index.md) listener)` |

    Remove a callback that's invoked when the map has entered the idle state.

     |
    | `void` | `[removeOnDidFailLoadingMapListener](./index.md#removeOnDidFailLoadingMapListener\(com.trimblemaps.mapsdk.maps.MapView.OnDidFailLoadingMapListener\))([MapView.OnDidFailLoadingMapListener](../MapView.OnDidFailLoadingMapListener/index.md) listener)` |

    Set a callback that's invoked when the map failed to load.

     |
    | `void` | `[removeOnDidFinishLoadingMapListener](./index.md#removeOnDidFinishLoadingMapListener\(com.trimblemaps.mapsdk.maps.MapView.OnDidFinishLoadingMapListener\))([MapView.OnDidFinishLoadingMapListener](../MapView.OnDidFinishLoadingMapListener/index.md) listener)` |

    Set a callback that's invoked when the map has finished loading.

     |
    | `void` | `[removeOnDidFinishLoadingStyleListener](./index.md#removeOnDidFinishLoadingStyleListener\(com.trimblemaps.mapsdk.maps.MapView.OnDidFinishLoadingStyleListener\))([MapView.OnDidFinishLoadingStyleListener](../MapView.OnDidFinishLoadingStyleListener/index.md) listener)` |

    Set a callback that's invoked when the style has finished loading.

     |
    | `void` | `[removeOnDidFinishRenderingFrameListener](./index.md#removeOnDidFinishRenderingFrameListener\(com.trimblemaps.mapsdk.maps.MapView.OnDidFinishRenderingFrameListener\))([MapView.OnDidFinishRenderingFrameListener](../MapView.OnDidFinishRenderingFrameListener/index.md) listener)` |

    Set a callback that's invoked when the map has finished rendering a frame.

     |
    | `void` | `[removeOnDidFinishRenderingMapListener](./index.md#removeOnDidFinishRenderingMapListener\(com.trimblemaps.mapsdk.maps.MapView.OnDidFinishRenderingMapListener\))([MapView.OnDidFinishRenderingMapListener](../MapView.OnDidFinishRenderingMapListener/index.md) listener)` |

    Remove a callback that's invoked when the map has finished rendering.

     |
    | `void` | `[removeOnSourceChangedListener](./index.md#removeOnSourceChangedListener\(com.trimblemaps.mapsdk.maps.MapView.OnSourceChangedListener\))([MapView.OnSourceChangedListener](../MapView.OnSourceChangedListener/index.md) listener)` |

    Set a callback that's invoked when a map source has changed.

     |
    | `void` | `[removeOnStyleImageMissingListener](./index.md#removeOnStyleImageMissingListener\(com.trimblemaps.mapsdk.maps.MapView.OnStyleImageMissingListener\))([MapView.OnStyleImageMissingListener](../MapView.OnStyleImageMissingListener/index.md) listener)` |

    Set a callback that's invoked when a map source has changed.

     |
    | `void` | `[removeOnWillStartLoadingMapListener](./index.md#removeOnWillStartLoadingMapListener\(com.trimblemaps.mapsdk.maps.MapView.OnWillStartLoadingMapListener\))([MapView.OnWillStartLoadingMapListener](../MapView.OnWillStartLoadingMapListener/index.md) listener)` |

    Set a callback that's invoked when the map will start loading.

     |
    | `void` | `[removeOnWillStartRenderingFrameListener](./index.md#removeOnWillStartRenderingFrameListener\(com.trimblemaps.mapsdk.maps.MapView.OnWillStartRenderingFrameListener\))([MapView.OnWillStartRenderingFrameListener](../MapView.OnWillStartRenderingFrameListener/index.md) listener)` |

    Set a callback that's invoked when the map will start rendering a frame.

     |
    | `void` | `[removeOnWillStartRenderingMapListener](./index.md#removeOnWillStartRenderingMapListener\(com.trimblemaps.mapsdk.maps.MapView.OnWillStartRenderingMapListener\))([MapView.OnWillStartRenderingMapListener](../MapView.OnWillStartRenderingMapListener/index.md) listener)` |

    Set a callback that's invoked when the map will start rendering.

     |
    | `static void` | `[setMapStrictModeEnabled](./index.md#setMapStrictModeEnabled\(boolean\))(boolean strictModeEnabled)` |

    Sets the strict mode that will throw the [`MapStrictModeException`](../../MapStrictModeException/index.md) whenever the map would fail silently otherwise.

     |
    | `void` | `[setMaximumFps](./index.md#setMaximumFps\(int\))(int maximumFps)` |

    The maximum frame rate at which the map view is rendered, but it can't excess the ability of device hardware.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details

    -   ### glSurfaceView

        ```
        public TrimbleMapsGLSurface glSurfaceView
        ```

-   ## Constructor Details

    -   ### MapSurface

        ```
        @UiThread public MapSurface(@NonNull android.content.Context context, android.view.Surface surface)
        ```

    -   ### MapSurface

        ```
        @UiThread public MapSurface(@NonNull android.content.Context context, android.view.Surface surface, TrimbleMapsMapOptions options)
        ```

-   ## Method Details

    -   ### initialize

        ```
        @CallSuper @UiThread protected void initialize(@NonNull android.content.Context context, @NonNull TrimbleMapsMapOptions options)
        ```

    -   ### getContext

        ```
        public android.content.Context getContext()
        ```

    -   ### onCreate

        ```
        @UiThread public void onCreate(@Nullable android.os.Bundle savedInstanceState)
        ```

        You must call this method from the parent's Activity#onCreate(Bundle)} or Fragment#onViewCreated(View, Bundle).

        You must set a valid access token with [`TrimbleMaps.getInstance(Context, com.trimblemaps.account.models.TrimbleMapsAccount, com.trimblemaps.mapsdk.WellKnownTileServer)`](../../TrimbleMaps/index.md#getInstance\(android.content.Context,com.trimblemaps.account.models.TrimbleMapsAccount,com.trimblemaps.mapsdk.WellKnownTileServer\)) before you call this method or an exception will be thrown.

        -   **Parameters:** `savedInstanceState` - Pass in the parent's savedInstanceState.
        -   **See Also:**
            -   [`TrimbleMaps.getInstance(Context, com.trimblemaps.account.models.TrimbleMapsAccount, com.trimblemaps.mapsdk.WellKnownTileServer)`](../../TrimbleMaps/index.md#getInstance\(android.content.Context,com.trimblemaps.account.models.TrimbleMapsAccount,com.trimblemaps.mapsdk.WellKnownTileServer\))

    -   ### onSaveInstanceState

        ```
        @UiThread public void onSaveInstanceState(@NonNull android.os.Bundle outState)
        ```

        You must call this method from the parent's Activity#onSaveInstanceState(Bundle) or Fragment#onSaveInstanceState(Bundle).

        -   **Parameters:** `outState` - Pass in the parent's outState.

    -   ### onStart

        ```
        @UiThread public void onStart()
        ```

        You must call this method from the parent's Activity#onStart() or Fragment#onStart()

    -   ### onResume

        ```
        @UiThread public void onResume()
        ```

        You must call this method from the parent's Activity#onResume() or Fragment#onResume().

    -   ### onPause

        ```
        @UiThread public void onPause()
        ```

        You must call this method from the parent's Activity#onPause() or Fragment#onPause().

    -   ### onStop

        ```
        @UiThread public void onStop()
        ```

        You must call this method from the parent's Activity#onStop() or Fragment#onStop().

    -   ### onDestroy

        ```
        @UiThread public void onDestroy()
        ```

        You must call this method from the parent's Activity#onDestroy() or Fragment#onDestroyView().

    -   ### queueEvent

        ```
        public void queueEvent(@NonNull Runnable runnable)
        ```

        Queue a runnable to be executed on the map renderer thread.

        -   **Parameters:** `runnable` - the runnable to queue

    -   ### setMaximumFps

        ```
        public void setMaximumFps(int maximumFps)
        ```

        The maximum frame rate at which the map view is rendered, but it can't excess the ability of device hardware.

        -   **Parameters:** `maximumFps` - Can be set to arbitrary integer values.

    -   ### isDestroyed

        ```
        @UiThread public boolean isDestroyed()
        ```

        Returns if the map has been destroyed.

        This method can be used to determine if the result of an asynchronous operation should be set.

        -   **Returns:** true, if the map has been destroyed

    -   ### onLowMemory

        ```
        @UiThread public void onLowMemory()
        ```

        You must call this method from the parent's Activity#onLowMemory() or Fragment#onLowMemory().

    -   ### onSizeChanged

        ```
        public void onSizeChanged(int width, int height, int oldw, int oldh)
        ```

    -   ### getWidth

        ```
        public float getWidth()
        ```

    -   ### getHeight

        ```
        public float getHeight()
        ```

    -   ### getPixelRatio

        ```
        public float getPixelRatio()
        ```

        Returns the map pixel ratio, by default it returns the device pixel ratio. Can be overwritten using [`TrimbleMapsMapOptions.pixelRatio(float)`](../TrimbleMapsMapOptions/index.md#pixelRatio\(float\)).

        -   **Returns:** the current map pixel ratio

    -   ### addOnCameraWillChangeListener

        ```
        public void addOnCameraWillChangeListener(@NonNull MapView.OnCameraWillChangeListener listener)
        ```

        Set a callback that's invoked when the camera region will change.

        -   **Parameters:** `listener` - The callback that's invoked when the camera region will change

    -   ### removeOnCameraWillChangeListener

        ```
        public void removeOnCameraWillChangeListener(@NonNull MapView.OnCameraWillChangeListener listener)
        ```

        Remove a callback that's invoked when the camera region will change.

        -   **Parameters:** `listener` - The callback that's invoked when the camera region will change

    -   ### addOnCameraIsChangingListener

        ```
        public void addOnCameraIsChangingListener(@NonNull MapView.OnCameraIsChangingListener listener)
        ```

        Set a callback that's invoked when the camera is changing.

        -   **Parameters:** `listener` - The callback that's invoked when the camera is changing

    -   ### removeOnCameraIsChangingListener

        ```
        public void removeOnCameraIsChangingListener(@NonNull MapView.OnCameraIsChangingListener listener)
        ```

        Remove a callback that's invoked when the camera is changing.

        -   **Parameters:** `listener` - The callback that's invoked when the camera is changing

    -   ### addOnCameraDidChangeListener

        ```
        public void addOnCameraDidChangeListener(@NonNull MapView.OnCameraDidChangeListener listener)
        ```

        Set a callback that's invoked when the camera region did change.

        -   **Parameters:** `listener` - The callback that's invoked when the camera region did change

    -   ### removeOnCameraDidChangeListener

        ```
        public void removeOnCameraDidChangeListener(@NonNull MapView.OnCameraDidChangeListener listener)
        ```

        Set a callback that's invoked when the camera region did change.

        -   **Parameters:** `listener` - The callback that's invoked when the camera region did change

    -   ### addOnWillStartLoadingMapListener

        ```
        public void addOnWillStartLoadingMapListener(@NonNull MapView.OnWillStartLoadingMapListener listener)
        ```

        Set a callback that's invoked when the map will start loading.

        -   **Parameters:** `listener` - The callback that's invoked when the map will start loading

    -   ### removeOnWillStartLoadingMapListener

        ```
        public void removeOnWillStartLoadingMapListener(@NonNull MapView.OnWillStartLoadingMapListener listener)
        ```

        Set a callback that's invoked when the map will start loading.

        -   **Parameters:** `listener` - The callback that's invoked when the map will start loading

    -   ### addOnDidFinishLoadingMapListener

        ```
        public void addOnDidFinishLoadingMapListener(@NonNull MapView.OnDidFinishLoadingMapListener listener)
        ```

        Set a callback that's invoked when the map has finished loading.

        -   **Parameters:** `listener` - The callback that's invoked when the map has finished loading

    -   ### removeOnDidFinishLoadingMapListener

        ```
        public void removeOnDidFinishLoadingMapListener(@NonNull MapView.OnDidFinishLoadingMapListener listener)
        ```

        Set a callback that's invoked when the map has finished loading.

        -   **Parameters:** `listener` - The callback that's invoked when the map has finished loading

    -   ### addOnDidFailLoadingMapListener

        ```
        public void addOnDidFailLoadingMapListener(@NonNull MapView.OnDidFailLoadingMapListener listener)
        ```

        Set a callback that's invoked when the map failed to load.

        -   **Parameters:** `listener` - The callback that's invoked when the map failed to load

    -   ### removeOnDidFailLoadingMapListener

        ```
        public void removeOnDidFailLoadingMapListener(@NonNull MapView.OnDidFailLoadingMapListener listener)
        ```

        Set a callback that's invoked when the map failed to load.

        -   **Parameters:** `listener` - The callback that's invoked when the map failed to load

    -   ### addOnWillStartRenderingFrameListener

        ```
        public void addOnWillStartRenderingFrameListener(@NonNull MapView.OnWillStartRenderingFrameListener listener)
        ```

        Set a callback that's invoked when the map will start rendering a frame.

        -   **Parameters:** `listener` - The callback that's invoked when the camera will start rendering a frame

    -   ### removeOnWillStartRenderingFrameListener

        ```
        public void removeOnWillStartRenderingFrameListener(@NonNull MapView.OnWillStartRenderingFrameListener listener)
        ```

        Set a callback that's invoked when the map will start rendering a frame.

        -   **Parameters:** `listener` - The callback that's invoked when the camera will start rendering a frame

    -   ### addOnDidFinishRenderingFrameListener

        ```
        public void addOnDidFinishRenderingFrameListener(@NonNull MapView.OnDidFinishRenderingFrameListener listener)
        ```

        Set a callback that's invoked when the map has finished rendering a frame.

        -   **Parameters:** `listener` - The callback that's invoked when the map has finished rendering a frame

    -   ### removeOnDidFinishRenderingFrameListener

        ```
        public void removeOnDidFinishRenderingFrameListener(@NonNull MapView.OnDidFinishRenderingFrameListener listener)
        ```

        Set a callback that's invoked when the map has finished rendering a frame.

        -   **Parameters:** `listener` - The callback that's invoked when the map has finished rendering a frame

    -   ### addOnWillStartRenderingMapListener

        ```
        public void addOnWillStartRenderingMapListener(@NonNull MapView.OnWillStartRenderingMapListener listener)
        ```

        Set a callback that's invoked when the map will start rendering.

        -   **Parameters:** `listener` - The callback that's invoked when the map will start rendering

    -   ### removeOnWillStartRenderingMapListener

        ```
        public void removeOnWillStartRenderingMapListener(@NonNull MapView.OnWillStartRenderingMapListener listener)
        ```

        Set a callback that's invoked when the map will start rendering.

        -   **Parameters:** `listener` - The callback that's invoked when the map will start rendering

    -   ### addOnDidFinishRenderingMapListener

        ```
        public void addOnDidFinishRenderingMapListener(@NonNull MapView.OnDidFinishRenderingMapListener listener)
        ```

        Set a callback that's invoked when the map has finished rendering.

        -   **Parameters:** `listener` - The callback that's invoked when the map has finished rendering

    -   ### removeOnDidFinishRenderingMapListener

        ```
        public void removeOnDidFinishRenderingMapListener(MapView.OnDidFinishRenderingMapListener listener)
        ```

        Remove a callback that's invoked when the map has finished rendering.

        -   **Parameters:** `listener` - The callback that's invoked when the map has has finished rendering.

    -   ### addOnDidBecomeIdleListener

        ```
        public void addOnDidBecomeIdleListener(@NonNull MapView.OnDidBecomeIdleListener listener)
        ```

        Set a callback that's invoked when the map has entered the idle state.

        -   **Parameters:** `listener` - The callback that's invoked when the map has entered the idle state.

    -   ### removeOnDidBecomeIdleListener

        ```
        public void removeOnDidBecomeIdleListener(@NonNull MapView.OnDidBecomeIdleListener listener)
        ```

        Remove a callback that's invoked when the map has entered the idle state.

        -   **Parameters:** `listener` - The callback that's invoked when the map has entered the idle state.

    -   ### addOnDidFinishLoadingStyleListener

        ```
        public void addOnDidFinishLoadingStyleListener(@NonNull MapView.OnDidFinishLoadingStyleListener listener)
        ```

        Set a callback that's invoked when the style has finished loading.

        -   **Parameters:** `listener` - The callback that's invoked when the style has finished loading

    -   ### removeOnDidFinishLoadingStyleListener

        ```
        public void removeOnDidFinishLoadingStyleListener(@NonNull MapView.OnDidFinishLoadingStyleListener listener)
        ```

        Set a callback that's invoked when the style has finished loading.

        -   **Parameters:** `listener` - The callback that's invoked when the style has finished loading

    -   ### addOnSourceChangedListener

        ```
        public void addOnSourceChangedListener(@NonNull MapView.OnSourceChangedListener listener)
        ```

        Set a callback that's invoked when a map source has changed.

        -   **Parameters:** `listener` - The callback that's invoked when the source has changed

    -   ### removeOnSourceChangedListener

        ```
        public void removeOnSourceChangedListener(@NonNull MapView.OnSourceChangedListener listener)
        ```

        Set a callback that's invoked when a map source has changed.

        -   **Parameters:** `listener` - The callback that's invoked when the source has changed

    -   ### addOnStyleImageMissingListener

        ```
        public void addOnStyleImageMissingListener(@NonNull MapView.OnStyleImageMissingListener listener)
        ```

        Set a callback that's invoked when the id of an icon is missing.

        -   **Parameters:** `listener` - The callback that's invoked when the id of an icon is missing

    -   ### removeOnStyleImageMissingListener

        ```
        public void removeOnStyleImageMissingListener(@NonNull MapView.OnStyleImageMissingListener listener)
        ```

        Set a callback that's invoked when a map source has changed.

        -   **Parameters:** `listener` - The callback that's invoked when the source has changed

    -   ### addOnCanRemoveUnusedStyleImageListener

        ```
        public void addOnCanRemoveUnusedStyleImageListener(@NonNull MapView.OnCanRemoveUnusedStyleImageListener listener)
        ```

        Set a callback that's invoked when map needs to release unused image resources.

        A callback will be called only for unused images that were provided by the client via [`MapView.OnStyleImageMissingListener.onStyleImageMissing(String)`](../MapView.OnStyleImageMissingListener/index.md#onStyleImageMissing\(java.lang.String\)) listener interface.

        By default, platform will remove unused images from the style. By adding listener, default behavior can be overridden and client can control whether to release unused resources.

        -   **Parameters:** `listener` - The callback that's invoked when map needs to release unused image resources

    -   ### removeOnCanRemoveUnusedStyleImageListener

        ```
        public void removeOnCanRemoveUnusedStyleImageListener(@NonNull MapView.OnCanRemoveUnusedStyleImageListener listener)
        ```

        Removes a callback that's invoked when map needs to release unused image resources.

        When all listeners are removed, platform will fallback to default behavior, which is to remove unused images from the style.

        -   **Parameters:** `listener` - The callback that's invoked when map needs to release unused image resources

    -   ### getMapAsync

        ```
        @UiThread public void getMapAsync(@NonNull OnMapReadyCallback callback)
        ```

        Sets a callback object which will be triggered when the [`TrimbleMapsMap`](../TrimbleMapsMap/index.md) instance is ready to be used.

        -   **Parameters:** `callback` - The callback object that will be triggered when the map is ready to be used.

    -   ### setMapStrictModeEnabled

        ```
        public static void setMapStrictModeEnabled(boolean strictModeEnabled)
        ```

        Sets the strict mode that will throw the [`MapStrictModeException`](../../MapStrictModeException/index.md) whenever the map would fail silently otherwise.

        -   **Parameters:** `strictModeEnabled` - true to enable the strict mode, false otherwise

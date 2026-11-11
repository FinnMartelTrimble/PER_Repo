---
title: "Class MapRenderer"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/renderer/MapRenderer.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:38.121Z"
---
Package [com.trimblemaps.mapsdk.maps.renderer](../package-summary/index.md)

# Class MapRenderer

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.maps.renderer.MapRenderer

-   **All Implemented Interfaces:** `[MapRendererScheduler](../MapRendererScheduler/index.md)`

-   **Direct Known Subclasses:** `[GLSurfaceMapRenderer](../glsurfaceview/GLSurfaceMapRenderer/index.md)`, `[GLSurfaceViewMapRenderer](../glsurfaceview/GLSurfaceViewMapRenderer/index.md)`, `[TextureViewMapRenderer](../textureview/TextureViewMapRenderer/index.md)`

* * *

public abstract class MapRenderer extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") implements [MapRendererScheduler](../MapRendererScheduler/index.md)

The [`MapRenderer`](./index.md) encapsulates the GL thread.

Performs actions on the GL thread to manage the GL resources and render on the one end and acts as a scheduler to request work to be performed on the GL thread on the other.

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[MapRenderer](./index.md#%3Cinit%3E\(android.content.Context,java.lang.String\))(android.content.Context context, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") localIdeographFontFamily)` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `protected void` | `[finalize](./index.md#finalize\(\))()` |   |
    | `protected void` | `[nativeReset](./index.md#nativeReset\(\))()` |   |
    | `void` | `[onDestroy](./index.md#onDestroy\(\))()` |   |
    | `protected void` | `[onDrawFrame](./index.md#onDrawFrame\(javax.microedition.khronos.opengles.GL10\))(javax.microedition.khronos.opengles.GL10 gl)` |   |
    | `void` | `[onPause](./index.md#onPause\(\))()` |   |
    | `void` | `[onResume](./index.md#onResume\(\))()` |   |
    | `void` | `[onStart](./index.md#onStart\(\))()` |   |
    | `void` | `[onStop](./index.md#onStop\(\))()` |   |
    | `protected void` | `[onSurfaceChanged](./index.md#onSurfaceChanged\(javax.microedition.khronos.opengles.GL10,int,int\))(javax.microedition.khronos.opengles.GL10 gl, int width, int height)` |   |
    | `protected void` | `[onSurfaceCreated](./index.md#onSurfaceCreated\(javax.microedition.khronos.opengles.GL10,javax.microedition.khronos.egl.EGLConfig\))(javax.microedition.khronos.opengles.GL10 gl, javax.microedition.khronos.egl.EGLConfig config)` |   |
    | `protected void` | `[onSurfaceDestroyed](./index.md#onSurfaceDestroyed\(\))()` |   |
    | `void` | `[setMaximumFps](./index.md#setMaximumFps\(int\))(int maximumFps)` |
    The max frame rate at which this render is rendered, but it can't excess the ability of device hardware.

     |
    | `void` | `[setOnFpsChangedListener](./index.md#setOnFpsChangedListener\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnFpsChangedListener\))([TrimbleMapsMap.OnFpsChangedListener](../../TrimbleMapsMap.OnFpsChangedListener/index.md) listener)` |   |
    | `void` | `[setSwapBehaviorFlush](./index.md#setSwapBehaviorFlush\(boolean\))(boolean flush)` |   |
    | `void` | `[waitForEmpty](./index.md#waitForEmpty\(\))()` |   |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

    ### Methods inherited from interface com.trimblemaps.mapsdk.maps.renderer.[MapRendererScheduler](../MapRendererScheduler/index.md)

    `[queueEvent](../MapRendererScheduler/index.md#queueEvent\(java.lang.Runnable\)), [requestRender](../MapRendererScheduler/index.md#requestRender\(\)), [waitForEmpty](../MapRendererScheduler/index.md#waitForEmpty\(long\))`

-   ## Constructor Details

    -   ### MapRenderer

        ```
        public MapRenderer(@NonNull android.content.Context context, String localIdeographFontFamily)
        ```

-   ## Method Details

    -   ### onStart

        ```
        public void onStart()
        ```

    -   ### onPause

        ```
        public void onPause()
        ```

    -   ### onResume

        ```
        public void onResume()
        ```

    -   ### onStop

        ```
        public void onStop()
        ```

    -   ### onDestroy

        ```
        public void onDestroy()
        ```

    -   ### setOnFpsChangedListener

        ```
        public void setOnFpsChangedListener(TrimbleMapsMap.OnFpsChangedListener listener)
        ```

    -   ### onSurfaceCreated

        ```
        @CallSuper protected void onSurfaceCreated(javax.microedition.khronos.opengles.GL10 gl, javax.microedition.khronos.egl.EGLConfig config)
        ```

    -   ### onSurfaceChanged

        ```
        @CallSuper protected void onSurfaceChanged(@NonNull javax.microedition.khronos.opengles.GL10 gl, int width, int height)
        ```

    -   ### onSurfaceDestroyed

        ```
        @CallSuper protected void onSurfaceDestroyed()
        ```

    -   ### onDrawFrame

        ```
        @CallSuper protected void onDrawFrame(javax.microedition.khronos.opengles.GL10 gl)
        ```

    -   ### setSwapBehaviorFlush

        ```
        public void setSwapBehaviorFlush(boolean flush)
        ```

    -   ### waitForEmpty

        ```
        public void waitForEmpty()
        ```

        -   **Specified by:** `[waitForEmpty](../MapRendererScheduler/index.md#waitForEmpty\(\))` in interface `[MapRendererScheduler](../MapRendererScheduler/index.md)`

    -   ### finalize

        ```
        @CallSuper protected void finalize() throws Throwable
        ```

        -   **Overrides:** `[finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`
        -   **Throws:** `[Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang")`

    -   ### nativeReset

        ```
        protected void nativeReset()
        ```

    -   ### setMaximumFps

        ```
        public void setMaximumFps(int maximumFps)
        ```

        The max frame rate at which this render is rendered, but it can't excess the ability of device hardware.

        -   **Parameters:** `maximumFps` - Can be set to arbitrary integer values.

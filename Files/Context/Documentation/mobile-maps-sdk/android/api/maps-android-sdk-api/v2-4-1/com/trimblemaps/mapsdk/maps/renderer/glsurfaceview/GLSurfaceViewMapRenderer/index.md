---
title: "Class GLSurfaceViewMapRenderer"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/renderer/glsurfaceview/GLSurfaceViewMapRenderer.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:34.532Z"
---
Package [com.trimblemaps.mapsdk.maps.renderer.glsurfaceview](../package-summary/index.md)

# Class GLSurfaceViewMapRenderer

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.maps.renderer.MapRenderer](../../MapRenderer/index.md)

com.trimblemaps.mapsdk.maps.renderer.glsurfaceview.GLSurfaceViewMapRenderer

-   **All Implemented Interfaces:** `android.opengl.GLSurfaceView.Renderer`, `[MapRendererScheduler](../../MapRendererScheduler/index.md)`

* * *

public class GLSurfaceViewMapRenderer extends [MapRenderer](../../MapRenderer/index.md) implements android.opengl.GLSurfaceView.Renderer

The [`GLSurfaceViewMapRenderer`](./index.md) encapsulates the GL thread and `GLSurfaceView` specifics to render the map.

-   **See Also:**
    -   [`MapRenderer`](../../MapRenderer/index.md)

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[GLSurfaceViewMapRenderer](./index.md#%3Cinit%3E\(android.content.Context,com.trimblemaps.mapsdk.maps.renderer.glsurfaceview.TrimbleMapsGLSurfaceView,java.lang.String\))(android.content.Context context, [TrimbleMapsGLSurfaceView](../TrimbleMapsGLSurfaceView/index.md) glSurfaceView, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") localIdeographFontFamily)` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onDestroy](./index.md#onDestroy\(\))()` |   |
    | `void` | `[onDrawFrame](./index.md#onDrawFrame\(javax.microedition.khronos.opengles.GL10\))(javax.microedition.khronos.opengles.GL10 gl)` |   |
    | `void` | `[onPause](./index.md#onPause\(\))()` |   |
    | `void` | `[onResume](./index.md#onResume\(\))()` |   |
    | `void` | `[onStart](./index.md#onStart\(\))()` |   |
    | `void` | `[onStop](./index.md#onStop\(\))()` |   |
    | `void` | `[onSurfaceChanged](./index.md#onSurfaceChanged\(javax.microedition.khronos.opengles.GL10,int,int\))(javax.microedition.khronos.opengles.GL10 gl, int width, int height)` |   |
    | `void` | `[onSurfaceCreated](./index.md#onSurfaceCreated\(javax.microedition.khronos.opengles.GL10,javax.microedition.khronos.egl.EGLConfig\))(javax.microedition.khronos.opengles.GL10 gl, javax.microedition.khronos.egl.EGLConfig config)` |   |
    | `protected void` | `[onSurfaceDestroyed](./index.md#onSurfaceDestroyed\(\))()` |   |
    | `void` | `[queueEvent](./index.md#queueEvent\(java.lang.Runnable\))([Runnable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Runnable.html "class or interface in java.lang") runnable)` |
    May be called from any thread.

     |
    | `void` | `[requestRender](./index.md#requestRender\(\))()` |

    May be called from any thread.

     |
    | `long` | `[waitForEmpty](./index.md#waitForEmpty\(long\))(long timeoutMillis)` |  |

    ### Methods inherited from class com.trimblemaps.mapsdk.maps.renderer.[MapRenderer](../../MapRenderer/index.md)

    `[finalize](../../MapRenderer/index.md#finalize\(\)), [nativeReset](../../MapRenderer/index.md#nativeReset\(\)), [setMaximumFps](../../MapRenderer/index.md#setMaximumFps\(int\)), [setOnFpsChangedListener](../../MapRenderer/index.md#setOnFpsChangedListener\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnFpsChangedListener\)), [setSwapBehaviorFlush](../../MapRenderer/index.md#setSwapBehaviorFlush\(boolean\)), [waitForEmpty](../../MapRenderer/index.md#waitForEmpty\(\))`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### GLSurfaceViewMapRenderer

        ```
        public GLSurfaceViewMapRenderer(android.content.Context context, TrimbleMapsGLSurfaceView glSurfaceView, String localIdeographFontFamily)
        ```

-   ## Method Details

    -   ### onStop

        ```
        public void onStop()
        ```

        -   **Overrides:** `[onStop](../../MapRenderer/index.md#onStop\(\))` in class `[MapRenderer](../../MapRenderer/index.md)`

    -   ### onPause

        ```
        public void onPause()
        ```

        -   **Overrides:** `[onPause](../../MapRenderer/index.md#onPause\(\))` in class `[MapRenderer](../../MapRenderer/index.md)`

    -   ### onDestroy

        ```
        public void onDestroy()
        ```

        -   **Overrides:** `[onDestroy](../../MapRenderer/index.md#onDestroy\(\))` in class `[MapRenderer](../../MapRenderer/index.md)`

    -   ### onStart

        ```
        public void onStart()
        ```

        -   **Overrides:** `[onStart](../../MapRenderer/index.md#onStart\(\))` in class `[MapRenderer](../../MapRenderer/index.md)`

    -   ### onResume

        ```
        public void onResume()
        ```

        -   **Overrides:** `[onResume](../../MapRenderer/index.md#onResume\(\))` in class `[MapRenderer](../../MapRenderer/index.md)`

    -   ### onSurfaceCreated

        ```
        public void onSurfaceCreated(javax.microedition.khronos.opengles.GL10 gl, javax.microedition.khronos.egl.EGLConfig config)
        ```

        -   **Specified by:** `onSurfaceCreated` in interface `android.opengl.GLSurfaceView.Renderer`
        -   **Overrides:** `[onSurfaceCreated](../../MapRenderer/index.md#onSurfaceCreated\(javax.microedition.khronos.opengles.GL10,javax.microedition.khronos.egl.EGLConfig\))` in class `[MapRenderer](../../MapRenderer/index.md)`

    -   ### onSurfaceDestroyed

        ```
        protected void onSurfaceDestroyed()
        ```

        -   **Overrides:** `[onSurfaceDestroyed](../../MapRenderer/index.md#onSurfaceDestroyed\(\))` in class `[MapRenderer](../../MapRenderer/index.md)`

    -   ### onSurfaceChanged

        ```
        public void onSurfaceChanged(javax.microedition.khronos.opengles.GL10 gl, int width, int height)
        ```

        -   **Specified by:** `onSurfaceChanged` in interface `android.opengl.GLSurfaceView.Renderer`
        -   **Overrides:** `[onSurfaceChanged](../../MapRenderer/index.md#onSurfaceChanged\(javax.microedition.khronos.opengles.GL10,int,int\))` in class `[MapRenderer](../../MapRenderer/index.md)`

    -   ### onDrawFrame

        ```
        public void onDrawFrame(javax.microedition.khronos.opengles.GL10 gl)
        ```

        -   **Specified by:** `onDrawFrame` in interface `android.opengl.GLSurfaceView.Renderer`
        -   **Overrides:** `[onDrawFrame](../../MapRenderer/index.md#onDrawFrame\(javax.microedition.khronos.opengles.GL10\))` in class `[MapRenderer](../../MapRenderer/index.md)`

    -   ### requestRender

        ```
        public void requestRender()
        ```

        May be called from any thread.

        Called from the renderer frontend to schedule a render.

        -   **Specified by:** `[requestRender](../../MapRendererScheduler/index.md#requestRender\(\))` in interface `[MapRendererScheduler](../../MapRendererScheduler/index.md)`

    -   ### queueEvent

        ```
        public void queueEvent(Runnable runnable)
        ```

        May be called from any thread.

        Schedules work to be performed on the MapRenderer thread.

        -   **Specified by:** `[queueEvent](../../MapRendererScheduler/index.md#queueEvent\(java.lang.Runnable\))` in interface `[MapRendererScheduler](../../MapRendererScheduler/index.md)`
        -   **Parameters:** `runnable` - the runnable to execute

    -   ### waitForEmpty

        ```
        public long waitForEmpty(long timeoutMillis)
        ```

        -   **Specified by:** `[waitForEmpty](../../MapRendererScheduler/index.md#waitForEmpty\(long\))` in interface `[MapRendererScheduler](../../MapRendererScheduler/index.md)`

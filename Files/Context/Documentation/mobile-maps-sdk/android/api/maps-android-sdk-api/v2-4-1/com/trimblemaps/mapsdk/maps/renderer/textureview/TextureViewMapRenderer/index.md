---
title: "Class TextureViewMapRenderer"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/renderer/textureview/TextureViewMapRenderer.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:40.168Z"
---
Package [com.trimblemaps.mapsdk.maps.renderer.textureview](../package-summary/index.md)

# Class TextureViewMapRenderer

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.maps.renderer.MapRenderer](../../MapRenderer/index.md)

com.trimblemaps.mapsdk.maps.renderer.textureview.TextureViewMapRenderer

-   **All Implemented Interfaces:** `[MapRendererScheduler](../../MapRendererScheduler/index.md)`

* * *

public class TextureViewMapRenderer extends [MapRenderer](../../MapRenderer/index.md)

The [`TextureViewMapRenderer`](./index.md) encapsulates the GL thread and `TextureView` specifics to render the map.

-   **See Also:**
    -   [`MapRenderer`](../../MapRenderer/index.md)

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[TextureViewMapRenderer](./index.md#%3Cinit%3E\(android.content.Context,android.view.TextureView,java.lang.String,boolean\))(android.content.Context context, android.view.TextureView textureView, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") localIdeographFontFamily, boolean translucentSurface)` |
    Create a [`MapRenderer`](../../MapRenderer/index.md) for the given `TextureView`

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `boolean` | `[isTranslucentSurface](./index.md#isTranslucentSurface\(\))()` |   |
    | `void` | `[onDestroy](./index.md#onDestroy\(\))()` |  |
    | `protected void` | `[onDrawFrame](./index.md#onDrawFrame\(javax.microedition.khronos.opengles.GL10\))(javax.microedition.khronos.opengles.GL10 gl)` |
    Overridden to provide package access

     |
    | `void` | `[onStart](./index.md#onStart\(\))()` |  |
    | `void` | `[onStop](./index.md#onStop\(\))()` |  |
    | `protected void` | `[onSurfaceChanged](./index.md#onSurfaceChanged\(javax.microedition.khronos.opengles.GL10,int,int\))(javax.microedition.khronos.opengles.GL10 gl, int width, int height)` |

    Overridden to provide package access

     |
    | `protected void` | `[onSurfaceCreated](./index.md#onSurfaceCreated\(javax.microedition.khronos.opengles.GL10,javax.microedition.khronos.egl.EGLConfig\))(javax.microedition.khronos.opengles.GL10 gl, javax.microedition.khronos.egl.EGLConfig config)` |

    Overridden to provide package access

     |
    | `protected void` | `[onSurfaceDestroyed](./index.md#onSurfaceDestroyed\(\))()` |

    Overridden to provide package access

     |
    | `void` | `[queueEvent](./index.md#queueEvent\(java.lang.Runnable\))([Runnable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Runnable.html "class or interface in java.lang") runnable)` |  |
    | `void` | `[requestRender](./index.md#requestRender\(\))()` |  |
    | `long` | `[waitForEmpty](./index.md#waitForEmpty\(long\))(long timeoutMillis)` |  |

    ### Methods inherited from class com.trimblemaps.mapsdk.maps.renderer.[MapRenderer](../../MapRenderer/index.md)

    `[finalize](../../MapRenderer/index.md#finalize\(\)), [nativeReset](../../MapRenderer/index.md#nativeReset\(\)), [onPause](../../MapRenderer/index.md#onPause\(\)), [onResume](../../MapRenderer/index.md#onResume\(\)), [setMaximumFps](../../MapRenderer/index.md#setMaximumFps\(int\)), [setOnFpsChangedListener](../../MapRenderer/index.md#setOnFpsChangedListener\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnFpsChangedListener\)), [setSwapBehaviorFlush](../../MapRenderer/index.md#setSwapBehaviorFlush\(boolean\)), [waitForEmpty](../../MapRenderer/index.md#waitForEmpty\(\))`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### TextureViewMapRenderer

        ```
        public TextureViewMapRenderer(@NonNull android.content.Context context, @NonNull android.view.TextureView textureView, String localIdeographFontFamily, boolean translucentSurface)
        ```

        Create a [`MapRenderer`](../../MapRenderer/index.md) for the given `TextureView`

        -   **Parameters:** `context` - the current Context

-   ## Method Details

    -   ### onSurfaceCreated

        ```
        protected void onSurfaceCreated(javax.microedition.khronos.opengles.GL10 gl, javax.microedition.khronos.egl.EGLConfig config)
        ```

        Overridden to provide package access

        -   **Overrides:** `[onSurfaceCreated](../../MapRenderer/index.md#onSurfaceCreated\(javax.microedition.khronos.opengles.GL10,javax.microedition.khronos.egl.EGLConfig\))` in class `[MapRenderer](../../MapRenderer/index.md)`

    -   ### onSurfaceChanged

        ```
        protected void onSurfaceChanged(javax.microedition.khronos.opengles.GL10 gl, int width, int height)
        ```

        Overridden to provide package access

        -   **Overrides:** `[onSurfaceChanged](../../MapRenderer/index.md#onSurfaceChanged\(javax.microedition.khronos.opengles.GL10,int,int\))` in class `[MapRenderer](../../MapRenderer/index.md)`

    -   ### onSurfaceDestroyed

        ```
        protected void onSurfaceDestroyed()
        ```

        Overridden to provide package access

        -   **Overrides:** `[onSurfaceDestroyed](../../MapRenderer/index.md#onSurfaceDestroyed\(\))` in class `[MapRenderer](../../MapRenderer/index.md)`

    -   ### onDrawFrame

        ```
        protected void onDrawFrame(javax.microedition.khronos.opengles.GL10 gl)
        ```

        Overridden to provide package access

        -   **Overrides:** `[onDrawFrame](../../MapRenderer/index.md#onDrawFrame\(javax.microedition.khronos.opengles.GL10\))` in class `[MapRenderer](../../MapRenderer/index.md)`

    -   ### requestRender

        ```
        public void requestRender()
        ```

    -   ### queueEvent

        ```
        public void queueEvent(Runnable runnable)
        ```

    -   ### waitForEmpty

        ```
        public long waitForEmpty(long timeoutMillis)
        ```

    -   ### onStop

        ```
        public void onStop()
        ```

        -   **Overrides:** `[onStop](../../MapRenderer/index.md#onStop\(\))` in class `[MapRenderer](../../MapRenderer/index.md)`

    -   ### onStart

        ```
        public void onStart()
        ```

        -   **Overrides:** `[onStart](../../MapRenderer/index.md#onStart\(\))` in class `[MapRenderer](../../MapRenderer/index.md)`

    -   ### onDestroy

        ```
        public void onDestroy()
        ```

        -   **Overrides:** `[onDestroy](../../MapRenderer/index.md#onDestroy\(\))` in class `[MapRenderer](../../MapRenderer/index.md)`

    -   ### isTranslucentSurface

        ```
        public boolean isTranslucentSurface()
        ```

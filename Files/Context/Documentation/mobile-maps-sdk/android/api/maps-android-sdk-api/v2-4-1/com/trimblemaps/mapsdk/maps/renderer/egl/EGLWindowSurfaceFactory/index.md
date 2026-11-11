---
title: "Class EGLWindowSurfaceFactory"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/renderer/egl/EGLWindowSurfaceFactory.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:32.641Z"
---
Package [com.trimblemaps.mapsdk.maps.renderer.egl](../package-summary/index.md)

# Class EGLWindowSurfaceFactory

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.maps.renderer.egl.EGLWindowSurfaceFactory

-   **All Implemented Interfaces:** `android.opengl.GLSurfaceView.EGLWindowSurfaceFactory`

* * *

public class EGLWindowSurfaceFactory extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") implements android.opengl.GLSurfaceView.EGLWindowSurfaceFactory

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[EGLWindowSurfaceFactory](./index.md#%3Cinit%3E\(\))()` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `javax.microedition.khronos.egl.EGLSurface` | `[createWindowSurface](./index.md#createWindowSurface\(javax.microedition.khronos.egl.EGL10,javax.microedition.khronos.egl.EGLDisplay,javax.microedition.khronos.egl.EGLConfig,java.lang.Object\))(javax.microedition.khronos.egl.EGL10 egl, javax.microedition.khronos.egl.EGLDisplay display, javax.microedition.khronos.egl.EGLConfig config, [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") nativeWindow)` |   |
    | `void` | `[destroySurface](./index.md#destroySurface\(javax.microedition.khronos.egl.EGL10,javax.microedition.khronos.egl.EGLDisplay,javax.microedition.khronos.egl.EGLSurface\))(javax.microedition.khronos.egl.EGL10 egl, javax.microedition.khronos.egl.EGLDisplay display, javax.microedition.khronos.egl.EGLSurface surface)` |   |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### EGLWindowSurfaceFactory

        ```
        public EGLWindowSurfaceFactory()
        ```

-   ## Method Details

    -   ### createWindowSurface

        ```
        public javax.microedition.khronos.egl.EGLSurface createWindowSurface(@NonNull javax.microedition.khronos.egl.EGL10 egl, @Nullable javax.microedition.khronos.egl.EGLDisplay display, @Nullable javax.microedition.khronos.egl.EGLConfig config, @Nullable Object nativeWindow)
        ```

        -   **Specified by:** `createWindowSurface` in interface `android.opengl.GLSurfaceView.EGLWindowSurfaceFactory`

    -   ### destroySurface

        ```
        public void destroySurface(javax.microedition.khronos.egl.EGL10 egl, javax.microedition.khronos.egl.EGLDisplay display, javax.microedition.khronos.egl.EGLSurface surface)
        ```

        -   **Specified by:** `destroySurface` in interface `android.opengl.GLSurfaceView.EGLWindowSurfaceFactory`

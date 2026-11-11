---
title: "Class EGLConfigChooser"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/renderer/egl/EGLConfigChooser.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:30.955Z"
---
Package [com.trimblemaps.mapsdk.maps.renderer.egl](../package-summary/index.md)

# Class EGLConfigChooser

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.maps.renderer.egl.EGLConfigChooser

-   **All Implemented Interfaces:** `android.opengl.GLSurfaceView.EGLConfigChooser`

* * *

public class EGLConfigChooser extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") implements android.opengl.GLSurfaceView.EGLConfigChooser

Selects the right EGLConfig needed for \`mapbox-gl-native\`

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[EGLConfigChooser](./index.md#%3Cinit%3E\(\))()` |   |
    | `[EGLConfigChooser](./index.md#%3Cinit%3E\(boolean\))(boolean translucentSurface)` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `javax.microedition.khronos.egl.EGLConfig` | `[chooseConfig](./index.md#chooseConfig\(javax.microedition.khronos.egl.EGL10,javax.microedition.khronos.egl.EGLDisplay\))(javax.microedition.khronos.egl.EGL10 egl, javax.microedition.khronos.egl.EGLDisplay display)` |   |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### EGLConfigChooser

        ```
        public EGLConfigChooser()
        ```

    -   ### EGLConfigChooser

        ```
        public EGLConfigChooser(boolean translucentSurface)
        ```

-   ## Method Details

    -   ### chooseConfig

        ```
        public javax.microedition.khronos.egl.EGLConfig chooseConfig(@NonNull javax.microedition.khronos.egl.EGL10 egl, javax.microedition.khronos.egl.EGLDisplay display)
        ```

        -   **Specified by:** `chooseConfig` in interface `android.opengl.GLSurfaceView.EGLConfigChooser`

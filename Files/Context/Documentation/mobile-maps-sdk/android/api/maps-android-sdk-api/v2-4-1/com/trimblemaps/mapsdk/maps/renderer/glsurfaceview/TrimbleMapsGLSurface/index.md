---
title: "Class TrimbleMapsGLSurface"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/renderer/glsurfaceview/TrimbleMapsGLSurface.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:35.119Z"
---
Package [com.trimblemaps.mapsdk.maps.renderer.glsurfaceview](../package-summary/index.md)

# Class TrimbleMapsGLSurface

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.maps.renderer.glsurfaceview.TrimbleMapsGLSurface

* * *

public class TrimbleMapsGLSurface extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

`GLSurfaceView` extension that notifies a listener when the view is detached from window, which is the point of destruction of the GL thread.

-   ## Nested Class Summary

    Nested Classes

    | Modifier and Type | Class | Description |
    | --- | --- | --- |
    | `static interface`  | `[TrimbleMapsGLSurface.OnGLSurfaceViewDetachedListener](../TrimbleMapsGLSurface.OnGLSurfaceViewDetachedListener/index.md)` |
    Listener interface that notifies when a [`TrimbleMapsGLSurfaceView`](../TrimbleMapsGLSurfaceView/index.md) is detached from window.

     |

-   ## Field Summary

    Fields

    | Modifier and Type | Field | Description |
    | --- | --- | --- |
    | `com.trimblemaps.mapsdk.maps.renderer.glsurfaceview.TrimbleMapsGLSurface.GLThread` | `[glThread](./index.md#glThread)` |   |
    | `static android.view.Surface` | `[mSurface](./index.md#mSurface)` |   |

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[TrimbleMapsGLSurface](./index.md#%3Cinit%3E\(android.content.Context\))(android.content.Context context)` |
    Standard View constructor.

     |
    | `[TrimbleMapsGLSurface](./index.md#%3Cinit%3E\(android.content.Context,android.util.AttributeSet\))(android.content.Context context, android.util.AttributeSet attrs)` |

    Standard View constructor.

     |
    | `[TrimbleMapsGLSurface](./index.md#%3Cinit%3E\(android.content.Context,android.view.Surface\))(android.content.Context context, android.view.Surface surface)` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `protected void` | `[finalize](./index.md#finalize\(\))()` |   |
    | `boolean` | `[getPreserveEGLContextOnPause](./index.md#getPreserveEGLContextOnPause\(\))()` |   |
    | `int` | `[getRenderMode](./index.md#getRenderMode\(\))()` |
    Get the current rendering mode.

     |
    | `void` | `[onPause](./index.md#onPause\(\))()` |

    Pause the rendering thread, optionally tearing down the EGL context depending upon the value of [`setPreserveEGLContextOnPause(boolean)`](./index.md#setPreserveEGLContextOnPause\(boolean\)).

     |
    | `void` | `[onResume](./index.md#onResume\(\))()` |

    Resumes the rendering thread, re-creating the OpenGL context if necessary.

     |
    | `void` | `[queueEvent](./index.md#queueEvent\(java.lang.Runnable\))([Runnable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Runnable.html "class or interface in java.lang") r)` |

    Queue a runnable to be run on the GL rendering thread.

     |
    | `void` | `[requestRender](./index.md#requestRender\(\))()` |

    Request that the renderer render a frame.

     |
    | `void` | `[setDetachedListener](./index.md#setDetachedListener\(com.trimblemaps.mapsdk.maps.renderer.glsurfaceview.TrimbleMapsGLSurface.OnGLSurfaceViewDetachedListener\))([TrimbleMapsGLSurface.OnGLSurfaceViewDetachedListener](../TrimbleMapsGLSurface.OnGLSurfaceViewDetachedListener/index.md) detachedListener)` |

    Set a listener that gets notified when the view is detached from window.

     |
    | `void` | `[setEGLConfigChooser](./index.md#setEGLConfigChooser\(android.opengl.GLSurfaceView.EGLConfigChooser\))(android.opengl.GLSurfaceView.EGLConfigChooser configChooser)` |

    Install a custom EGLConfigChooser.

     |
    | `void` | `[setEGLContextFactory](./index.md#setEGLContextFactory\(android.opengl.GLSurfaceView.EGLContextFactory\))(android.opengl.GLSurfaceView.EGLContextFactory factory)` |

    Install a custom EGLContextFactory.

     |
    | `void` | `[setEGLWindowSurfaceFactory](./index.md#setEGLWindowSurfaceFactory\(android.opengl.GLSurfaceView.EGLWindowSurfaceFactory\))(android.opengl.GLSurfaceView.EGLWindowSurfaceFactory factory)` |

    Install a custom EGLWindowSurfaceFactory.

     |
    | `void` | `[setPreserveEGLContextOnPause](./index.md#setPreserveEGLContextOnPause\(boolean\))(boolean preserveOnPause)` |

    Control whether the EGL context is preserved when the GLSurfaceView is paused and resumed.

     |
    | `void` | `[setRenderer](./index.md#setRenderer\(android.opengl.GLSurfaceView.Renderer\))(android.opengl.GLSurfaceView.Renderer renderer)` |

    Set the renderer associated with this view.

     |
    | `void` | `[setRenderMode](./index.md#setRenderMode\(int\))(int renderMode)` |

    Set the rendering mode.

     |
    | `void` | `[surfaceChanged](./index.md#surfaceChanged\(int,int\))(int w, int h)` |   |
    | `void` | `[surfaceChanged](./index.md#surfaceChanged\(android.view.SurfaceHolder,int,int,int\))(android.view.SurfaceHolder holder, int format, int w, int h)` |

    This method is part of the SurfaceHolder.Callback interface, and is not normally called or subclassed by clients of GLSurfaceView.

     |
    | `void` | `[surfaceCreated](./index.md#surfaceCreated\(\))()` |   |
    | `void` | `[surfaceCreated](./index.md#surfaceCreated\(android.view.SurfaceHolder\))(android.view.SurfaceHolder holder)` |

    This method is part of the SurfaceHolder.Callback interface, and is not normally called or subclassed by clients of GLSurfaceView.

     |
    | `void` | `[surfaceDestroyed](./index.md#surfaceDestroyed\(android.view.SurfaceHolder\))(android.view.SurfaceHolder holder)` |

    This method is part of the SurfaceHolder.Callback interface, and is not normally called or subclassed by clients of GLSurfaceView.

     |
    | `void` | `[surfaceRedrawNeededAsync](./index.md#surfaceRedrawNeededAsync\(android.view.SurfaceHolder,java.lang.Runnable\))(android.view.SurfaceHolder holder, [Runnable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Runnable.html "class or interface in java.lang") finishDrawing)` |   |
    | `long` | `[waitForEmpty](./index.md#waitForEmpty\(long\))(long timeoutMillis)` |

    Wait for the queue to become empty

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details

    -   ### glThread

        ```
        public com.trimblemaps.mapsdk.maps.renderer.glsurfaceview.TrimbleMapsGLSurface.GLThread glThread
        ```

    -   ### mSurface

        ```
        public static android.view.Surface mSurface
        ```

-   ## Constructor Details

    -   ### TrimbleMapsGLSurface

        ```
        public TrimbleMapsGLSurface(android.content.Context context)
        ```

        Standard View constructor. In order to render something, you must call [`setRenderer(android.opengl.GLSurfaceView.Renderer)`](./index.md#setRenderer\(android.opengl.GLSurfaceView.Renderer\)) to register a renderer.

    -   ### TrimbleMapsGLSurface

        ```
        public TrimbleMapsGLSurface(android.content.Context context, android.view.Surface surface)
        ```

    -   ### TrimbleMapsGLSurface

        ```
        public TrimbleMapsGLSurface(android.content.Context context, android.util.AttributeSet attrs)
        ```

        Standard View constructor. In order to render something, you must call [`setRenderer(android.opengl.GLSurfaceView.Renderer)`](./index.md#setRenderer\(android.opengl.GLSurfaceView.Renderer\)) to register a renderer.

-   ## Method Details

    -   ### finalize

        ```
        protected void finalize() throws Throwable
        ```

        -   **Overrides:** `[finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`
        -   **Throws:** `[Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang")`

    -   ### setDetachedListener

        ```
        public void setDetachedListener(@NonNull TrimbleMapsGLSurface.OnGLSurfaceViewDetachedListener detachedListener)
        ```

        Set a listener that gets notified when the view is detached from window.

        -   **Parameters:** `detachedListener` - listener

    -   ### setPreserveEGLContextOnPause

        ```
        public void setPreserveEGLContextOnPause(boolean preserveOnPause)
        ```

        Control whether the EGL context is preserved when the GLSurfaceView is paused and resumed.

        If set to true, then the EGL context may be preserved when the GLSurfaceView is paused.

        Prior to API level 11, whether the EGL context is actually preserved or not depends upon whether the Android device can support an arbitrary number of EGL contexts or not. Devices that can only support a limited number of EGL contexts must release the EGL context in order to allow multiple applications to share the GPU.

        If set to false, the EGL context will be released when the GLSurfaceView is paused, and recreated when the GLSurfaceView is resumed.

        The default is false.

        -   **Parameters:** `preserveOnPause` - preserve the EGL context when paused

    -   ### getPreserveEGLContextOnPause

        ```
        public boolean getPreserveEGLContextOnPause()
        ```

        -   **Returns:** true if the EGL context will be preserved when paused

    -   ### setRenderer

        ```
        public void setRenderer(android.opengl.GLSurfaceView.Renderer renderer)
        ```

        Set the renderer associated with this view. Also starts the thread that will call the renderer, which in turn causes the rendering to start.

        This method should be called once and only once in the life-cycle of a GLSurfaceView.

        The following GLSurfaceView methods can only be called *before* setRenderer is called:

        -   [`setEGLConfigChooser(GLSurfaceView.EGLConfigChooser)`](./index.md#setEGLConfigChooser\(android.opengl.GLSurfaceView.EGLConfigChooser\))

        The following GLSurfaceView methods can only be called *after* setRenderer is called:

        -   [`getRenderMode()`](./index.md#getRenderMode\(\))
        -   [`onPause()`](./index.md#onPause\(\))
        -   [`onResume()`](./index.md#onResume\(\))
        -   [`queueEvent(Runnable)`](./index.md#queueEvent\(java.lang.Runnable\))
        -   [`requestRender()`](./index.md#requestRender\(\))
        -   [`setRenderMode(int)`](./index.md#setRenderMode\(int\))

        -   **Parameters:** `renderer` - the renderer to use to perform OpenGL drawing.

    -   ### setEGLContextFactory

        ```
        public void setEGLContextFactory(android.opengl.GLSurfaceView.EGLContextFactory factory)
        ```

        Install a custom EGLContextFactory.

        If this method is called, it must be called before [`setRenderer(GLSurfaceView.Renderer)`](./index.md#setRenderer\(android.opengl.GLSurfaceView.Renderer\)) is called.

    -   ### setEGLWindowSurfaceFactory

        ```
        public void setEGLWindowSurfaceFactory(android.opengl.GLSurfaceView.EGLWindowSurfaceFactory factory)
        ```

        Install a custom EGLWindowSurfaceFactory.

        If this method is called, it must be called before [`setRenderer(GLSurfaceView.Renderer)`](./index.md#setRenderer\(android.opengl.GLSurfaceView.Renderer\)) is called.

    -   ### setEGLConfigChooser

        ```
        public void setEGLConfigChooser(android.opengl.GLSurfaceView.EGLConfigChooser configChooser)
        ```

        Install a custom EGLConfigChooser.

        If this method is called, it must be called before [`setRenderer(GLSurfaceView.Renderer)`](./index.md#setRenderer\(android.opengl.GLSurfaceView.Renderer\)) is called.

    -   ### setRenderMode

        ```
        public void setRenderMode(int renderMode)
        ```

        Set the rendering mode. When renderMode is RENDERMODE\_CONTINUOUSLY, the renderer is called repeatedly to re-render the scene. When renderMode is RENDERMODE\_WHEN\_DIRTY, the renderer only rendered when the surface is created, or when [`requestRender()`](./index.md#requestRender\(\)) is called. Defaults to RENDERMODE\_CONTINUOUSLY.

        Using RENDERMODE\_WHEN\_DIRTY can improve battery life and overall system performance by allowing the GPU and CPU to idle when the view does not need to be updated.

        This method can only be called after [`setRenderer(GLSurfaceView.Renderer)`](./index.md#setRenderer\(android.opengl.GLSurfaceView.Renderer\))

        -   **Parameters:** `renderMode` - one of the RENDERMODE\_X constants

    -   ### getRenderMode

        ```
        public int getRenderMode()
        ```

        Get the current rendering mode. May be called from any thread. Must not be called before a renderer has been set.

        -   **Returns:** the current rendering mode.

    -   ### requestRender

        ```
        public void requestRender()
        ```

        Request that the renderer render a frame. This method is typically used when the render mode has been set to RENDERMODE\_WHEN\_DIRTY, so that frames are only rendered on demand. May be called from any thread. Must not be called before a renderer has been set.

    -   ### surfaceCreated

        ```
        public void surfaceCreated(android.view.SurfaceHolder holder)
        ```

        This method is part of the SurfaceHolder.Callback interface, and is not normally called or subclassed by clients of GLSurfaceView.

    -   ### surfaceCreated

        ```
        public void surfaceCreated()
        ```

    -   ### surfaceDestroyed

        ```
        public void surfaceDestroyed(android.view.SurfaceHolder holder)
        ```

        This method is part of the SurfaceHolder.Callback interface, and is not normally called or subclassed by clients of GLSurfaceView.

    -   ### surfaceChanged

        ```
        public void surfaceChanged(android.view.SurfaceHolder holder, int format, int w, int h)
        ```

        This method is part of the SurfaceHolder.Callback interface, and is not normally called or subclassed by clients of GLSurfaceView.

    -   ### surfaceChanged

        ```
        public void surfaceChanged(int w, int h)
        ```

    -   ### surfaceRedrawNeededAsync

        ```
        public void surfaceRedrawNeededAsync(android.view.SurfaceHolder holder, Runnable finishDrawing)
        ```

    -   ### onPause

        ```
        public void onPause()
        ```

        Pause the rendering thread, optionally tearing down the EGL context depending upon the value of [`setPreserveEGLContextOnPause(boolean)`](./index.md#setPreserveEGLContextOnPause\(boolean\)).

        Must not be called before a renderer has been set.

    -   ### onResume

        ```
        public void onResume()
        ```

        Resumes the rendering thread, re-creating the OpenGL context if necessary. It is the counterpart to [`onPause()`](./index.md#onPause\(\)).

        Must not be called before a renderer has been set.

    -   ### queueEvent

        ```
        public void queueEvent(Runnable r)
        ```

        Queue a runnable to be run on the GL rendering thread. This can be used to communicate with the Renderer on the rendering thread. Must not be called before a renderer has been set.

        -   **Parameters:** `r` - the runnable to be run on the GL rendering thread.

    -   ### waitForEmpty

        ```
        public long waitForEmpty(long timeoutMillis)
        ```

        Wait for the queue to become empty

        -   **Parameters:** `timeoutMillis` - Timeout in milliseconds
        -   **Returns:** Number of queue items remaining

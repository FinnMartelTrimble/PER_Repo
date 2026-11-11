---
title: "Class InfoWindow"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/annotations/InfoWindow.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:01.366Z"
---
Package [com.trimblemaps.mapsdk.annotations](../package-summary/index.md)

# Class InfoWindow

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.annotations.InfoWindow

* * *

[@Deprecated](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Deprecated.html "class or interface in java.lang") public class InfoWindow extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Deprecated.

Use TrimbleMaps Annotation Plugin instead

`InfoWindow` is a tooltip shown when a [`Marker`](../Marker/index.md) is tapped. Only one info window is displayed at a time. When the user clicks on a marker, the currently open info window will be closed and the new info window will be displayed. If the user clicks the same marker while its info window is currently open, the info window will be closed.

The info window is drawn oriented against the device's screen, centered above its associated marker by default. The default info window contains the title in bold and snippet text below the title. While either the title and snippet are optional, at least one is required to open the info window.

-   ## Field Summary

    Fields

    | Modifier and Type | Field | Description |
    | --- | --- | --- |
    | `protected [WeakReference](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/ref/WeakReference.html "class or interface in java.lang.ref")<android.view.View>` | `[view](./index.md#view)` |
    Deprecated.

      |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `android.view.View` | `[getView](./index.md#getView\(\))()` |
    Deprecated.

    Retrieve this [`InfoWindow`](./index.md)'s current view being used.

     |
    | `void` | `[update](./index.md#update\(\))()` |

    Deprecated.

    Will result in getting this [`InfoWindow`](./index.md) and updating the view being displayed.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details

    -   ### view

        ```
        protected WeakReference<android.view.View> view
        ```

        Deprecated.

-   ## Method Details

    -   ### update

        ```
        public void update()
        ```

        Deprecated.

        Will result in getting this [`InfoWindow`](./index.md) and updating the view being displayed.

    -   ### getView

        ```
        @Nullable public android.view.View getView()
        ```

        Deprecated.

        Retrieve this [`InfoWindow`](./index.md)'s current view being used.

        -   **Returns:** This [`InfoWindow`](./index.md)'s current View.

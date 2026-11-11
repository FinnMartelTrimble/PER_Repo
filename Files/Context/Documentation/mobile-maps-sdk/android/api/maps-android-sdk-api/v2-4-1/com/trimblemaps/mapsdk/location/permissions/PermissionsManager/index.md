---
title: "Class PermissionsManager"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/location/permissions/PermissionsManager.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:36.745Z"
---
Package [com.trimblemaps.mapsdk.location.permissions](../package-summary/index.md)

# Class PermissionsManager

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.location.permissions.PermissionsManager

* * *

public class PermissionsManager extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Helps request permissions at runtime.

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[PermissionsManager](./index.md#%3Cinit%3E\(com.trimblemaps.mapsdk.location.permissions.PermissionsListener\))([PermissionsListener](../PermissionsListener/index.md) listener)` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `static boolean` | `[areLocationPermissionsGranted](./index.md#areLocationPermissionsGranted\(android.content.Context\))(android.content.Context context)` |   |
    | `static boolean` | `[areRuntimePermissionsRequired](./index.md#areRuntimePermissionsRequired\(\))()` |   |
    | `[PermissionsListener](../PermissionsListener/index.md)` | `[getListener](./index.md#getListener\(\))()` |   |
    | `static boolean` | `[isBackgroundLocationPermissionGranted](./index.md#isBackgroundLocationPermissionGranted\(android.content.Context\))(android.content.Context context)` |   |
    | `void` | `[onRequestPermissionsResult](./index.md#onRequestPermissionsResult\(int,java.lang.String%5B%5D,int%5B%5D\))(int requestCode, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[] permissions, int[] grantResults)` |
    You should call this method from your activity onRequestPermissionsResult.

     |
    | `void` | `[requestLocationPermissions](./index.md#requestLocationPermissions\(android.app.Activity\))(android.app.Activity activity)` |   |
    | `void` | `[setListener](./index.md#setListener\(com.trimblemaps.mapsdk.location.permissions.PermissionsListener\))([PermissionsListener](../PermissionsListener/index.md) listener)` |   |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### PermissionsManager

        ```
        public PermissionsManager(PermissionsListener listener)
        ```

-   ## Method Details

    -   ### getListener

        ```
        public PermissionsListener getListener()
        ```

    -   ### setListener

        ```
        public void setListener(PermissionsListener listener)
        ```

    -   ### isBackgroundLocationPermissionGranted

        ```
        public static boolean isBackgroundLocationPermissionGranted(android.content.Context context)
        ```

    -   ### areLocationPermissionsGranted

        ```
        public static boolean areLocationPermissionsGranted(android.content.Context context)
        ```

    -   ### areRuntimePermissionsRequired

        ```
        public static boolean areRuntimePermissionsRequired()
        ```

    -   ### requestLocationPermissions

        ```
        public void requestLocationPermissions(android.app.Activity activity)
        ```

    -   ### onRequestPermissionsResult

        ```
        public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults)
        ```

        You should call this method from your activity onRequestPermissionsResult.

        -   **Parameters:** `requestCode` - The request code passed in requestPermissions(android.app.Activity, String\[\], int)

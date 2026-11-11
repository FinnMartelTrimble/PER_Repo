---
title: "Class AttributionDialogManager"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/AttributionDialogManager.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:40.496Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Class AttributionDialogManager

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.maps.AttributionDialogManager

-   **All Implemented Interfaces:** `android.content.DialogInterface.OnClickListener`, `android.view.View.OnClickListener`

* * *

public class AttributionDialogManager extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") implements android.view.View.OnClickListener, android.content.DialogInterface.OnClickListener

Responsible for managing attribution interactions on the map.

When the user clicks the attribution icon, [`onClick(View)`](./index.md#onClick\(android.view.View\)) will be invoked. An attribution dialog will be shown to the user with contents based on the attributions found in the map style.

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[AttributionDialogManager](./index.md#%3Cinit%3E\(android.content.Context,com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))(android.content.Context context, [TrimbleMapsMap](../TrimbleMapsMap/index.md) trimbleMapsMap)` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onClick](./index.md#onClick\(android.content.DialogInterface,int\))(android.content.DialogInterface dialog, int which)` |   |
    | `void` | `[onClick](./index.md#onClick\(android.view.View\))(android.view.View view)` |   |
    | `void` | `[onStop](./index.md#onStop\(\))()` |   |
    | `protected void` | `[showAttributionDialog](./index.md#showAttributionDialog\(java.lang.String%5B%5D\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[] attributionTitles)` |   |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### AttributionDialogManager

        ```
        public AttributionDialogManager(@NonNull android.content.Context context, @NonNull TrimbleMapsMap trimbleMapsMap)
        ```

-   ## Method Details

    -   ### onClick

        ```
        public void onClick(@NonNull android.view.View view)
        ```

        -   **Specified by:** `onClick` in interface `android.view.View.OnClickListener`

    -   ### showAttributionDialog

        ```
        protected void showAttributionDialog(@NonNull String[] attributionTitles)
        ```

    -   ### onClick

        ```
        public void onClick(android.content.DialogInterface dialog, int which)
        ```

        -   **Specified by:** `onClick` in interface `android.content.DialogInterface.OnClickListener`

    -   ### onStop

        ```
        public void onStop()
        ```

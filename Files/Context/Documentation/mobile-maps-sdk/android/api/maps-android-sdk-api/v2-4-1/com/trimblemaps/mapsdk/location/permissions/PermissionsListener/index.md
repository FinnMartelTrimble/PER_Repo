---
title: "Interface PermissionsListener"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/location/permissions/PermissionsListener.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:36.402Z"
---
Package [com.trimblemaps.mapsdk.location.permissions](../package-summary/index.md)

# Interface PermissionsListener

* * *

public interface PermissionsListener

Callback used in PermissionsManager

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onExplanationNeeded](./index.md#onExplanationNeeded\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")> permissionsToExplain)` |   |
    | `void` | `[onPermissionResult](./index.md#onPermissionResult\(boolean\))(boolean granted)` |   |

-   ## Method Details

    -   ### onExplanationNeeded

        ```
        void onExplanationNeeded(List<String> permissionsToExplain)
        ```

    -   ### onPermissionResult

        ```
        void onPermissionResult(boolean granted)
        ```

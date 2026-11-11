---
title: "Interface MapFragment.OnMapViewReadyCallback"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/MapFragment.OnMapViewReadyCallback.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:44.569Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface MapFragment.OnMapViewReadyCallback

-   **Enclosing class:** [MapFragment](../MapFragment/index.md)

* * *

public static interface MapFragment.OnMapViewReadyCallback

Callback to be invoked when the map fragment has inflated its MapView.

To use this interface the context hosting the fragment must implement this interface. That instance will be set as part of Fragment#onAttach(Context context).

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onMapViewReady](./index.md#onMapViewReady\(com.trimblemaps.mapsdk.maps.MapView\))([MapView](../MapView/index.md) mapView)` |
    Called when the map has been created.

     |

-   ## Method Details

    -   ### onMapViewReady

        ```
        void onMapViewReady(MapView mapView)
        ```

        Called when the map has been created.

        -   **Parameters:** `mapView` - The created mapview

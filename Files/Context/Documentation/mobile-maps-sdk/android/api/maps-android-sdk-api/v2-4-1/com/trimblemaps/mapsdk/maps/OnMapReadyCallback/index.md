---
title: "Interface OnMapReadyCallback"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/OnMapReadyCallback.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:58.796Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Interface OnMapReadyCallback

-   **All Known Implementing Classes:** `[MapFragment](../MapFragment/index.md)`, `[SupportMapFragment](../SupportMapFragment/index.md)`

* * *

public interface OnMapReadyCallback

Interface definition for a callback to be invoked when the map is ready to be used.

Once an instance of this interface is set on a [`MapFragment`](../MapFragment/index.md) or [`MapView`](../MapView/index.md) object, the onMapReady(TrimbleMapsMap) method is triggered when the map is ready to be used and provides an instance of [`TrimbleMapsMap`](../TrimbleMapsMap/index.md).

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[onMapReady](./index.md#onMapReady\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))([TrimbleMapsMap](../TrimbleMapsMap/index.md) trimbleMapsMap)` |
    Called when the map is ready to be used.

     |

-   ## Method Details

    -   ### onMapReady

        ```
        void onMapReady(@NonNull TrimbleMapsMap trimbleMapsMap)
        ```

        Called when the map is ready to be used.

        -   **Parameters:** `trimbleMapsMap` - An instance of TrimbleMapsMap associated with the [`MapFragment`](../MapFragment/index.md) or [`MapView`](../MapView/index.md) that defines the callback.

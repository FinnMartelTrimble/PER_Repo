---
title: "Interface PlaceSelectionListener"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/com/trimblemaps/mapsdk/plugins/places/autocomplete/ui/PlaceSelectionListener.html"
fetched_at: "2026-11-04T00:02:04.525Z"
---

Package [com.trimblemaps.mapsdk.plugins.places.autocomplete.ui](./package-summary.md)

# Interface PlaceSelectionListener

**All Known Implementing Classes:**

`[PlaceAutocompleteActivity](./PlaceAutocompleteActivity.md "class in com.trimblemaps.mapsdk.plugins.places.autocomplete.ui")`, `[SearchFlowActivity](../../searchflow/ui/SearchFlowActivity.md "class in com.trimblemaps.mapsdk.plugins.places.searchflow.ui")`

* * *

public interface PlaceSelectionListener

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-summary)

    All MethodsInstance MethodsAbstract Methods

    Modifier and Type

    Method

    Description

    `void`

    `[onCancel](#onCancel\(\))()`

    `void`

    `[onPlaceSelected](#onPlaceSelected\(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation\))(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation location)`

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-detail)

    -   ### onPlaceSelected [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onPlaceSelected\(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation\))

        void onPlaceSelected(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation location)

    -   ### onCancel [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onCancel\(\))

        void onCancel()

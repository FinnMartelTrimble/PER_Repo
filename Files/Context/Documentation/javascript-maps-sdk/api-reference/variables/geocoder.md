---
title: "Geocoder"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/variables/geocoder/"
section: "api-reference"
api_category: "variables"
sdk_version: null
fetched_at: "2026-11-03T23:51:22.171Z"
---
# Geocoder

> `const` **Geocoder**: `object`

Geocoder

## Type declaration

### geocode()

> **geocode**: (`options`: `GeocodeOptions`) => [`Cancelable`](../type-aliases/cancelable.md)

Geocode

#### Example

```ts
var geocodeLocation = TrimbleMaps.Geocoder.geocode({
  address: {
      addr: '1 Independence Way',
      city: 'Princeton',
      state: 'NJ',
      zip: '08540',
      region: TrimbleMaps.Common.Region.NA
  },
  listSize: 1,
  success: function(response) {
      console.log(response);
  },
  failure: function(response) {
      console.log(response);
  }
});
```

#### Parameters

| Parameter | Type |
| --- | --- |
| `options` | `GeocodeOptions` |

#### Returns

[`Cancelable`](../type-aliases/cancelable.md)

### reverseGeocode()

> **reverseGeocode**: (`options`: `ReverseGeocodeOptions`) => [`Cancelable`](../type-aliases/cancelable.md)

Reverse Geocode

#### Example

```ts
var reverseGeocodeLocation = TrimbleMaps.Geocoder.reverseGeocode({
  lonLat: new TrimbleMaps.LngLat(-122.31693, 47.60784),
  region: TrimbleMaps.Common.Region.NA,
  success: function(response) {
      console.log(response);
  },
  failure: function(response) {
      console.log(response);
  }
});
```

#### Parameters

| Parameter | Type |
| --- | --- |
| `options` | `ReverseGeocodeOptions` |

#### Returns

[`Cancelable`](../type-aliases/cancelable.md)

---
title: "Places"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/variables/places/"
section: "api-reference"
api_category: "variables"
sdk_version: null
fetched_at: "2026-11-03T23:51:22.377Z"
---
# Places

> `const` **Places**: `object`

Places service

## Type declaration

### authenticate

> **authenticate**: `Object`

Gets authentication token for the API key.

#### Example

```ts
const authPromise = TrimbleMaps.Places.authenticate();
authPromise.then((resp) =\> {
  const token = JSON.parse(resp).token;
});
```

### getPlace

> **getPlace**: `Object`

Gets the standard information about a single place.

#### Param

PlaceOptions. Options

#### Param

string. Authentication token. Required.

#### Param

string. Place Id. Required.

#### Example

```ts
const placePromise = TrimbleMaps.Places.getPlace({
  token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9',
  placeId: '0xlM0l28x0LEiCiOPrHt-_WQ'
});
```

### getPlaceDetails

> **getPlaceDetails**: `Object`

Gets the full details about a single place.

#### Param

PlaceOptions. Options

#### Param

string. Authentication token. Required.

#### Param

string. Place Id. Required.

#### Example

```ts
const placeDetailsPromise = TrimbleMaps.Places.getPlaceDetails({
  token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9',
  placeId: '0xlM0l28x0LEiCiOPrHt-_WQ'
});
```

---
title: "DwellTimes"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/variables/dwelltimes/"
section: "api-reference"
api_category: "variables"
sdk_version: null
fetched_at: "2026-11-03T23:51:21.179Z"
---
# DwellTimes

> `const` **DwellTimes**: `object`

DwellTimes

## Type declaration

### getGlobalDwellTimes

> **getGlobalDwellTimes**: `Object`

Gets the dwell times about a single place.

#### Param

DwellTimesOptions

#### Param

string Authentication token.

#### Param

string Place Id. Required.

#### Example

```ts
const dwellTimesPromise = TrimbleMaps.DwellTimes.getGlobalDwellTimes({
  token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9',
  placeId: '0xlM0l28x0LEiCiOPrHt-_WQ'
});
```

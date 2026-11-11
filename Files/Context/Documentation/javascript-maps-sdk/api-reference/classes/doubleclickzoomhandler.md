---
title: "DoubleClickZoomHandler"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/doubleclickzoomhandler/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:37:02.561Z"
---
# DoubleClickZoomHandler

The `DoubleClickZoomHandler` allows the user to zoom the map at a point by double-clicking or double tapping.

## Methods

### disable()

> **disable**(): `void`

Disables the “double-click to zoom” interaction.

#### Returns

`void`

#### Example

```ts
map.doubleClickZoom.disable();
```

* * *

### enable()

> **enable**(): `void`

Enables the “double-click to zoom” interaction.

#### Returns

`void`

#### Example

```ts
map.doubleClickZoom.enable();
```

* * *

### isActive()

> **isActive**(): `boolean`

Returns a Boolean indicating whether the “double-click to zoom” interaction is active, i.e. currently being used.

#### Returns

`boolean`

`true` if the “double-click to zoom” interaction is active.

* * *

### isEnabled()

> **isEnabled**(): `boolean`

Returns a Boolean indicating whether the “double-click to zoom” interaction is enabled.

#### Returns

`boolean`

`true` if the “double-click to zoom” interaction is enabled.

---
title: "DragRotateHandler"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/dragrotatehandler/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:37:16.019Z"
---
# DragRotateHandler

The `DragRotateHandler` allows the user to rotate the map by clicking and dragging the cursor while holding the right mouse button or `ctrl` key.

## Methods

### disable()

> **disable**(): `void`

Disables the “drag to rotate” interaction.

#### Returns

`void`

#### Example

```ts
map.dragRotate.disable();
```

* * *

### enable()

> **enable**(): `void`

Enables the “drag to rotate” interaction.

#### Returns

`void`

#### Example

```ts
map.dragRotate.enable();
```

* * *

### isActive()

> **isActive**(): `boolean`

Returns a Boolean indicating whether the “drag to rotate” interaction is active, i.e. currently being used.

#### Returns

`boolean`

`true` if the “drag to rotate” interaction is active.

* * *

### isEnabled()

> **isEnabled**(): `boolean`

Returns a Boolean indicating whether the “drag to rotate” interaction is enabled.

#### Returns

`boolean`

`true` if the “drag to rotate” interaction is enabled.

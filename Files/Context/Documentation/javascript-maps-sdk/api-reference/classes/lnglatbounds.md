---
title: "LngLatBounds"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/lnglatbounds/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:39:00.902Z"
---
# LngLatBounds

A `LngLatBounds` object represents a geographical bounding box, defined by its southwest and northeast points in longitude and latitude.

If no arguments are provided to the constructor, a `null` bounding box is created.

Note that any Mapbox GL method that accepts a `LngLatBounds` object as an argument or option can also accept an `Array` of two [LngLatLike](../type-aliases/lnglatlike.md) constructs and will perform an implicit conversion. This flexible type is documented as [LngLatBoundsLike](../type-aliases/lnglatboundslike.md).

## Example

```ts
let sw = new LngLat(-73.9876, 40.7661);
let ne = new LngLat(-73.9397, 40.8002);
let llb = new LngLatBounds(sw, ne);
```

## Constructors

### new LngLatBounds()

> **new LngLatBounds**(`sw`?: \[`number`, `number`, `number`, `number`\] | [`LngLatLike`](../type-aliases/lnglatlike.md) | \[[`LngLatLike`](../type-aliases/lnglatlike.md), [`LngLatLike`](../type-aliases/lnglatlike.md)\], `ne`?: [`LngLatLike`](../type-aliases/lnglatlike.md)): [`LngLatBounds`](./lnglatbounds.md)

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `sw`? | \[`number`, `number`, `number`, `number`\] | [`LngLatLike`](../type-aliases/lnglatlike.md) | \[[`LngLatLike`](../type-aliases/lnglatlike.md), [`LngLatLike`](../type-aliases/lnglatlike.md)\] | The southwest corner of the bounding box. OR array of 4 numbers in the order of west, south, east, north OR array of 2 LngLatLike: \[sw,ne\] |
| `ne`? | [`LngLatLike`](../type-aliases/lnglatlike.md) | The northeast corner of the bounding box. |

#### Returns

[`LngLatBounds`](./lnglatbounds.md)

#### Example

OR

```ts
let llb = new LngLatBounds([-73.9876, 40.7661, -73.9397, 40.8002]);
```

OR

```ts
let llb = new LngLatBounds([sw, ne]);
```

## Methods

### contains()

> **contains**(`lnglat`: [`LngLatLike`](../type-aliases/lnglatlike.md)): `boolean`

Check if the point is within the bounding box.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `lnglat` | [`LngLatLike`](../type-aliases/lnglatlike.md) | geographic point to check against. |

#### Returns

`boolean`

`true` if the point is within the bounding box.

#### Example

```ts
let llb = new LngLatBounds(
  new LngLat(-73.9876, 40.7661),
  new LngLat(-73.9397, 40.8002)
);

let ll = new LngLat(-73.9567, 40.7789);

console.log(llb.contains(ll)); // = true
```

* * *

### extend()

> **extend**(`obj`: [`LngLatLike`](../type-aliases/lnglatlike.md) | [`LngLatBoundsLike`](../type-aliases/lnglatboundslike.md)): `this`

Extend the bounds to include a given LngLatLike or LngLatBoundsLike.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `obj` | [`LngLatLike`](../type-aliases/lnglatlike.md) | [`LngLatBoundsLike`](../type-aliases/lnglatboundslike.md) | object to extend to |

#### Returns

`this`

* * *

### getCenter()

> **getCenter**(): [`LngLat`](./lnglat.md)

Returns the geographical coordinate equidistant from the bounding box’s corners.

#### Returns

[`LngLat`](./lnglat.md)

The bounding box’s center.

#### Example

```ts
let llb = new LngLatBounds([-73.9876, 40.7661], [-73.9397, 40.8002]);
llb.getCenter(); // = LngLat {lng: -73.96365, lat: 40.78315}
```

* * *

### getEast()

> **getEast**(): `number`

Returns the east edge of the bounding box.

#### Returns

`number`

The east edge of the bounding box.

* * *

### getNorth()

> **getNorth**(): `number`

Returns the north edge of the bounding box.

#### Returns

`number`

The north edge of the bounding box.

* * *

### getNorthEast()

> **getNorthEast**(): [`LngLat`](./lnglat.md)

Returns the northeast corner of the bounding box.

#### Returns

[`LngLat`](./lnglat.md)

The northeast corner of the bounding box.

* * *

### getNorthWest()

> **getNorthWest**(): [`LngLat`](./lnglat.md)

Returns the northwest corner of the bounding box.

#### Returns

[`LngLat`](./lnglat.md)

The northwest corner of the bounding box.

* * *

### getSouth()

> **getSouth**(): `number`

Returns the south edge of the bounding box.

#### Returns

`number`

The south edge of the bounding box.

* * *

### getSouthEast()

> **getSouthEast**(): [`LngLat`](./lnglat.md)

Returns the southeast corner of the bounding box.

#### Returns

[`LngLat`](./lnglat.md)

The southeast corner of the bounding box.

* * *

### getSouthWest()

> **getSouthWest**(): [`LngLat`](./lnglat.md)

Returns the southwest corner of the bounding box.

#### Returns

[`LngLat`](./lnglat.md)

The southwest corner of the bounding box.

* * *

### getWest()

> **getWest**(): `number`

Returns the west edge of the bounding box.

#### Returns

`number`

The west edge of the bounding box.

* * *

### isEmpty()

> **isEmpty**(): `boolean`

Check if the bounding box is an empty/`null`\-type box.

#### Returns

`boolean`

True if bounds have been defined, otherwise false.

* * *

### setNorthEast()

> **setNorthEast**(`ne`: [`LngLatLike`](../type-aliases/lnglatlike.md)): `this`

Set the northeast corner of the bounding box

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `ne` | [`LngLatLike`](../type-aliases/lnglatlike.md) | a [LngLatLike](../type-aliases/lnglatlike.md) object describing the northeast corner of the bounding box. |

#### Returns

`this`

* * *

### setSouthWest()

> **setSouthWest**(`sw`: [`LngLatLike`](../type-aliases/lnglatlike.md)): `this`

Set the southwest corner of the bounding box

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `sw` | [`LngLatLike`](../type-aliases/lnglatlike.md) | a [LngLatLike](../type-aliases/lnglatlike.md) object describing the southwest corner of the bounding box. |

#### Returns

`this`

* * *

### toArray()

> **toArray**(): \[`number`, `number`\]\[\]

Returns the bounding box represented as an array.

#### Returns

\[`number`, `number`\]\[\]

The bounding box represented as an array, consisting of the southwest and northeast coordinates of the bounding represented as arrays of numbers.

#### Example

```ts
let llb = new LngLatBounds([-73.9876, 40.7661], [-73.9397, 40.8002]);
llb.toArray(); // = [[-73.9876, 40.7661], [-73.9397, 40.8002]]
```

* * *

### toString()

> **toString**(): `string`

Return the bounding box represented as a string.

#### Returns

`string`

The bounding box represents as a string of the format `'LngLatBounds(LngLat(lng, lat), LngLat(lng, lat))'`.

#### Example

```ts
let llb = new LngLatBounds([-73.9876, 40.7661], [-73.9397, 40.8002]);
llb.toString(); // = "LngLatBounds(LngLat(-73.9876, 40.7661), LngLat(-73.9397, 40.8002))"
```

* * *

### convert()

> `static` **convert**(`input`: [`LngLatBoundsLike`](../type-aliases/lnglatboundslike.md)): [`LngLatBounds`](./lnglatbounds.md)

Converts an array to a `LngLatBounds` object.

If a `LngLatBounds` object is passed in, the function returns it unchanged.

Internally, the function calls `LngLat#convert` to convert arrays to `LngLat` values.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `input` | [`LngLatBoundsLike`](../type-aliases/lnglatboundslike.md) | An array of two coordinates to convert, or a `LngLatBounds` object to return. |

#### Returns

[`LngLatBounds`](./lnglatbounds.md)

A new `LngLatBounds` object, if a conversion occurred, or the original `LngLatBounds` object.

#### Example

```ts
let arr = [[-73.9876, 40.7661], [-73.9397, 40.8002]];
let llb = LngLatBounds.convert(arr); // = LngLatBounds {_sw: LngLat {lng: -73.9876, lat: 40.7661}, _ne: LngLat {lng: -73.9397, lat: 40.8002}}
```

* * *

### fromLngLat()

> `static` **fromLngLat**(`center`: [`LngLat`](./lnglat.md), `radius`: `number`): [`LngLatBounds`](./lnglatbounds.md)

Returns a `LngLatBounds` from the coordinates extended by a given `radius`. The returned `LngLatBounds` completely contains the `radius`.

#### Parameters

| Parameter | Type | Default value | Description |
| --- | --- | --- | --- |
| `center` | [`LngLat`](./lnglat.md) | `undefined` | center coordinates of the new bounds. |
| `radius` | `number` | `0` | Distance in meters from the coordinates to extend the bounds. |

#### Returns

[`LngLatBounds`](./lnglatbounds.md)

A new `LngLatBounds` object representing the coordinates extended by the `radius`.

#### Example

```ts
let center = new LngLat(-73.9749, 40.7736);
LngLatBounds.fromLngLat(100).toArray(); // = [[-73.97501862141328, 40.77351016847229], [-73.97478137858673, 40.77368983152771]]
```

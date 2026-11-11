---
title: "Map"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/map/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:39:16.792Z"
---
# Map

The `Map` object represents the map on your page. It exposes methods and properties that enable you to programmatically change the map, and fires events as users interact with it.

You create a `Map` by specifying a `container` and other options, see [MapOptions](../type-aliases/mapoptions.md) for the full list. Then TrimbleMaps JS initializes the map on the page and returns your `Map` object.

## Example

```ts
let map = new TrimbleMaps.Map({
  container: 'map',
  center: [-122.420679, 37.772537],
  zoom: 13,
  style: style_object,
  hash: true,
  transformRequest: (url, resourceType)=> {
    if(resourceType === 'Source' && url.startsWith('http://myHost')) {
      return {
       url: url.replace('http', 'https'),
       headers: { 'my-custom-header': true},
       credentials: 'include'  // Include cookies for cross-origin requests
     }
    }
  }
});
```

## See

[Display a map](https://developer.trimblemaps.com/maps-sdk/examples/simple-map/)

## Extends

-   `Camera`

## Accessors

### repaint

> `get` **repaint**(): `boolean`

Gets and sets a Boolean indicating whether the map will continuously repaint. This information is useful for analyzing performance.

#### Returns

`boolean`

* * *

### showCollisionBoxes

> `get` **showCollisionBoxes**(): `boolean`

Gets and sets a Boolean indicating whether the map will render boxes around all symbols in the data source, revealing which symbols were rendered or which were hidden due to collisions. This information is useful for debugging.

#### Returns

`boolean`

* * *

### showOverdrawInspector

> `get` **showOverdrawInspector**(): `boolean`

Gets and sets a Boolean indicating whether the map should color-code each fragment to show how many times it has been shaded. White fragments have been shaded 8 or more times. Black fragments have been shaded 0 times. This information is useful for debugging.

#### Returns

`boolean`

* * *

### showPadding

> `get` **showPadding**(): `boolean`

Gets and sets a Boolean indicating whether the map will visualize the padding offsets.

#### Returns

`boolean`

* * *

### showTileBoundaries

> `get` **showTileBoundaries**(): `boolean`

Gets and sets a Boolean indicating whether the map will render an outline around each tile and the tile ID. These tile boundaries are useful for debugging.

The uncompressed file size of the first vector source is drawn in the top left corner of each tile, next to the tile ID.

#### Example

```ts
map.showTileBoundaries = true;
```

#### Returns

`boolean`

* * *

### version

> `get` **version**(): `string`

Returns the package version of the library

#### Returns

`string`

Package version of the library

## Events

### off()

#### off(type, layer, listener)

> **off**<`T`\>(`type`: `T`, `layer`: `string`, `listener`: (`ev`: [`MapLayerEventType`](../type-aliases/maplayereventtype.md)\[`T`\] & `Object`) => `void`): `this`

Removes an event listener for events previously added with `Map#on`.

##### Type Parameters

| Type Parameter |
| --- |
| `T` *extends* keyof [`MapLayerEventType`](../type-aliases/maplayereventtype.md) |

##### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `T` | The event type previously used to install the listener. |
| `layer` | `string` | The layer ID or listener previously used to install the listener. |
| `listener` | (`ev`: [`MapLayerEventType`](../type-aliases/maplayereventtype.md)\[`T`\] & `Object`) => `void` | The function previously installed as a listener. |

##### Returns

`this`

##### Overrides

`Camera.off`

#### off(type, listener)

> **off**<`T`\>(`type`: `T`, `listener`: (`ev`: [`MapEventType`](../type-aliases/mapeventtype.md)\[`T`\] & `Object`) => `void`): `this`

Overload of the `off` method that allows to listen to events without specifying a layer.

##### Type Parameters

| Type Parameter |
| --- |
| `T` *extends* keyof [`MapEventType`](../type-aliases/mapeventtype.md) |

##### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `T` | The type of the event. |
| `listener` | (`ev`: [`MapEventType`](../type-aliases/mapeventtype.md)\[`T`\] & `Object`) => `void` | The function previously installed as a listener. |

##### Returns

`this`

##### Overrides

`Camera.off`

#### off(type, listener)

> **off**(`type`: `string`, `listener`: [`Listener`](../type-aliases/listener.md)): `this`

Overload of the `off` method that allows to listen to events without specifying a layer.

##### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The type of the event. |
| `listener` | [`Listener`](../type-aliases/listener.md) | The function previously installed as a listener. |

##### Returns

`this`

##### Overrides

`Camera.off`

* * *

### on()

#### on(type, layer, listener)

> **on**<`T`\>(`type`: `T`, `layer`: `string`, `listener`: (`ev`: [`MapLayerEventType`](../type-aliases/maplayereventtype.md)\[`T`\] & `Object`) => `void`): [`Map`](./map.md)

Adds a listener for events of a specified type, optionally limited to features in a specified style layer. See [MapEventType](../type-aliases/mapeventtype.md) and [MapLayerEventType](../type-aliases/maplayereventtype.md) for a full list of events and their description.

| Event | Compatible with `layerId` |
| --- | --- |
| `mousedown` | yes |
| `mouseup` | yes |
| `mouseover` | yes |
| `mouseout` | yes |
| `mousemove` | yes |
| `mouseenter` | yes (required) |
| `mouseleave` | yes (required) |
| `click` | yes |
| `dblclick` | yes |
| `contextmenu` | yes |
| `touchstart` | yes |
| `touchend` | yes |
| `touchcancel` | yes |
| `wheel` |  |
| `resize` |  |
| `remove` |  |
| `touchmove` |  |
| `movestart` |  |
| `move` |  |
| `moveend` |  |
| `dragstart` |  |
| `drag` |  |
| `dragend` |  |
| `zoomstart` |  |
| `zoom` |  |
| `zoomend` |  |
| `rotatestart` |  |
| `rotate` |  |
| `rotateend` |  |
| `pitchstart` |  |
| `pitch` |  |
| `pitchend` |  |
| `boxzoomstart` |  |
| `boxzoomend` |  |
| `boxzoomcancel` |  |
| `webglcontextlost` |  |
| `webglcontextrestored` |  |
| `load` |  |
| `render` |  |
| `idle` |  |
| `error` |  |
| `data` |  |
| `styledata` |  |
| `sourcedata` |  |
| `dataloading` |  |
| `styledataloading` |  |
| `sourcedataloading` |  |
| `styleimagemissing` |  |
| `dataabort` |  |
| `sourcedataabort` |  |

##### Type Parameters

| Type Parameter |
| --- |
| `T` *extends* keyof [`MapLayerEventType`](../type-aliases/maplayereventtype.md) |

##### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `T` | The event type to listen for. Events compatible with the optional `layerId` parameter are triggered when the cursor enters a visible portion of the specified layer from outside that layer or outside the map canvas. |
| `layer` | `string` | The ID of a style layer or a listener if no ID is provided. Event will only be triggered if its location is within a visible feature in this layer. The event will have a `features` property containing an array of the matching features. If `layer` is not supplied, the event will not have a `features` property. Please note that many event types are not compatible with the optional `layer` parameter. |
| `listener` | (`ev`: [`MapLayerEventType`](../type-aliases/maplayereventtype.md)\[`T`\] & `Object`) => `void` | The function to be called when the event is fired. |

##### Returns

[`Map`](./map.md)

##### Overrides

`Camera.on`

##### Examples

```ts
// Set an event listener that will fire
// when the map has finished loading
map.on('load', () => {
  // Once the map has finished loading,
  // add a new layer
  map.addLayer({
    id: 'points-of-interest',
    source: {
      type: 'vector',
      url: '/maps-sdk/style-spec/'
    },
    'source-layer': 'poi_label',
    type: 'circle',
    paint: {
      // TrimbleMaps Style Specification paint properties
    },
    layout: {
      // TrimbleMaps Style Specification layout properties
    }
  });
});
```

```ts
// Set an event listener that will fire
// when a feature on the countries layer of the map is clicked
map.on('click', 'countries', (e) => {
  new Popup()
    .setLngLat(e.lngLat)
    .setHTML(`Country name: ${e.features[0].properties.name}`)
    .addTo(map);
});
```

##### See

-   [Display popup on click](../../examples/pages/marker-and-popup/index.md)
-   [Create a draggable marker](https://developer.trimblemaps.com/maps-sdk/examples/draggable-marker/)

#### on(type, listener)

> **on**<`T`\>(`type`: `T`, `listener`: (`ev`: [`MapEventType`](../type-aliases/mapeventtype.md)\[`T`\] & `Object`) => `void`): `this`

Overload of the `on` method that allows to listen to events without specifying a layer.

##### Type Parameters

| Type Parameter |
| --- |
| `T` *extends* keyof [`MapEventType`](../type-aliases/mapeventtype.md) |

##### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `T` | The type of the event. |
| `listener` | (`ev`: [`MapEventType`](../type-aliases/mapeventtype.md)\[`T`\] & `Object`) => `void` | The listener callback. |

##### Returns

`this`

##### Overrides

`Camera.on`

#### on(type, listener)

> **on**(`type`: `string`, `listener`: [`Listener`](../type-aliases/listener.md)): `this`

Overload of the `on` method that allows to listen to events without specifying a layer.

##### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The type of the event. |
| `listener` | [`Listener`](../type-aliases/listener.md) | The listener callback. |

##### Returns

`this`

##### Overrides

`Camera.on`

* * *

### once()

#### once(type, layer, listener)

> **once**<`T`\>(`type`: `T`, `layer`: `string`, `listener`?: (`ev`: [`MapLayerEventType`](../type-aliases/maplayereventtype.md)\[`T`\] & `Object`) => `void`): [`Map`](./map.md) | `Promise`<[`MapLayerEventType`](../type-aliases/maplayereventtype.md)\[`T`\] & `Object`\>

Adds a listener that will be called only once to a specified event type, optionally limited to features in a specified style layer.

##### Type Parameters

| Type Parameter |
| --- |
| `T` *extends* keyof [`MapLayerEventType`](../type-aliases/maplayereventtype.md) |

##### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `T` | The event type to listen for; one of `'mousedown'`, `'mouseup'`, `'click'`, `'dblclick'`, `'mousemove'`, `'mouseenter'`, `'mouseleave'`, `'mouseover'`, `'mouseout'`, `'contextmenu'`, `'touchstart'`, `'touchend'`, or `'touchcancel'`. `mouseenter` and `mouseover` events are triggered when the cursor enters a visible portion of the specified layer from outside that layer or outside the map canvas. `mouseleave` and `mouseout` events are triggered when the cursor leaves a visible portion of the specified layer, or leaves the map canvas. |
| `layer` | `string` | The ID of a style layer or a listener if no ID is provided. Only events whose location is within a visible feature in this layer will trigger the listener. The event will have a `features` property containing an array of the matching features. |
| `listener`? | (`ev`: [`MapLayerEventType`](../type-aliases/maplayereventtype.md)\[`T`\] & `Object`) => `void` | The function to be called when the event is fired. |

##### Returns

[`Map`](./map.md) | `Promise`<[`MapLayerEventType`](../type-aliases/maplayereventtype.md)\[`T`\] & `Object`\>

`this` if listener is provided, promise otherwise to allow easier usage of async/await

##### Overrides

`Camera.once`

#### once(type, listener)

> **once**<`T`\>(`type`: `T`, `listener`?: (`ev`: [`MapEventType`](../type-aliases/mapeventtype.md)\[`T`\] & `Object`) => `void`): `Promise`<`any`\> | [`Map`](./map.md)

Overload of the `once` method that allows to listen to events without specifying a layer.

##### Type Parameters

| Type Parameter |
| --- |
| `T` *extends* keyof [`MapEventType`](../type-aliases/mapeventtype.md) |

##### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `T` | The type of the event. |
| `listener`? | (`ev`: [`MapEventType`](../type-aliases/mapeventtype.md)\[`T`\] & `Object`) => `void` | The listener callback. |

##### Returns

`Promise`<`any`\> | [`Map`](./map.md)

##### Overrides

`Camera.once`

#### once(type, listener)

> **once**(`type`: `string`, `listener`?: [`Listener`](../type-aliases/listener.md)): `Promise`<`any`\> | [`Map`](./map.md)

Overload of the `once` method that allows to listen to events without specifying a layer.

##### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The type of the event. |
| `listener`? | [`Listener`](../type-aliases/listener.md) | The listener callback. |

##### Returns

`Promise`<`any`\> | [`Map`](./map.md)

##### Overrides

`Camera.once`

## Methods

### addControl()

> **addControl**(`control`: [`IControl`](../interfaces/icontrol.md), `position`?: [`ControlPosition`](../type-aliases/controlposition.md)): [`Map`](./map.md)

Adds an [IControl](../interfaces/icontrol.md) to the map, calling `control.onAdd(this)`.

An ErrorEvent will be fired if the image parameter is invald.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `control` | [`IControl`](../interfaces/icontrol.md) | The [IControl](../interfaces/icontrol.md) to add. |
| `position`? | [`ControlPosition`](../type-aliases/controlposition.md) | position on the map to which the control will be added. Valid values are `'top-left'`, `'top-right'`, `'bottom-left'`, and `'bottom-right'`. Defaults to `'top-right'`. |

#### Returns

[`Map`](./map.md)

#### Example

Add zoom and rotation controls to the map.

```ts
map.addControl(new TrimbleMaps.NavigationControl());
```

#### See

[Display map navigation controls](https://developer.trimblemaps.com/maps-sdk/examples/navigation/)

* * *

### addImage()

> **addImage**(`id`: `string`, `image`: `ImageBitmap` | `HTMLImageElement` | `ImageData` | [`StyleImageInterface`](../interfaces/styleimageinterface.md) | `object`, `options`: `Partial`<[`StyleImageMetadata`](../type-aliases/styleimagemetadata.md)\>): `this`

Add an image to the style. This image can be displayed on the map like any other icon in the style’s sprite using the image’s ID with [`icon-image`](../../style-specification/pages/layers/index.md#layout-symbol-icon-image), [`background-pattern`](../../style-specification/pages/layers/index.md#paint-background-background-pattern), [`fill-pattern`](../../style-specification/pages/layers/index.md#paint-fill-fill-pattern), or [`line-pattern`](../../style-specification/pages/layers/index.md#paint-line-line-pattern).

A ErrorEvent event will be fired if the image parameter is invalid or there is not enough space in the sprite to add this image.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | The ID of the image. |
| `image` | `ImageBitmap` | `HTMLImageElement` | `ImageData` | [`StyleImageInterface`](../interfaces/styleimageinterface.md) | `object` | The image as an `HTMLImageElement`, `ImageData`, `ImageBitmap` or object with `width`, `height`, and `data` properties with the same format as `ImageData`. |
| `options` | `Partial`<[`StyleImageMetadata`](../type-aliases/styleimagemetadata.md)\> | Options object. |

#### Returns

`this`

#### Example

```ts
// If the style's sprite does not already contain an image with ID 'cat',
// add the image 'cat-icon.png' to the style's sprite with the ID 'cat'.
const image = await map.loadImage('https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Cat_silhouette.svg/400px-Cat_silhouette.svg.png');
if (!map.hasImage('cat')) map.addImage('cat', image.data);

// Add a stretchable image that can be used with `icon-text-fit`
// In this example, the image is 600px wide by 400px high.
const image = await map.loadImage('https://upload.wikimedia.org/wikipedia/commons/8/89/Black_and_White_Boxed_%28bordered%29.png');
if (map.hasImage('border-image')) return;
map.addImage('border-image', image.data, {
    content: [16, 16, 300, 384], // place text over left half of image, avoiding the 16px border
    stretchX: [[16, 584]], // stretch everything horizontally except the 16px border
    stretchY: [[16, 384]], // stretch everything vertically except the 16px border
});
```

#### See

-   Use `HTMLImageElement`: [Add an icon to the map](../../examples/pages/add-image/index.md)
-   Use `ImageData`: [Add a generated icon to the map](../../examples/pages/add-image-generated/index.md)

* * *

### addLayer()

> **addLayer**(`layer`: [`AddLayerObject`](../type-aliases/addlayerobject.md), `beforeId`?: `string`): [`Map`](./map.md)

Adds a [TrimbleMaps style layer](../../style-specification/pages/layers/index.md) to the map’s style.

A layer defines how data from a specified source will be styled. Read more about layer types and available paint and layout properties in the [TrimbleMaps Style Specification](../../style-specification/pages/layers/index.md).

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `layer` | [`AddLayerObject`](../type-aliases/addlayerobject.md) | The layer to add, conforming to either the TrimbleMaps Style Specification’s [layer definition](../../style-specification/pages/layers/index.md) or, less commonly, the [CustomLayerInterface](../interfaces/customlayerinterface.md) specification. Can also be a layer definition with an embedded source definition. The TrimbleMaps Style Specification’s layer definition is appropriate for most layers. |
| `beforeId`? | `string` | The ID of an existing layer to insert the new layer before, resulting in the new layer appearing visually beneath the existing layer. If this argument is not specified, the layer will be appended to the end of the layers array and appear visually above all other layers. |

#### Returns

[`Map`](./map.md)

#### Examples

Add a circle layer with a vector source

```ts
map.addLayer({
  id: 'points-of-interest',
  source: {
    type: 'vector',
    url: 'https://demotiles.TrimbleMaps.org/tiles/tiles.json'
  },
  'source-layer': 'poi_label',
  type: 'circle',
  paint: {
    // TrimbleMaps Style Specification paint properties
  },
  layout: {
    // TrimbleMaps Style Specification layout properties
  }
});
```

Define a source before using it to create a new layer

```ts
map.addSource('state-data', {
  type: 'geojson',
  data: 'path/to/data.geojson'
});

map.addLayer({
  id: 'states',
  // References the GeoJSON source defined above
  // and does not require a `source-layer`
  source: 'state-data',
  type: 'symbol',
  layout: {
    // Set the label content to the
    // feature's `name` property
    text-field: ['get', 'name']
  }
});
```

Add a new symbol layer before an existing layer

```ts
map.addLayer({
  id: 'states',
  // References a source that's already been defined
  source: 'state-data',
  type: 'symbol',
  layout: {
    // Set the label content to the
    // feature's `name` property
    text-field: ['get', 'name']
  }
// Add the layer before the existing `cities` layer
}, 'cities');
```

#### See

-   [Create and style clusters](https://developer.trimblemaps.com/maps-sdk/examples/cluster/)
-   [Add a vector tile source](https://developer.trimblemaps.com/maps-sdk/examples/vector-source/)
-   [Add a WMS source](https://developer.trimblemaps.com/maps-sdk/examples/wms/)

* * *

### addSource()

> **addSource**(`id`: `string`, `source`: `SourceSpecification`): `this`

Adds a source to the map’s style.

Events triggered:

Triggers the `source.add` event.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | The ID of the source to add. Must not conflict with existing sources. |
| `source` | `SourceSpecification` | The source object, conforming to the TrimbleMaps Style Specification’s [source definition](../../style-specification/pages/sources/index.md) or [CanvasSourceSpecification](../type-aliases/canvassourcespecification.md). |

#### Returns

`this`

#### Examples

```ts
map.addSource('my-data', {
  type: 'vector',
  url: 'https://demotiles.TrimbleMaps.org/tiles/tiles.json'
});
```

```ts
map.addSource('my-data', {
  "type": "geojson",
  "data": {
    "type": "Feature",
    "geometry": {
      "type": "Point",
      "coordinates": [-77.0323, 38.9131]
    },
    "properties": {
      "title": "Mapbox DC",
      "marker-symbol": "monument"
    }
  }
});
```

#### See

GeoJSON source: [Add live realtime data](https://developer.trimblemaps.com/maps-sdk/examples/live-geojson/)

* * *

### addSprite()

> **addSprite**(`id`: `string`, `url`: `string`, `options`: [`StyleSetterOptions`](../type-aliases/stylesetteroptions.md)): `this`

Adds a sprite to the map’s style. Fires the `style` event.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | The ID of the sprite to add. Must not conflict with existing sprites. |
| `url` | `string` | The URL to load the sprite from |
| `options` | [`StyleSetterOptions`](../type-aliases/stylesetteroptions.md) | Options object. |

#### Returns

`this`

#### Example

```ts
map.addSprite('sprite-two', 'http://example.com/sprite-two');
```

* * *

### areTilesLoaded()

> **areTilesLoaded**(): `boolean`

Returns a Boolean indicating whether all tiles in the viewport from all sources on the style are loaded.

#### Returns

`boolean`

A Boolean indicating whether all tiles are loaded.

#### Example

```ts
let tilesLoaded = map.areTilesLoaded();
```

* * *

### calculateCameraOptionsFromTo()

> **calculateCameraOptionsFromTo**(`from`: [`LngLat`](./lnglat.md), `altitudeFrom`: `number`, `to`: [`LngLat`](./lnglat.md), `altitudeTo`?: `number`): [`CameraOptions`](../type-aliases/cameraoptions.md)

Calculates pitch, zoom and bearing for looking at `newCenter` with the camera position being `newCenter` and returns them as [CameraOptions](../type-aliases/cameraoptions.md).

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `from` | [`LngLat`](./lnglat.md) | The camera to look from |
| `altitudeFrom` | `number` | The altitude of the camera to look from |
| `to` | [`LngLat`](./lnglat.md) | The center to look at |
| `altitudeTo`? | `number` | Optional altitude of the center to look at. If none given the ground height will be used. |

#### Returns

[`CameraOptions`](../type-aliases/cameraoptions.md)

the calculated camera options

#### Overrides

`Camera.calculateCameraOptionsFromTo`

* * *

### cameraForBounds()

> **cameraForBounds**(`bounds`: [`LngLatBoundsLike`](../type-aliases/lnglatboundslike.md), `options`?: [`CameraForBoundsOptions`](../type-aliases/cameraforboundsoptions.md)): [`CenterZoomBearing`](../type-aliases/centerzoombearing.md)

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `bounds` | [`LngLatBoundsLike`](../type-aliases/lnglatboundslike.md) | Calculate the center for these bounds in the viewport and use the highest zoom level up to and including `Map#getMaxZoom()` that fits in the viewport. LngLatBounds represent a box that is always axis-aligned with bearing 0. |
| `options`? | [`CameraForBoundsOptions`](../type-aliases/cameraforboundsoptions.md) | Options object |

#### Returns

[`CenterZoomBearing`](../type-aliases/centerzoombearing.md)

If map is able to fit to provided bounds, returns `center`, `zoom`, and `bearing`. If map is unable to fit, method will warn and return undefined.

#### Inherited from

`Camera.cameraForBounds`

#### Example

```ts
let bbox = [[-79, 43], [-73, 45]];
let newCameraTransform = map.cameraForBounds(bbox, {
  padding: {top: 10, bottom:25, left: 15, right: 5}
});
```

* * *

### easeTo()

> **easeTo**(`options`: [`AnimationOptions`](../type-aliases/animationoptions.md) & [`CenterZoomBearing`](../type-aliases/centerzoombearing.md) & `object` & `object` & `object`, `eventData`?: `any`): `this`

Changes any combination of `center`, `zoom`, `bearing`, `pitch`, and `padding` with an animated transition between old and new values. The map will retain its current values for any details not specified in `options`.

Note: The transition will happen instantly if the user has enabled the `reduced motion` accessibility feature enabled in their operating system, unless `options` includes `essential: true`.

Triggers the following events: `movestart`, `move`, `moveend`, `zoomstart`, `zoom`, `zoomend`, `pitchstart`, `pitch`, `pitchend`, and `rotate`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options` | [`AnimationOptions`](../type-aliases/animationoptions.md) & [`CenterZoomBearing`](../type-aliases/centerzoombearing.md) & `object` & `object` & `object` | Options describing the destination and animation of the transition. Accepts [CameraOptions](../type-aliases/cameraoptions.md) and [AnimationOptions](../type-aliases/animationoptions.md). |
| `eventData`? | `any` | Additional properties to be added to event objects of events triggered by this method. |

#### Returns

`this`

#### Inherited from

`Camera.easeTo`

#### See

[Navigate the map with game-like controls](https://developer.trimblemaps.com/maps-sdk/examples/game-controls/)

* * *

### fitBounds()

> **fitBounds**(`bounds`: [`LngLatBoundsLike`](../type-aliases/lnglatboundslike.md), `options`?: [`FitBoundsOptions`](../type-aliases/fitboundsoptions.md), `eventData`?: `any`): `this`

Pans and zooms the map to contain its visible area within the specified geographical bounds. This function will also reset the map’s bearing to 0 if bearing is nonzero.

Triggers the following events: `movestart` and `moveend`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `bounds` | [`LngLatBoundsLike`](../type-aliases/lnglatboundslike.md) | Center these bounds in the viewport and use the highest zoom level up to and including `Map#getMaxZoom()` that fits them in the viewport. |
| `options`? | [`FitBoundsOptions`](../type-aliases/fitboundsoptions.md) | Options supports all properties from [AnimationOptions](../type-aliases/animationoptions.md) and [CameraOptions](../type-aliases/cameraoptions.md) in addition to the fields below. |
| `eventData`? | `any` | Additional properties to be added to event objects of events triggered by this method. |

#### Returns

`this`

#### Inherited from

`Camera.fitBounds`

#### Example

```ts
let bbox = [[-79, 43], [-73, 45]];
map.fitBounds(bbox, {
  padding: {top: 10, bottom:25, left: 15, right: 5}
});
```

#### See

[Fit a map to a bounding box](https://developer.trimblemaps.com/maps-sdk/examples/fitbounds/)

* * *

### fitScreenCoordinates()

> **fitScreenCoordinates**(`p0`: [`PointLike`](../type-aliases/pointlike.md), `p1`: [`PointLike`](../type-aliases/pointlike.md), `bearing`: `number`, `options`?: [`FitBoundsOptions`](../type-aliases/fitboundsoptions.md), `eventData`?: `any`): `this`

Pans, rotates and zooms the map to fit the box made by points p0 and p1 once the map is rotated to the specified bearing. To zoom without rotating, pass in the current map bearing.

Triggers the following events: `movestart`, `move`, `moveend`, `zoomstart`, `zoom`, `zoomend` and `rotate`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `p0` | [`PointLike`](../type-aliases/pointlike.md) | First point on screen, in pixel coordinates |
| `p1` | [`PointLike`](../type-aliases/pointlike.md) | Second point on screen, in pixel coordinates |
| `bearing` | `number` | Desired map bearing at end of animation, in degrees |
| `options`? | [`FitBoundsOptions`](../type-aliases/fitboundsoptions.md) | Options object |
| `eventData`? | `any` | Additional properties to be added to event objects of events triggered by this method. |

#### Returns

`this`

#### Inherited from

`Camera.fitScreenCoordinates`

#### Example

```ts
let p0 = [220, 400];
let p1 = [500, 900];
map.fitScreenCoordinates(p0, p1, map.getBearing(), {
  padding: {top: 10, bottom:25, left: 15, right: 5}
});
```

#### See

Used by [BoxZoomHandler](./boxzoomhandler.md)

* * *

### flyTo()

> **flyTo**(`options`: [`FlyToOptions`](../type-aliases/flytooptions.md), `eventData`?: `any`): `this`

Changes any combination of center, zoom, bearing, and pitch, animating the transition along a curve that evokes flight. The animation seamlessly incorporates zooming and panning to help the user maintain her bearings even after traversing a great distance.

Note: The animation will be skipped, and this will behave equivalently to `jumpTo` if the user has the `reduced motion` accessibility feature enabled in their operating system, unless ‘options’ includes `essential: true`.

Triggers the following events: `movestart`, `move`, `moveend`, `zoomstart`, `zoom`, `zoomend`, `pitchstart`, `pitch`, `pitchend`, and `rotate`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options` | [`FlyToOptions`](../type-aliases/flytooptions.md) | Options describing the destination and animation of the transition. Accepts [CameraOptions](../type-aliases/cameraoptions.md), [AnimationOptions](../type-aliases/animationoptions.md), and the following additional options. |
| `eventData`? | `any` | Additional properties to be added to event objects of events triggered by this method. |

#### Returns

`this`

#### Inherited from

`Camera.flyTo`

#### Example

```ts
// fly with default options to null island
map.flyTo({center: [0, 0], zoom: 9});
// using flyTo options
map.flyTo({
  center: [0, 0],
  zoom: 9,
  speed: 0.2,
  curve: 1,
  easing(t) {
    return t;
  }
});
```

#### See

-   [Fly to a location](../../examples/pages/flyto/index.md)
-   [Slowly fly to a location](https://developer.trimblemaps.com/maps-sdk/examples/flyto-options/)
-   [Fly to a location based on scroll position](../../examples/pages/scroll-fly-to/index.md)

* * *

### getBearing()

> **getBearing**(): `number`

Returns the map’s current bearing. The bearing is the compass direction that is “up”; for example, a bearing of 90° orients the map so that east is up.

#### Returns

`number`

The map’s current bearing.

#### Inherited from

`Camera.getBearing`

#### See

[Navigate the map with game-like controls](https://developer.trimblemaps.com/maps-sdk/examples/game-controls/)

* * *

### getBounds()

> **getBounds**(): [`LngLatBounds`](./lnglatbounds.md)

Returns the map’s geographical bounds. When the bearing or pitch is non-zero, the visible region is not an axis-aligned rectangle, and the result is the smallest bounds that encompasses the visible region.

#### Returns

[`LngLatBounds`](./lnglatbounds.md)

The geographical bounds of the map as [LngLatBounds](./lnglatbounds.md).

#### Example

```ts
let bounds = map.getBounds();
```

* * *

### getCameraTargetElevation()

> **getCameraTargetElevation**(): `number`

Returns the elevation for the point where the camera is looking. This value corresponds to: “meters above sea level” \* “exaggeration”

#### Returns

`number`

The elevation.

* * *

### getCanvas()

> **getCanvas**(): `HTMLCanvasElement`

Returns the map’s `<canvas>` element.

#### Returns

`HTMLCanvasElement`

The map’s `<canvas>` element.

#### See

-   [Measure distances](https://developer.trimblemaps.com/maps-sdk/examples/measure/)
-   [Display a popup on hover](https://developer.trimblemaps.com/maps-sdk/examples/popup-on-hover/)
-   [Center the map on a clicked symbol](../../examples/pages/center-on-symbol/index.md)

* * *

### getCanvasContainer()

> **getCanvasContainer**(): `HTMLElement`

Returns the HTML element containing the map’s `<canvas>` element.

If you want to add non-GL overlays to the map, you should append them to this element.

This is the element to which event bindings for map interactivity (such as panning and zooming) are attached. It will receive bubbled events from child elements such as the `<canvas>`, but not from map controls.

#### Returns

`HTMLElement`

The container of the map’s `<canvas>`.

#### See

[Create a draggable point](https://developer.trimblemaps.com/maps-sdk/examples/drag-a-point/)

* * *

### getCenter()

> **getCenter**(): [`LngLat`](./lnglat.md)

Returns the map’s geographical centerpoint.

#### Returns

[`LngLat`](./lnglat.md)

The map’s geographical centerpoint.

#### Inherited from

`Camera.getCenter`

#### Example

Return a LngLat object such as `{lng: 0, lat: 0}`

```ts
let center = map.getCenter();
// access longitude and latitude values directly
let {lng, lat} = map.getCenter();
```

* * *

### getContainer()

> **getContainer**(): `HTMLElement`

Returns the map’s containing HTML element.

#### Returns

`HTMLElement`

The map’s container.

* * *

### getFeatureState()

> **getFeatureState**(`feature`: [`FeatureIdentifier`](../type-aliases/featureidentifier.md)): `any`

Gets the `state` of a feature. A feature’s `state` is a set of user-defined key-value pairs that are assigned to a feature at runtime. Features are identified by their `feature.id` attribute, which can be any number or string.

*Note: To access the values in a feature’s state object for the purposes of styling the feature, use the [`feature-state` expression](../../style-specification/pages/expressions/index.md#feature-state).*

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `feature` | [`FeatureIdentifier`](../type-aliases/featureidentifier.md) | Feature identifier. Feature objects returned from [Map#queryRenderedFeatures](./map.md#queryrenderedfeatures) or event handlers can be used as feature identifiers. |

#### Returns

`any`

The state of the feature: a set of key-value pairs that was assigned to the feature at runtime.

#### Example

When the mouse moves over the `my-layer` layer, get the feature state for the feature under the mouse

```ts
map.on('mousemove', 'my-layer', (e) => {
  if (e.features.length > 0) {
    map.getFeatureState({
      source: 'my-source',
      sourceLayer: 'my-source-layer',
      id: e.features[0].id
    });
  }
});
```

* * *

### getFilter()

> **getFilter**(`layerId`: `string`): `void` | `FilterSpecification`

Returns the filter applied to the specified style layer.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `layerId` | `string` | The ID of the style layer whose filter to get. |

#### Returns

`void` | `FilterSpecification`

The layer’s filter.

* * *

### getGlyphs()

> **getGlyphs**(): `string`

Returns the value of the style’s glyphs URL

#### Returns

`string`

glyphs Style’s glyphs url

* * *

### getImage()

> **getImage**(`id`: `string`): [`StyleImage`](../type-aliases/styleimage.md)

Returns an image, specified by ID, currently available in the map. This includes both images from the style’s original sprite and any images that have been added at runtime using [Map#addImage](./map.md#addimage).

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | The ID of the image. |

#### Returns

[`StyleImage`](../type-aliases/styleimage.md)

An image in the map with the specified ID.

#### Example

```ts
let coffeeShopIcon = map.getImage("coffee_cup");
```

* * *

### getLayer()

> **getLayer**(`id`: `string`): [`StyleLayer`](./stylelayer.md)

Returns the layer with the specified ID in the map’s style.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | The ID of the layer to get. |

#### Returns

[`StyleLayer`](./stylelayer.md)

The layer with the specified ID, or `undefined` if the ID corresponds to no existing layers.

#### Example

```ts
let stateDataLayer = map.getLayer('state-data');
```

#### See

-   [Filter symbols by toggling a list](https://developer.trimblemaps.com/maps-sdk/examples/filter-markers/)
-   [Filter symbols by text input](../../examples/pages/filter-markers-by-input/index.md)

* * *

### getLayersOrder()

> **getLayersOrder**(): `string`\[\]

Return the ids of all layers currently in the style, including custom layers, in order.

#### Returns

`string`\[\]

ids of layers, in order

#### Example

```ts
const orderedLayerIds = map.getLayersOrder();
```

* * *

### getLayoutProperty()

> **getLayoutProperty**(`layerId`: `string`, `name`: `string`): `any`

Returns the value of a layout property in the specified style layer.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `layerId` | `string` | The ID of the layer to get the layout property from. |
| `name` | `string` | The name of the layout property to get. |

#### Returns

`any`

The value of the specified layout property.

* * *

### getLight()

> **getLight**(): `LightSpecification`

Returns the value of the light object.

#### Returns

`LightSpecification`

light Light properties of the style.

* * *

### getMaxBounds()

> **getMaxBounds**(): [`LngLatBounds`](./lnglatbounds.md)

Returns the maximum geographical bounds the map is constrained to, or `null` if none set.

#### Returns

[`LngLatBounds`](./lnglatbounds.md)

The map object.

#### Example

```ts
let maxBounds = map.getMaxBounds();
```

* * *

### getMaxPitch()

> **getMaxPitch**(): `number`

Returns the map’s maximum allowable pitch.

#### Returns

`number`

The maxPitch

* * *

### getMaxZoom()

> **getMaxZoom**(): `number`

Returns the map’s maximum allowable zoom level.

#### Returns

`number`

The maxZoom

#### Example

```ts
let maxZoom = map.getMaxZoom();
```

* * *

### getMinPitch()

> **getMinPitch**(): `number`

Returns the map’s minimum allowable pitch.

#### Returns

`number`

The minPitch

* * *

### getMinZoom()

> **getMinZoom**(): `number`

Returns the map’s minimum allowable zoom level.

#### Returns

`number`

minZoom

#### Example

```ts
let minZoom = map.getMinZoom();
```

* * *

### getPadding()

> **getPadding**(): [`PaddingOptions`](../type-aliases/paddingoptions.md)

Returns the current padding applied around the map viewport.

#### Returns

[`PaddingOptions`](../type-aliases/paddingoptions.md)

The current padding around the map viewport.

#### Inherited from

`Camera.getPadding`

* * *

### getPaintProperty()

> **getPaintProperty**(`layerId`: `string`, `name`: `string`): `unknown`

Returns the value of a paint property in the specified style layer.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `layerId` | `string` | The ID of the layer to get the paint property from. |
| `name` | `string` | The name of a paint property to get. |

#### Returns

`unknown`

The value of the specified paint property.

* * *

### getPitch()

> **getPitch**(): `number`

Returns the map’s current pitch (tilt).

#### Returns

`number`

The map’s current pitch, measured in degrees away from the plane of the screen.

#### Inherited from

`Camera.getPitch`

* * *

### getPixelRatio()

> **getPixelRatio**(): `number`

Returns the map’s pixel ratio. Note that the pixel ratio actually applied may be lower to respect maxCanvasSize.

#### Returns

`number`

The pixel ratio.

* * *

### getRegion()

> **getRegion**(): `string`

Returns the map’s region.

#### Returns

`string`

Common.Region The map’s region.

* * *

### getRenderWorldCopies()

> **getRenderWorldCopies**(): `boolean`

Returns the state of `renderWorldCopies`. If `true`, multiple copies of the world will be rendered side by side beyond -180 and 180 degrees longitude. If set to `false`:

-   When the map is zoomed out far enough that a single representation of the world does not fill the map’s entire container, there will be blank space beyond 180 and -180 degrees longitude.
-   Features that cross 180 and -180 degrees longitude will be cut in two (with one portion on the right edge of the map and the other on the left edge of the map) at every zoom level.

#### Returns

`boolean`

The renderWorldCopies

#### Example

```ts
let worldCopiesRendered = map.getRenderWorldCopies();
```

#### See

[Render world copies](../../examples/pages/render-world-copies/index.md)

* * *

### getSky()

> **getSky**(): `SkySpecification`

Returns the value of the sky object.

#### Returns

`SkySpecification`

sky Sky properties of the style.

* * *

### getSource()

> **getSource**(`id`: `string`): [`Source`](../interfaces/source.md)

Returns the source with the specified ID in the map’s style.

This method is often used to update a source using the instance members for the relevant source type as defined in classes that derive from [Source](../interfaces/source.md). For example, setting the `data` for a GeoJSON source or updating the `url` and `coordinates` of an image source.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | The ID of the source to get. |

#### Returns

[`Source`](../interfaces/source.md)

The style source with the specified ID or `undefined` if the ID corresponds to no existing sources. The shape of the object varies by source type. A list of options for each source type is available on the TrimbleMaps Style Specification’s [Sources](../../style-specification/pages/sources/index.md) page.

#### Example

```ts
let sourceObject = map.getSource('points');
```

#### See

-   [Create a draggable point](https://developer.trimblemaps.com/maps-sdk/examples/drag-a-point/)
-   [Animate a point](https://developer.trimblemaps.com/maps-sdk/examples/animate-point-along-line/)
-   [Add live realtime data](https://developer.trimblemaps.com/maps-sdk/examples/live-geojson/)

* * *

### getSprite()

> **getSprite**(): `object`\[\]

Returns the as-is value of the style’s sprite.

#### Returns

`object`\[\]

style’s sprite list of id-url pairs

* * *

### getStyle()

> **getStyle**(): `StyleSpecification`

Returns the map’s TrimbleMaps style object, a JSON object which can be used to recreate the map’s style.

#### Returns

`StyleSpecification`

The map’s style JSON object.

#### Example

```ts
let styleJson = map.getStyle();
```

* * *

### getStyleName()

> **getStyleName**(): `string`

Returns the map’s style name.

#### Returns

`string`

A string matching the style enum value or URL used to set the style. The value ‘custom-object’ is returned if the style was set with a style JSON object.

* * *

### getTerrain()

> **getTerrain**(): `TerrainSpecification`

Get the terrain-options if terrain is loaded

#### Returns

`TerrainSpecification`

the TerrainSpecification passed to setTerrain

#### Example

```ts
map.getTerrain(); // { source: 'terrain' };
```

* * *

### getZoom()

> **getZoom**(): `number`

Returns the map’s current zoom level.

#### Returns

`number`

The map’s current zoom level.

#### Inherited from

`Camera.getZoom`

#### Example

```ts
map.getZoom();
```

* * *

### hasControl()

> **hasControl**(`control`: [`IControl`](../interfaces/icontrol.md)): `boolean`

Checks if a control exists on the map.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `control` | [`IControl`](../interfaces/icontrol.md) | The [IControl](../interfaces/icontrol.md) to check. |

#### Returns

`boolean`

true if map contains control.

#### Example

```ts
// Define a new navigation control.
let navigation = new TrimbleMaps.NavigationControl();
// Add zoom and rotation controls to the map.
map.addControl(navigation);
// Check that the navigation control exists on the map.
map.hasControl(navigation);
```

* * *

### hasImage()

> **hasImage**(`id`: `string`): `boolean`

Check whether or not an image with a specific ID exists in the style. This checks both images in the style’s original sprite and any images that have been added at runtime using [Map#addImage](./map.md#addimage).

An ErrorEvent will be fired if the image parameter is invald.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | The ID of the image. |

#### Returns

`boolean`

A Boolean indicating whether the image exists.

#### Example

Check if an image with the ID ‘cat’ exists in the style’s sprite.

```ts
let catIconExists = map.hasImage('cat');
```

* * *

### is3dBuildingVisible()

> **is3dBuildingVisible**(): `boolean`

Returns true if the 3D building layer is visible.

#### Returns

`boolean`

A boolean indicating the visibility of the layer.

* * *

### isMoving()

> **isMoving**(): `boolean`

Returns true if the map is panning, zooming, rotating, or pitching due to a camera animation or user gesture.

#### Returns

`boolean`

true if the map is moving.

#### Example

```ts
let isMoving = map.isMoving();
```

* * *

### isPlacesVisible()

> **isPlacesVisible**(): `boolean`

Returns true if the places layer is visible.

#### Returns

`boolean`

boolean A boolean indicating the visibility of the layer.

* * *

### isRotating()

> **isRotating**(): `boolean`

Returns true if the map is rotating due to a camera animation or user gesture.

#### Returns

`boolean`

true if the map is rotating.

#### Example

```ts
map.isRotating();
```

* * *

### isSourceLoaded()

> **isSourceLoaded**(`id`: `string`): `boolean`

Returns a Boolean indicating whether the source is loaded. Returns `true` if the source with the given ID in the map’s style has no outstanding network requests, otherwise `false`.

A ErrorEvent event will be fired if there is no source wit the specified ID.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | The ID of the source to be checked. |

#### Returns

`boolean`

A Boolean indicating whether the source is loaded.

#### Example

```ts
let sourceLoaded = map.isSourceLoaded('bathymetry-data');
```

* * *

### isStyleLoaded()

> **isStyleLoaded**(): `boolean` | `void`

Returns a Boolean indicating whether the map’s style is fully loaded.

#### Returns

`boolean` | `void`

A Boolean indicating whether the style is fully loaded.

#### Example

```ts
let styleLoadStatus = map.isStyleLoaded();
```

* * *

### isZooming()

> **isZooming**(): `boolean`

Returns true if the map is zooming due to a camera animation or user gesture.

#### Returns

`boolean`

true if the map is zooming.

#### Example

```ts
let isZooming = map.isZooming();
```

* * *

### jumpTo()

> **jumpTo**(`options`: [`JumpToOptions`](../type-aliases/jumptooptions.md), `eventData`?: `any`): `this`

Changes any combination of center, zoom, bearing, and pitch, without an animated transition. The map will retain its current values for any details not specified in `options`.

Triggers the following events: `movestart`, `move`, `moveend`, `zoomstart`, `zoom`, `zoomend`, `pitchstart`, `pitch`, `pitchend`, and `rotate`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options` | [`JumpToOptions`](../type-aliases/jumptooptions.md) | Options object |
| `eventData`? | `any` | Additional properties to be added to event objects of events triggered by this method. |

#### Returns

`this`

#### Inherited from

`Camera.jumpTo`

#### Example

```ts
// jump to coordinates at current zoom
map.jumpTo({center: [0, 0]});
// jump with zoom, pitch, and bearing options
map.jumpTo({
  center: [0, 0],
  zoom: 8,
  pitch: 45,
  bearing: 90
});
```

#### See

-   [Jump to a series of locations](https://developer.trimblemaps.com/maps-sdk/examples/jump-to/)
-   [Update a feature in realtime](../../examples/pages/live-update-feature/index.md)

* * *

### listImages()

> **listImages**(): `string`\[\]

Returns an Array of strings containing the IDs of all images currently available in the map. This includes both images from the style’s original sprite and any images that have been added at runtime using [Map#addImage](./map.md#addimage).

#### Returns

`string`\[\]

An Array of strings containing the names of all sprites/images currently available in the map.

#### Example

```ts
let allImages = map.listImages();
```

* * *

### listens()

> **listens**(`type`: `string`): `boolean`

Returns a true if this instance of Evented or any forwardeed instances of Evented have a listener for the specified type.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | The event type |

#### Returns

`boolean`

`true` if there is at least one registered listener for specified event type, `false` otherwise

#### Inherited from

`Camera.listens`

* * *

### loadImage()

> **loadImage**(`url`: `string`): `Promise`<[`GetResourceResponse`](../type-aliases/getresourceresponse.md)<`ImageBitmap` | `HTMLImageElement`\>>

Load an image from an external URL to be used with [Map#addImage](./map.md#addimage). External domains must support [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Access_control_CORS).

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `url` | `string` | The URL of the image file. Image file must be in png, webp, or jpg format. |

#### Returns

`Promise`<[`GetResourceResponse`](../type-aliases/getresourceresponse.md)<`ImageBitmap` | `HTMLImageElement`\>>

a promise that is resolved when the image is loaded

#### Example

Load an image from an external URL.

```ts
const response = await map.loadImage('https://picsum.photos/50/50');
// Add the loaded image to the style's sprite with the ID 'photo'.
map.addImage('photo', response.data);
```

#### See

[Add an icon to the map](../../examples/pages/add-image/index.md)

* * *

### loaded()

> **loaded**(): `boolean`

Returns a Boolean indicating whether the map is fully loaded.

Returns `false` if the style is not yet fully loaded, or if there has been a change to the sources or style that has not yet fully loaded.

#### Returns

`boolean`

A Boolean indicating whether the map is fully loaded.

* * *

### moveLayer()

> **moveLayer**(`id`: `string`, `beforeId`?: `string`): `this`

Moves a layer to a different z-position.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | The ID of the layer to move. |
| `beforeId`? | `string` | The ID of an existing layer to insert the new layer before. When viewing the map, the `id` layer will appear beneath the `beforeId` layer. If `beforeId` is omitted, the layer will be appended to the end of the layers array and appear above all other layers on the map. |

#### Returns

`this`

#### Example

Move a layer with ID ‘polygon’ before the layer with ID ‘country-label’. The `polygon` layer will appear beneath the `country-label` layer on the map.

```ts
map.moveLayer('polygon', 'country-label');
```

* * *

### panBy()

> **panBy**(`offset`: [`PointLike`](../type-aliases/pointlike.md), `options`?: [`AnimationOptions`](../type-aliases/animationoptions.md), `eventData`?: `any`): `this`

Pans the map by the specified offset.

Triggers the following events: `movestart` and `moveend`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `offset` | [`PointLike`](../type-aliases/pointlike.md) | `x` and `y` coordinates by which to pan the map. |
| `options`? | [`AnimationOptions`](../type-aliases/animationoptions.md) | Options object |
| `eventData`? | `any` | Additional properties to be added to event objects of events triggered by this method. |

#### Returns

`this`

#### Inherited from

`Camera.panBy`

#### See

[Navigate the map with game-like controls](https://developer.trimblemaps.com/maps-sdk/examples/game-controls/)

* * *

### panTo()

> **panTo**(`lnglat`: [`LngLatLike`](../type-aliases/lnglatlike.md), `options`?: [`AnimationOptions`](../type-aliases/animationoptions.md), `eventData`?: `any`): `this`

Pans the map to the specified location with an animated transition.

Triggers the following events: `movestart` and `moveend`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `lnglat` | [`LngLatLike`](../type-aliases/lnglatlike.md) | The location to pan the map to. |
| `options`? | [`AnimationOptions`](../type-aliases/animationoptions.md) | Options describing the destination and animation of the transition. |
| `eventData`? | `any` | Additional properties to be added to event objects of events triggered by this method. |

#### Returns

`this`

#### Inherited from

`Camera.panTo`

#### Example

```ts
map.panTo([-74, 38]);
// Specify that the panTo animation should last 5000 milliseconds.
map.panTo([-74, 38], {duration: 5000});
```

#### See

[Update a feature in realtime](../../examples/pages/live-update-feature/index.md)

* * *

### project()

> **project**(`lnglat`: [`LngLatLike`](../type-aliases/lnglatlike.md)): `Point`

Returns a [Point](https://github.com/mapbox/point-geometry) representing pixel coordinates, relative to the map’s `container`, that correspond to the specified geographical location.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `lnglat` | [`LngLatLike`](../type-aliases/lnglatlike.md) | The geographical location to project. |

#### Returns

`Point`

The [Point](https://github.com/mapbox/point-geometry) corresponding to `lnglat`, relative to the map’s `container`.

#### Example

```ts
let coordinate = [-122.420679, 37.772537];
let point = map.project(coordinate);
```

* * *

### queryRenderedFeatures()

> **queryRenderedFeatures**(`geometryOrOptions`?: [`PointLike`](../type-aliases/pointlike.md) | [`QueryRenderedFeaturesOptions`](../type-aliases/queryrenderedfeaturesoptions.md) | \[[`PointLike`](../type-aliases/pointlike.md), [`PointLike`](../type-aliases/pointlike.md)\], `options`?: [`QueryRenderedFeaturesOptions`](../type-aliases/queryrenderedfeaturesoptions.md)): [`MapGeoJSONFeature`](../type-aliases/mapgeojsonfeature.md)\[\]

Returns an array of MapGeoJSONFeature objects representing visible features that satisfy the query parameters.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `geometryOrOptions`? | [`PointLike`](../type-aliases/pointlike.md) | [`QueryRenderedFeaturesOptions`](../type-aliases/queryrenderedfeaturesoptions.md) | \[[`PointLike`](../type-aliases/pointlike.md), [`PointLike`](../type-aliases/pointlike.md)\] | (optional) The geometry of the query region: either a single point or southwest and northeast points describing a bounding box. Omitting this parameter (i.e. calling [Map#queryRenderedFeatures](./map.md#queryrenderedfeatures) with zero arguments, or with only a `options` argument) is equivalent to passing a bounding box encompassing the entire map viewport. The geometryOrOptions can receive a [QueryRenderedFeaturesOptions](../type-aliases/queryrenderedfeaturesoptions.md) only to support a situation where the function receives only one parameter which is the options parameter. |
| `options`? | [`QueryRenderedFeaturesOptions`](../type-aliases/queryrenderedfeaturesoptions.md) | (optional) Options object. |

#### Returns

[`MapGeoJSONFeature`](../type-aliases/mapgeojsonfeature.md)\[\]

An array of MapGeoJSONFeature objects.

The `properties` value of each returned feature object contains the properties of its source feature. For GeoJSON sources, only string and numeric property values are supported (i.e. `null`, `Array`, and `Object` values are not supported).

Each feature includes top-level `layer`, `source`, and `sourceLayer` properties. The `layer` property is an object representing the style layer to which the feature belongs. Layout and paint properties in this object contain values which are fully evaluated for the given zoom level and feature.

Only features that are currently rendered are included. Some features will **not** be included, like:

-   Features from layers whose `visibility` property is `"none"`.
-   Features from layers whose zoom range excludes the current zoom level.
-   Symbol features that have been hidden due to text or icon collision.

Features from all other layers are included, including features that may have no visible contribution to the rendered result; for example, because the layer’s opacity or color alpha component is set to 0.

The topmost rendered feature appears first in the returned array, and subsequent features are sorted by descending z-order. Features that are rendered multiple times (due to wrapping across the antemeridian at low zoom levels) are returned only once (though subject to the following caveat).

Because features come from tiled vector data or GeoJSON data that is converted to tiles internally, feature geometries may be split or duplicated across tile boundaries and, as a result, features may appear multiple times in query results. For example, suppose there is a highway running through the bounding rectangle of a query. The results of the query will be those parts of the highway that lie within the map tiles covering the bounding rectangle, even if the highway extends into other tiles, and the portion of the highway within each map tile will be returned as a separate feature. Similarly, a point feature near a tile boundary may appear in multiple tiles due to tile buffering.

#### Examples

Find all features at a point

```ts
let features = map.queryRenderedFeatures(
  [20, 35],
  { layers: ['my-layer-name'] }
);
```

Find all features within a static bounding box

```ts
let features = map.queryRenderedFeatures(
  [[10, 20], [30, 50]],
  { layers: ['my-layer-name'] }
);
```

Find all features within a bounding box around a point

```ts
let width = 10;
let height = 20;
let features = map.queryRenderedFeatures([
  [point.x - width / 2, point.y - height / 2],
  [point.x + width / 2, point.y + height / 2]
], { layers: ['my-layer-name'] });
```

Query all rendered features from a single layer

```ts
let features = map.queryRenderedFeatures({ layers: ['my-layer-name'] });
```

#### See

[Get features under the mouse pointer](https://developer.trimblemaps.com/maps-sdk/examples/queryrenderedfeatures/)

* * *

### querySourceFeatures()

> **querySourceFeatures**(`sourceId`: `string`, `parameters`?: [`QuerySourceFeatureOptions`](../type-aliases/querysourcefeatureoptions.md)): [`MapGeoJSONFeature`](../type-aliases/mapgeojsonfeature.md)\[\]

Returns an array of MapGeoJSONFeature objects representing features within the specified vector tile or GeoJSON source that satisfy the query parameters.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `sourceId` | `string` | The ID of the vector tile or GeoJSON source to query. |
| `parameters`? | [`QuerySourceFeatureOptions`](../type-aliases/querysourcefeatureoptions.md) | The options object. |

#### Returns

[`MapGeoJSONFeature`](../type-aliases/mapgeojsonfeature.md)\[\]

An array of MapGeoJSONFeature objects.

In contrast to [Map#queryRenderedFeatures](./map.md#queryrenderedfeatures), this function returns all features matching the query parameters, whether or not they are rendered by the current style (i.e. visible). The domain of the query includes all currently-loaded vector tiles and GeoJSON source tiles: this function does not check tiles outside the currently visible viewport.

Because features come from tiled vector data or GeoJSON data that is converted to tiles internally, feature geometries may be split or duplicated across tile boundaries and, as a result, features may appear multiple times in query results. For example, suppose there is a highway running through the bounding rectangle of a query. The results of the query will be those parts of the highway that lie within the map tiles covering the bounding rectangle, even if the highway extends into other tiles, and the portion of the highway within each map tile will be returned as a separate feature. Similarly, a point feature near a tile boundary may appear in multiple tiles due to tile buffering.

#### Example

Find all features in one source layer in a vector source

```ts
let features = map.querySourceFeatures('your-source-id', {
  sourceLayer: 'your-source-layer'
});
```

* * *

### queryTerrainElevation()

> **queryTerrainElevation**(`lngLatLike`: [`LngLatLike`](../type-aliases/lnglatlike.md)): `number`

Get the elevation difference between a given point and a point that is currently in the middle of the screen. This method should be used for proper positioning of custom 3D objects, as explained [here](../../examples/pages/add-3d-model-with-terrain/index.md) Returns null if terrain is not enabled. This method is subject to change in Maplibre GL JS v5.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `lngLatLike` | [`LngLatLike`](../type-aliases/lnglatlike.md) | \[x,y\] or LngLat coordinates of the location |

#### Returns

`number`

elevation offset in meters

#### Inherited from

`Camera.queryTerrainElevation`

* * *

### redraw()

> **redraw**(): `this`

Force a synchronous redraw of the map.

#### Returns

`this`

#### Example

```ts
map.redraw();
```

* * *

### remove()

> **remove**(): `void`

Clean up and release all internal resources associated with this map.

This includes DOM elements, event bindings, web workers, and WebGL resources.

Use this method when you are done using the map and wish to ensure that it no longer consumes browser resources. Afterwards, you must not call any other methods on the map.

#### Returns

`void`

* * *

### removeControl()

> **removeControl**(`control`: [`IControl`](../interfaces/icontrol.md)): [`Map`](./map.md)

Removes the control from the map.

An ErrorEvent will be fired if the image parameter is invald.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `control` | [`IControl`](../interfaces/icontrol.md) | The [IControl](../interfaces/icontrol.md) to remove. |

#### Returns

[`Map`](./map.md)

#### Example

```ts
// Define a new navigation control.
let navigation = new TrimbleMaps.NavigationControl();
// Add zoom and rotation controls to the map.
map.addControl(navigation);
// Remove zoom and rotation controls from the map.
map.removeControl(navigation);
```

* * *

### removeFeatureState()

> **removeFeatureState**(`target`: [`FeatureIdentifier`](../type-aliases/featureidentifier.md), `key`?: `string`): `this`

Removes the `state` of a feature, setting it back to the default behavior. If only a `target.source` is specified, it will remove the state for all features from that source. If `target.id` is also specified, it will remove all keys for that feature’s state. If `key` is also specified, it removes only that key from that feature’s state. Features are identified by their `feature.id` attribute, which can be any number or string.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | [`FeatureIdentifier`](../type-aliases/featureidentifier.md) | Identifier of where to remove state. It can be a source, a feature, or a specific key of feature. Feature objects returned from [Map#queryRenderedFeatures](./map.md#queryrenderedfeatures) or event handlers can be used as feature identifiers. |
| `key`? | `string` | (optional) The key in the feature state to reset. |

#### Returns

`this`

#### Examples

Reset the entire state object for all features in the `my-source` source

```ts
map.removeFeatureState({
  source: 'my-source'
});
```

When the mouse leaves the `my-layer` layer, reset the entire state object for the feature under the mouse

```ts
map.on('mouseleave', 'my-layer', (e) => {
  map.removeFeatureState({
    source: 'my-source',
    sourceLayer: 'my-source-layer',
    id: e.features[0].id
  });
});
```

When the mouse leaves the `my-layer` layer, reset only the `hover` key-value pair in the state for the feature under the mouse

```ts
map.on('mouseleave', 'my-layer', (e) => {
  map.removeFeatureState({
    source: 'my-source',
    sourceLayer: 'my-source-layer',
    id: e.features[0].id
  }, 'hover');
});
```

* * *

### removeImage()

> **removeImage**(`id`: `string`): `void`

Remove an image from a style. This can be an image from the style’s original sprite or any images that have been added at runtime using [Map#addImage](./map.md#addimage).

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | The ID of the image. |

#### Returns

`void`

#### Example

```ts
// If an image with the ID 'cat' exists in
// the style's sprite, remove it.
if (map.hasImage('cat')) map.removeImage('cat');
```

* * *

### removeLayer()

> **removeLayer**(`id`: `string`): `this`

Removes the layer with the given ID from the map’s style.

An ErrorEvent will be fired if the image parameter is invald.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | The ID of the layer to remove |

#### Returns

`this`

#### Example

If a layer with ID ‘state-data’ exists, remove it.

```ts
if (map.getLayer('state-data')) map.removeLayer('state-data');
```

* * *

### removeSource()

> **removeSource**(`id`: `string`): [`Map`](./map.md)

Removes a source from the map’s style.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | The ID of the source to remove. |

#### Returns

[`Map`](./map.md)

#### Example

```ts
map.removeSource('bathymetry-data');
```

* * *

### removeSprite()

> **removeSprite**(`id`: `string`): [`Map`](./map.md)

Removes the sprite from the map’s style. Fires the `style` event.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | The ID of the sprite to remove. If the sprite is declared as a single URL, the ID must be “default”. |

#### Returns

[`Map`](./map.md)

#### Example

```ts
map.removeSprite('sprite-two');
map.removeSprite('default');
```

* * *

### resetNorth()

> **resetNorth**(`options`?: [`AnimationOptions`](../type-aliases/animationoptions.md), `eventData`?: `any`): `this`

Rotates the map so that north is up (0° bearing), with an animated transition.

Triggers the following events: `movestart`, `moveend`, and `rotate`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options`? | [`AnimationOptions`](../type-aliases/animationoptions.md) | Options object |
| `eventData`? | `any` | Additional properties to be added to event objects of events triggered by this method. |

#### Returns

`this`

#### Inherited from

`Camera.resetNorth`

* * *

### resetNorthPitch()

> **resetNorthPitch**(`options`?: [`AnimationOptions`](../type-aliases/animationoptions.md), `eventData`?: `any`): `this`

Rotates and pitches the map so that north is up (0° bearing) and pitch is 0°, with an animated transition.

Triggers the following events: `movestart`, `move`, `moveend`, `pitchstart`, `pitch`, `pitchend`, and `rotate`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options`? | [`AnimationOptions`](../type-aliases/animationoptions.md) | Options object |
| `eventData`? | `any` | Additional properties to be added to event objects of events triggered by this method. |

#### Returns

`this`

#### Inherited from

`Camera.resetNorthPitch`

* * *

### resize()

> **resize**(`eventData`?: `any`): [`Map`](./map.md)

Resizes the map according to the dimensions of its `container` element.

Checks if the map container size changed and updates the map if it has changed. This method must be called after the map’s `container` is resized programmatically or when the map is shown after being initially hidden with CSS.

Triggers the following events: `movestart`, `move`, `moveend`, and `resize`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `eventData`? | `any` | Additional properties to be passed to `movestart`, `move`, `resize`, and `moveend` events that get triggered as a result of resize. This can be useful for differentiating the source of an event (for example, user-initiated or programmatically-triggered events). |

#### Returns

[`Map`](./map.md)

#### Example

Resize the map when the map container is shown after being initially hidden with CSS.

```ts
let mapDiv = document.getElementById('map');
if (mapDiv.style.visibility === true) map.resize();
```

* * *

### rotateTo()

> **rotateTo**(`bearing`: `number`, `options`?: [`AnimationOptions`](../type-aliases/animationoptions.md), `eventData`?: `any`): `this`

Rotates the map to the specified bearing, with an animated transition. The bearing is the compass direction that is “up”; for example, a bearing of 90° orients the map so that east is up.

Triggers the following events: `movestart`, `moveend`, and `rotate`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `bearing` | `number` | The desired bearing. |
| `options`? | [`AnimationOptions`](../type-aliases/animationoptions.md) | Options object |
| `eventData`? | `any` | Additional properties to be added to event objects of events triggered by this method. |

#### Returns

`this`

#### Inherited from

`Camera.rotateTo`

* * *

### set3dBuildingVisibility()

> **set3dBuildingVisibility**(`isVisible`: `boolean`): [`Map`](./map.md)

Sets the visibility of the 3D building layer.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `isVisible` | `boolean` | A boolean indicating the visibility of the layer. |

#### Returns

[`Map`](./map.md)

Map `this`

#### Example

```ts
map.set3dBuildingVisibility(true);
```

* * *

### setBearing()

> **setBearing**(`bearing`: `number`, `eventData`?: `any`): `this`

Sets the map’s bearing (rotation). The bearing is the compass direction that is “up”; for example, a bearing of 90° orients the map so that east is up.

Equivalent to `jumpTo({bearing: bearing})`.

Triggers the following events: `movestart`, `moveend`, and `rotate`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `bearing` | `number` | The desired bearing. |
| `eventData`? | `any` | Additional properties to be added to event objects of events triggered by this method. |

#### Returns

`this`

#### Inherited from

`Camera.setBearing`

#### Example

Rotate the map to 90 degrees

```ts
map.setBearing(90);
```

* * *

### setCenter()

> **setCenter**(`center`: [`LngLatLike`](../type-aliases/lnglatlike.md), `eventData`?: `any`): [`Map`](./map.md)

Sets the map’s geographical centerpoint. Equivalent to `jumpTo({center: center})`.

Triggers the following events: `movestart` and `moveend`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `center` | [`LngLatLike`](../type-aliases/lnglatlike.md) | The centerpoint to set. |
| `eventData`? | `any` | Additional properties to be added to event objects of events triggered by this method. |

#### Returns

[`Map`](./map.md)

#### Inherited from

`Camera.setCenter`

#### Example

```ts
map.setCenter([-74, 38]);
```

* * *

### setDarkMode()

> **setDarkMode**(`isVisible`: `boolean`): [`Map`](./map.md)

Sets the dark mode CSS to map.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `isVisible` | `boolean` | A boolean indicating the dark mode CSS is set to map. |

#### Returns

[`Map`](./map.md)

Map `this`

#### Example

```ts
map.setDarkMode(true);
```

* * *

### setEventedParent()

> **setEventedParent**(`parent`?: [`Evented`](./evented.md), `data`?: `any`): [`Map`](./map.md)

Bubble all events fired by this instance of Evented to this parent instance of Evented.

#### Parameters

| Parameter | Type |
| --- | --- |
| `parent`? | [`Evented`](./evented.md) |
| `data`? | `any` |

#### Returns

[`Map`](./map.md)

#### Inherited from

`Camera.setEventedParent`

* * *

### setFeatureState()

> **setFeatureState**(`feature`: [`FeatureIdentifier`](../type-aliases/featureidentifier.md), `state`: `any`): `this`

Sets the `state` of a feature. A feature’s `state` is a set of user-defined key-value pairs that are assigned to a feature at runtime. When using this method, the `state` object is merged with any existing key-value pairs in the feature’s state. Features are identified by their `feature.id` attribute, which can be any number or string.

This method can only be used with sources that have a `feature.id` attribute. The `feature.id` attribute can be defined in three ways:

-   For vector or GeoJSON sources, including an `id` attribute in the original data file.
-   For vector or GeoJSON sources, using the [`promoteId`](../../style-specification/pages/sources/index.md#vector-promoteId) option at the time the source is defined.
-   For GeoJSON sources, using the [`generateId`](../../style-specification/pages/sources/index.md#geojson-generateId) option to auto-assign an `id` based on the feature’s index in the source data. If you change feature data using `map.getSource('some id').setData(..)`, you may need to re-apply state taking into account updated `id` values.

*Note: You can use the [`feature-state` expression](../../style-specification/pages/expressions/index.md#feature-state) to access the values in a feature’s state object for the purposes of styling.*

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `feature` | [`FeatureIdentifier`](../type-aliases/featureidentifier.md) | Feature identifier. Feature objects returned from [Map#queryRenderedFeatures](./map.md#queryrenderedfeatures) or event handlers can be used as feature identifiers. |
| `state` | `any` | A set of key-value pairs. The values should be valid JSON types. |

#### Returns

`this`

#### Example

```ts
// When the mouse moves over the `my-layer` layer, update
// the feature state for the feature under the mouse
map.on('mousemove', 'my-layer', (e) => {
  if (e.features.length > 0) {
    map.setFeatureState({
      source: 'my-source',
      sourceLayer: 'my-source-layer',
      id: e.features[0].id,
    }, {
      hover: true
    });
  }
});
```

#### See

[Create a hover effect](../../examples/pages/hover-styles/index.md)

* * *

### setFilter()

> **setFilter**(`layerId`: `string`, `filter`?: `FilterSpecification`, `options`?: [`StyleSetterOptions`](../type-aliases/stylesetteroptions.md)): [`Map`](./map.md)

Sets the filter for the specified style layer.

Filters control which features a style layer renders from its source. Any feature for which the filter expression evaluates to `true` will be rendered on the map. Those that are false will be hidden.

Use `setFilter` to show a subset of your source data.

To clear the filter, pass `null` or `undefined` as the second parameter.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `layerId` | `string` | The ID of the layer to which the filter will be applied. |
| `filter`? | `FilterSpecification` | The filter, conforming to the TrimbleMaps Style Specification’s [filter definition](../../style-specification/pages/layers/index.md#filter). If `null` or `undefined` is provided, the function removes any existing filter from the layer. |
| `options`? | [`StyleSetterOptions`](../type-aliases/stylesetteroptions.md) | Options object. |

#### Returns

[`Map`](./map.md)

#### Examples

Display only features with the ’name’ property ‘USA’

```ts
map.setFilter('my-layer', ['==', ['get', 'name'], 'USA']);
```

Display only features with five or more ‘available-spots’

```ts
map.setFilter('bike-docks', ['>=', ['get', 'available-spots'], 5]);
```

Remove the filter for the ‘bike-docks’ style layer

```ts
map.setFilter('bike-docks', null);
```

#### See

[Create a timeline animation](https://developer.trimblemaps.com/maps-sdk/examples/timeline-animation/)

* * *

### setGlyphs()

> **setGlyphs**(`glyphsUrl`: `string`, `options`: [`StyleSetterOptions`](../type-aliases/stylesetteroptions.md)): `this`

Sets the value of the style’s glyphs property.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `glyphsUrl` | `string` | Glyph URL to set. Must conform to the [TrimbleMaps Style Specification](../../style-specification/pages/glyphs/index.md). |
| `options` | [`StyleSetterOptions`](../type-aliases/stylesetteroptions.md) | Options object. |

#### Returns

`this`

#### Example

```ts
map.setGlyphs('https://demotiles.TrimbleMaps.org/font/{fontstack}/{range}.pbf');
```

* * *

### setLanguage()

> **setLanguage**(`language`: `string`): `void`

Sets the language on map

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `language` | `string` | The language enum that needs to displayed on the map. |

#### Returns

`void`

* * *

### setLayerZoomRange()

> **setLayerZoomRange**(`layerId`: `string`, `minzoom`: `number`, `maxzoom`: `number`): `this`

Sets the zoom extent for the specified style layer. The zoom extent includes the [minimum zoom level](../../style-specification/pages/layers/index.md#minzoom) and [maximum zoom level](../../style-specification/pages/layers/index.md#maxzoom)) at which the layer will be rendered.

Note: For style layers using vector sources, style layers cannot be rendered at zoom levels lower than the minimum zoom level of the *source layer* because the data does not exist at those zoom levels. If the minimum zoom level of the source layer is higher than the minimum zoom level defined in the style layer, the style layer will not be rendered at all zoom levels in the zoom range.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `layerId` | `string` | The ID of the layer to which the zoom extent will be applied. |
| `minzoom` | `number` | The minimum zoom to set (0-24). |
| `maxzoom` | `number` | The maximum zoom to set (0-24). |

#### Returns

`this`

#### Example

```ts
map.setLayerZoomRange('my-layer', 2, 5);
```

* * *

### setLayoutProperty()

> **setLayoutProperty**(`layerId`: `string`, `name`: `string`, `value`: `any`, `options`: [`StyleSetterOptions`](../type-aliases/stylesetteroptions.md)): `this`

Sets the value of a layout property in the specified style layer.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `layerId` | `string` | The ID of the layer to set the layout property in. |
| `name` | `string` | The name of the layout property to set. |
| `value` | `any` | The value of the layout property. Must be of a type appropriate for the property, as defined in the [TrimbleMaps Style Specification](https://developer.trimblemaps.com/maps-sdk/style-spec/). |
| `options` | [`StyleSetterOptions`](../type-aliases/stylesetteroptions.md) | The options object. |

#### Returns

`this`

#### Example

```ts
map.setLayoutProperty('my-layer', 'visibility', 'none');
```

* * *

### setLight()

> **setLight**(`light`: `LightSpecification`, `options`: [`StyleSetterOptions`](../type-aliases/stylesetteroptions.md)): [`Map`](./map.md)

Sets the any combination of light values.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `light` | `LightSpecification` | Light properties to set. Must conform to the [TrimbleMaps Style Specification](../../style-specification/pages/light/index.md). |
| `options` | [`StyleSetterOptions`](../type-aliases/stylesetteroptions.md) | Options object. |

#### Returns

[`Map`](./map.md)

#### Example

```ts
let layerVisibility = map.getLayoutProperty('my-layer', 'visibility');
```

* * *

### setMaxBounds()

> **setMaxBounds**(`bounds`?: [`LngLatBoundsLike`](../type-aliases/lnglatboundslike.md)): [`Map`](./map.md)

Sets or clears the map’s geographical bounds.

Pan and zoom operations are constrained within these bounds. If a pan or zoom is performed that would display regions outside these bounds, the map will instead display a position and zoom level as close as possible to the operation’s request while still remaining within the bounds.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `bounds`? | [`LngLatBoundsLike`](../type-aliases/lnglatboundslike.md) | The maximum bounds to set. If `null` or `undefined` is provided, the function removes the map’s maximum bounds. |

#### Returns

[`Map`](./map.md)

#### Example

Define bounds that conform to the `LngLatBoundsLike` object as set the max bounds.

```ts
let bounds = [
  [-74.04728, 40.68392], // [west, south]
  [-73.91058, 40.87764]  // [east, north]
];
map.setMaxBounds(bounds);
```

* * *

### setMaxPitch()

> **setMaxPitch**(`maxPitch`?: `number`): [`Map`](./map.md)

Sets or clears the map’s maximum pitch. If the map’s current pitch is higher than the new maximum, the map will pitch to the new maximum.

A ErrorEvent event will be fired if maxPitch is out of bounds.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `maxPitch`? | `number` | The maximum pitch to set (0-85). Values greater than 60 degrees are experimental and may result in rendering issues. If you encounter any, please raise an issue with details in the TrimbleMaps project. If `null` or `undefined` is provided, the function removes the current maximum pitch (sets it to 60). |

#### Returns

[`Map`](./map.md)

* * *

### setMaxZoom()

> **setMaxZoom**(`maxZoom`?: `number`): [`Map`](./map.md)

Sets or clears the map’s maximum zoom level. If the map’s current zoom level is higher than the new maximum, the map will zoom to the new maximum.

A ErrorEvent event will be fired if minZoom is out of bounds.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `maxZoom`? | `number` | The maximum zoom level to set. If `null` or `undefined` is provided, the function removes the current maximum zoom (sets it to 22). |

#### Returns

[`Map`](./map.md)

#### Example

```ts
map.setMaxZoom(18.75);
```

* * *

### setMinPitch()

> **setMinPitch**(`minPitch`?: `number`): [`Map`](./map.md)

Sets or clears the map’s minimum pitch. If the map’s current pitch is lower than the new minimum, the map will pitch to the new minimum.

A ErrorEvent event will be fired if minPitch is out of bounds.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `minPitch`? | `number` | The minimum pitch to set (0-85). Values greater than 60 degrees are experimental and may result in rendering issues. If you encounter any, please raise an issue with details in the TrimbleMaps project. If `null` or `undefined` is provided, the function removes the current minimum pitch (i.e. sets it to 0). |

#### Returns

[`Map`](./map.md)

* * *

### setMinZoom()

> **setMinZoom**(`minZoom`?: `number`): [`Map`](./map.md)

Sets or clears the map’s minimum zoom level. If the map’s current zoom level is lower than the new minimum, the map will zoom to the new minimum.

It is not always possible to zoom out and reach the set `minZoom`. Other factors such as map height may restrict zooming. For example, if the map is 512px tall it will not be possible to zoom below zoom 0 no matter what the `minZoom` is set to.

A ErrorEvent event will be fired if minZoom is out of bounds.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `minZoom`? | `number` | The minimum zoom level to set (-2 - 24). If `null` or `undefined` is provided, the function removes the current minimum zoom (i.e. sets it to -2). |

#### Returns

[`Map`](./map.md)

#### Example

```ts
map.setMinZoom(12.25);
```

* * *

### setPadding()

> **setPadding**(`padding`: [`PaddingOptions`](../type-aliases/paddingoptions.md), `eventData`?: `any`): `this`

Sets the padding in pixels around the viewport.

Equivalent to `jumpTo({padding: padding})`.

Triggers the following events: `movestart` and `moveend`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `padding` | [`PaddingOptions`](../type-aliases/paddingoptions.md) | The desired padding. |
| `eventData`? | `any` | Additional properties to be added to event objects of events triggered by this method. |

#### Returns

`this`

#### Inherited from

`Camera.setPadding`

#### Example

Sets a left padding of 300px, and a top padding of 50px

```ts
map.setPadding({ left: 300, top: 50 });
```

* * *

### setPaintProperty()

> **setPaintProperty**(`layerId`: `string`, `name`: `string`, `value`: `any`, `options`: [`StyleSetterOptions`](../type-aliases/stylesetteroptions.md)): `this`

Sets the value of a paint property in the specified style layer.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `layerId` | `string` | The ID of the layer to set the paint property in. |
| `name` | `string` | The name of the paint property to set. |
| `value` | `any` | The value of the paint property to set. Must be of a type appropriate for the property, as defined in the [TrimbleMaps Style Specification](https://developer.trimblemaps.com/maps-sdk/style-spec/). Pass `null` to unset the existing value. |
| `options` | [`StyleSetterOptions`](../type-aliases/stylesetteroptions.md) | Options object. |

#### Returns

`this`

#### Example

```ts
map.setPaintProperty('my-layer', 'fill-color', '#faafee');
```

#### See

-   [Change a layer’s color with buttons](https://developer.trimblemaps.com/maps-sdk/examples/color-switcher/)
-   [Create a draggable point](https://developer.trimblemaps.com/maps-sdk/examples/drag-a-point/)

* * *

### setPitch()

> **setPitch**(`pitch`: `number`, `eventData`?: `any`): `this`

Sets the map’s pitch (tilt). Equivalent to `jumpTo({pitch: pitch})`.

Triggers the following events: `movestart`, `moveend`, `pitchstart`, and `pitchend`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `pitch` | `number` | The pitch to set, measured in degrees away from the plane of the screen (0-60). |
| `eventData`? | `any` | Additional properties to be added to event objects of events triggered by this method. |

#### Returns

`this`

#### Inherited from

`Camera.setPitch`

* * *

### setPixelRatio()

> **setPixelRatio**(`pixelRatio`: `number`): `void`

Sets the map’s pixel ratio. This allows to override `devicePixelRatio`. After this call, the canvas’ `width` attribute will be `container.clientWidth * pixelRatio` and its height attribute will be `container.clientHeight * pixelRatio`. Set this to null to disable `devicePixelRatio` override. Note that the pixel ratio actually applied may be lower to respect maxCanvasSize.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `pixelRatio` | `number` | The pixel ratio. |

#### Returns

`void`

* * *

### setPlacesVisibility()

> **setPlacesVisibility**(`isVisible`: `boolean`): [`Map`](./map.md)

Sets the visibility of the Places layer.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `isVisible` | `boolean` | A boolean indicating the visibility of the layer. |

#### Returns

[`Map`](./map.md)

Map `this`

#### Example

```ts
map.setPlacesVisibility(true);
```

* * *

### setRegion()

> **setRegion**(`region`: `string`): `void`

Set the map’s region using TrimbleMaps.Common.Region enumeration.

#### Parameters

| Parameter | Type |
| --- | --- |
| `region` | `string` |

#### Returns

`void`

Map `this`

* * *

### setRenderWorldCopies()

> **setRenderWorldCopies**(`renderWorldCopies`?: `boolean`): [`Map`](./map.md)

Sets the state of `renderWorldCopies`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `renderWorldCopies`? | `boolean` | If `true`, multiple copies of the world will be rendered side by side beyond -180 and 180 degrees longitude. If set to `false`: - When the map is zoomed out far enough that a single representation of the world does not fill the map’s entire container, there will be blank space beyond 180 and -180 degrees longitude. - Features that cross 180 and -180 degrees longitude will be cut in two (with one portion on the right edge of the map and the other on the left edge of the map) at every zoom level. `undefined` is treated as `true`, `null` is treated as `false`. |

#### Returns

[`Map`](./map.md)

#### Example

```ts
map.setRenderWorldCopies(true);
```

#### See

[Render world copies](../../examples/pages/render-world-copies/index.md)

* * *

### setSky()

> **setSky**(`sky`: `SkySpecification`): [`Map`](./map.md)

Loads sky and fog defined by SkySpecification onto the map. Note: The fog only shows when using the terrain 3D feature.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `sky` | `SkySpecification` | Sky properties to set. Must conform to the [MapLibre Style Specification](https://developer.trimblemaps.com/maps-sdk/style-spec/#sky). |

#### Returns

[`Map`](./map.md)

`this`

#### Example

```ts
map.setSky({ 'sky-color': '#00f' });
```

* * *

### setSprite()

> **setSprite**(`spriteUrl`: `string`, `options`: [`StyleSetterOptions`](../type-aliases/stylesetteroptions.md)): [`Map`](./map.md)

Sets the value of the style’s sprite property.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `spriteUrl` | `string` | Sprite URL to set. |
| `options` | [`StyleSetterOptions`](../type-aliases/stylesetteroptions.md) | Options object. |

#### Returns

[`Map`](./map.md)

#### Example

```ts
map.setSprite('YOUR_SPRITE_URL');
```

* * *

### setStyle()

> **setStyle**(`style`: `string` | `StyleSpecification`, `options`?: `object` & [`StyleSwapOptions`](../type-aliases/styleswapoptions.md) & [`StyleOptions`](../type-aliases/styleoptions.md)): `this`

Updates the map’s TrimbleMaps style object with a new value.

If a style is already set when this is used and options.diff is set to true, the map renderer will attempt to compare the given style against the map’s current state and perform only the changes necessary to make the map style match the desired state. Changes in sprites (images used for icons and patterns) and glyphs (fonts for label text) **cannot** be diffed. If the sprites or fonts used in the current style and the given style are different in any way, the map renderer will force a full update, removing the current style and building the given one from scratch.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `style` | `string` | `StyleSpecification` | A JSON object conforming to the schema described in the [TrimbleMaps Style Specification](https://developer.trimblemaps.com/maps-sdk/style-spec/), or a URL to such JSON. |
| `options`? | `object` & [`StyleSwapOptions`](../type-aliases/styleswapoptions.md) & [`StyleOptions`](../type-aliases/styleoptions.md) | The options object. |

#### Returns

`this`

#### Example

```ts
map.setStyle("https://demotiles.TrimbleMaps.org/style.json");

map.setStyle('https://demotiles.TrimbleMaps.org/style.json', {
  transformStyle: (previousStyle, nextStyle) => ({
      ...nextStyle,
      sources: {
          ...nextStyle.sources,
          // copy a source from previous style
          'osm': previousStyle.sources.osm
      },
      layers: [
          // background layer
          nextStyle.layers[0],
          // copy a layer from previous style
          previousStyle.layers[0],
          // other layers from the next style
          ...nextStyle.layers.slice(1).map(layer => {
              // hide the layers we don't need from demotiles style
              if (layer.id.startsWith('geolines')) {
                  layer.layout = {...layer.layout || {}, visibility: 'none'};
              // filter out US polygons
              } else if (layer.id.startsWith('coastline') || layer.id.startsWith('countries')) {
                  layer.filter = ['!=', ['get', 'ADM0_A3'], 'USA'];
              }
              return layer;
          })
      ]
  })
});
```

* * *

### setTerrain()

> **setTerrain**(`options`: `TerrainSpecification`): `this`

Loads a 3D terrain mesh, based on a “raster-dem” source.

Triggers the `terrain` event.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options` | `TerrainSpecification` | Options object. |

#### Returns

`this`

#### Example

```ts
map.setTerrain({ source: 'terrain' });
```

* * *

### setTransformRequest()

> **setTransformRequest**(`transformRequest`: [`RequestTransformFunction`](../type-aliases/requesttransformfunction.md)): `this`

Updates the requestManager’s transform request with a new function

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `transformRequest` | [`RequestTransformFunction`](../type-aliases/requesttransformfunction.md) | A callback run before the Map makes a request for an external URL. The callback can be used to modify the url, set headers, or set the credentials property for cross-origin requests. Expected to return an object with a `url` property and optionally `headers` and `credentials` properties |

#### Returns

`this`

#### Example

```ts
map.setTransformRequest((url: string, resourceType: string) => {});
```

* * *

### setZoom()

> **setZoom**(`zoom`: `number`, `eventData`?: `any`): `this`

Sets the map’s zoom level. Equivalent to `jumpTo({zoom: zoom})`.

Triggers the following events: `movestart`, `move`, `moveend`, `zoomstart`, `zoom`, and `zoomend`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `zoom` | `number` | The zoom level to set (0-20). |
| `eventData`? | `any` | Additional properties to be added to event objects of events triggered by this method. |

#### Returns

`this`

#### Inherited from

`Camera.setZoom`

#### Example

Zoom to the zoom level 5 without an animated transition

```ts
map.setZoom(5);
```

* * *

### snapToNorth()

> **snapToNorth**(`options`?: [`AnimationOptions`](../type-aliases/animationoptions.md), `eventData`?: `any`): `this`

Snaps the map so that north is up (0° bearing), if the current bearing is close enough to it (i.e. within the `bearingSnap` threshold).

Triggers the following events: `movestart`, `moveend`, and `rotate`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options`? | [`AnimationOptions`](../type-aliases/animationoptions.md) | Options object |
| `eventData`? | `any` | Additional properties to be added to event objects of events triggered by this method. |

#### Returns

`this`

#### Inherited from

`Camera.snapToNorth`

* * *

### stop()

> **stop**(): `this`

Stops any animated transition underway.

#### Returns

`this`

#### Inherited from

`Camera.stop`

* * *

### toggle3dBuildingVisibility()

> **toggle3dBuildingVisibility**(): [`Map`](./map.md)

Toggles the visibility of the 3D building layer.

#### Returns

[`Map`](./map.md)

Map `this`

* * *

### togglePlacesVisibility()

> **togglePlacesVisibility**(): [`Map`](./map.md)

Toggles the visibility of the places layer.

#### Returns

[`Map`](./map.md)

Map `this`

* * *

### triggerRepaint()

> **triggerRepaint**(): `void`

Trigger the rendering of a single frame. Use this method with custom layers to repaint the map when the layer changes. Calling this multiple times before the next frame is rendered will still result in only a single frame being rendered.

#### Returns

`void`

#### Example

```ts
map.triggerRepaint();
```

#### See

-   [Add a 3D model](https://developer.trimblemaps.com/maps-sdk/examples/add-3d-model/)
-   [Add an animated icon to the map](../../examples/pages/add-image-animated/index.md)

* * *

### unproject()

> **unproject**(`point`: [`PointLike`](../type-aliases/pointlike.md)): [`LngLat`](./lnglat.md)

Returns a [LngLat](./lnglat.md) representing geographical coordinates that correspond to the specified pixel coordinates.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `point` | [`PointLike`](../type-aliases/pointlike.md) | The pixel coordinates to unproject. |

#### Returns

[`LngLat`](./lnglat.md)

The [LngLat](./lnglat.md) corresponding to `point`.

#### Example

```ts
map.on('click', (e) => {
  // When the map is clicked, get the geographic coordinate.
  let coordinate = map.unproject(e.point);
});
```

* * *

### updateImage()

> **updateImage**(`id`: `string`, `image`: `ImageBitmap` | `HTMLImageElement` | `ImageData` | [`StyleImageInterface`](../interfaces/styleimageinterface.md) | `object`): `this`

Update an existing image in a style. This image can be displayed on the map like any other icon in the style’s sprite using the image’s ID with [`icon-image`](../../style-specification/pages/layers/index.md#layout-symbol-icon-image), [`background-pattern`](../../style-specification/pages/layers/index.md#paint-background-background-pattern), [`fill-pattern`](../../style-specification/pages/layers/index.md#paint-fill-fill-pattern), or [`line-pattern`](../../style-specification/pages/layers/index.md#paint-line-line-pattern).

An ErrorEvent will be fired if the image parameter is invald.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | The ID of the image. |
| `image` | `ImageBitmap` | `HTMLImageElement` | `ImageData` | [`StyleImageInterface`](../interfaces/styleimageinterface.md) | `object` | The image as an `HTMLImageElement`, `ImageData`, `ImageBitmap` or object with `width`, `height`, and `data` properties with the same format as `ImageData`. |

#### Returns

`this`

#### Example

```ts
// If an image with the ID 'cat' already exists in the style's sprite,
// replace that image with a new image, 'other-cat-icon.png'.
if (map.hasImage('cat')) map.updateImage('cat', './other-cat-icon.png');
```

* * *

### zoomIn()

> **zoomIn**(`options`?: [`AnimationOptions`](../type-aliases/animationoptions.md), `eventData`?: `any`): `this`

Increases the map’s zoom level by 1.

Triggers the following events: `movestart`, `move`, `moveend`, `zoomstart`, `zoom`, and `zoomend`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options`? | [`AnimationOptions`](../type-aliases/animationoptions.md) | Options object |
| `eventData`? | `any` | Additional properties to be added to event objects of events triggered by this method. |

#### Returns

`this`

#### Inherited from

`Camera.zoomIn`

#### Example

Zoom the map in one level with a custom animation duration

```ts
map.zoomIn({duration: 1000});
```

* * *

### zoomOut()

> **zoomOut**(`options`?: [`AnimationOptions`](../type-aliases/animationoptions.md), `eventData`?: `any`): `this`

Decreases the map’s zoom level by 1.

Triggers the following events: `movestart`, `move`, `moveend`, `zoomstart`, `zoom`, and `zoomend`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `options`? | [`AnimationOptions`](../type-aliases/animationoptions.md) | Options object |
| `eventData`? | `any` | Additional properties to be added to event objects of events triggered by this method. |

#### Returns

`this`

#### Inherited from

`Camera.zoomOut`

#### Example

Zoom the map out one level with a custom animation offset

```ts
map.zoomOut({offset: [80, 60]});
```

* * *

### zoomTo()

> **zoomTo**(`zoom`: `number`, `options`?: [`AnimationOptions`](../type-aliases/animationoptions.md), `eventData`?: `any`): `this`

Zooms the map to the specified zoom level, with an animated transition.

Triggers the following events: `movestart`, `move`, `moveend`, `zoomstart`, `zoom`, and `zoomend`.

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `zoom` | `number` | The zoom level to transition to. |
| `options`? | [`AnimationOptions`](../type-aliases/animationoptions.md) | Options object |
| `eventData`? | `any` | Additional properties to be added to event objects of events triggered by this method. |

#### Returns

`this`

#### Inherited from

`Camera.zoomTo`

#### Example

```ts
// Zoom to the zoom level 5 without an animated transition
map.zoomTo(5);
// Zoom to the zoom level 8 with an animated transition
map.zoomTo(8, {
  duration: 2000,
  offset: [100, 50]
});
```

## Properties

### boxZoom

> **boxZoom**: [`BoxZoomHandler`](./boxzoomhandler.md)

The map’s [BoxZoomHandler](./boxzoomhandler.md), which implements zooming using a drag gesture with the Shift key pressed. Find more details and examples using `boxZoom` in the [BoxZoomHandler](./boxzoomhandler.md) section.

* * *

### cancelPendingTileRequestsWhileZooming

> **cancelPendingTileRequestsWhileZooming**: `boolean`

The map’s property which determines whether to cancel, or retain, tiles from the current viewport which are still loading but which belong to a farther (smaller) zoom level than the current one.

-   If `true`, when zooming in, tiles which didn’t manage to load for previous zoom levels will become canceled. This might save some computing resources for slower devices, but the map details might appear more abruptly at the end of the zoom.
-   If `false`, when zooming in, the previous zoom level(s) tiles will progressively appear, giving a smoother map details experience. However, more tiles will be rendered in a short period of time.

#### Default Value

```ts
true
```

* * *

### cooperativeGestures

> **cooperativeGestures**: [`CooperativeGesturesHandler`](./cooperativegestureshandler.md)

The map’s [CooperativeGesturesHandler](./cooperativegestureshandler.md), which allows the user to see cooperative gesture info when user tries to zoom in/out. Find more details and examples using `cooperativeGestures` in the [CooperativeGesturesHandler](./cooperativegestureshandler.md) section.

* * *

### doubleClickZoom

> **doubleClickZoom**: [`DoubleClickZoomHandler`](./doubleclickzoomhandler.md)

The map’s [DoubleClickZoomHandler](./doubleclickzoomhandler.md), which allows the user to zoom by double clicking. Find more details and examples using `doubleClickZoom` in the [DoubleClickZoomHandler](./doubleclickzoomhandler.md) section.

* * *

### dragPan

> **dragPan**: [`DragPanHandler`](./dragpanhandler.md)

The map’s [DragPanHandler](./dragpanhandler.md), which implements dragging the map with a mouse or touch gesture. Find more details and examples using `dragPan` in the [DragPanHandler](./dragpanhandler.md) section.

* * *

### dragRotate

> **dragRotate**: [`DragRotateHandler`](./dragrotatehandler.md)

The map’s [DragRotateHandler](./dragrotatehandler.md), which implements rotating the map while dragging with the right mouse button or with the Control key pressed. Find more details and examples using `dragRotate` in the [DragRotateHandler](./dragrotatehandler.md) section.

* * *

### keyboard

> **keyboard**: [`KeyboardHandler`](./keyboardhandler.md)

The map’s [KeyboardHandler](./keyboardhandler.md), which allows the user to zoom, rotate, and pan the map using keyboard shortcuts. Find more details and examples using `keyboard` in the [KeyboardHandler](./keyboardhandler.md) section.

* * *

### scrollZoom

> **scrollZoom**: [`ScrollZoomHandler`](./scrollzoomhandler.md)

The map’s [ScrollZoomHandler](./scrollzoomhandler.md), which implements zooming in and out with a scroll wheel or trackpad. Find more details and examples using `scrollZoom` in the [ScrollZoomHandler](./scrollzoomhandler.md) section.

* * *

### touchPitch

> **touchPitch**: [`TwoFingersTouchPitchHandler`](./twofingerstouchpitchhandler.md)

The map’s [TwoFingersTouchPitchHandler](./twofingerstouchpitchhandler.md), which allows the user to pitch the map with touch gestures. Find more details and examples using `touchPitch` in the [TwoFingersTouchPitchHandler](./twofingerstouchpitchhandler.md) section.

* * *

### touchZoomRotate

> **touchZoomRotate**: [`TwoFingersTouchZoomRotateHandler`](./twofingerstouchzoomrotatehandler.md)

The map’s [TwoFingersTouchZoomRotateHandler](./twofingerstouchzoomrotatehandler.md), which allows the user to zoom or rotate the map with touch gestures. Find more details and examples using `touchZoomRotate` in the [TwoFingersTouchZoomRotateHandler](./twofingerstouchzoomrotatehandler.md) section.

* * *

### transformCameraUpdate

> **transformCameraUpdate**: [`CameraUpdateTransformFunction`](../type-aliases/cameraupdatetransformfunction.md)

A callback used to defer camera updates or apply arbitrary constraints. If specified, this Camera instance can be used as a stateless component in React etc.

#### Inherited from

`Camera.transformCameraUpdate`

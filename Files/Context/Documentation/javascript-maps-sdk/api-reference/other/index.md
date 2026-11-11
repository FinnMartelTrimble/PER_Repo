---
title: "@trimblemaps/trimblemaps-draw 1.0.0 | Documentation"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/draw-tool/"
section: "api-reference"
api_category: "other"
sdk_version: null
fetched_at: "2026-11-03T23:51:29.621Z"
---
[JavaScript Maps SDK](https://developer.trimblemaps.com/maps-sdk/guide/)

-   [Developer Guide](../../developer-guide/pages/overview/index.md)
-   [API](../other-maps-sdk-api/index.md)
-   [Examples](../../examples/pages/index.md)
-   [Style Specification](../../style-specification/pages/introduction/index.md)
-   [Release Notes](https://developer.trimblemaps.com/maps-sdk/release-notes/)
-   [Legal](https://developer.trimblemaps.com/maps-sdk/legal/license/)

[Trimble Maps JavaScript 1.0.0](https://developer.trimblemaps.com/trimble-maps/2.0/api/)

-   [Draw Tool Add-on](#draw-tool-add-on)
-   [Draw ▸](#draw)

    -   Static members
    -   [.modes](#drawmodes)

    -   Instance members
    -   [#getFeatureIdsAt](#drawgetfeatureidsat)
    -   [#getSelectedIds](#drawgetselectedids)
    -   [#getSelected](#drawgetselected)
    -   [#getSelectedPoints](#drawgetselectedpoints)
    -   [#set](#drawset)
    -   [#add](#drawadd)
    -   [#get](#drawget)
    -   [#getAll](#drawgetall)
    -   [#delete](#drawdelete)
    -   [#deleteAll](#drawdeleteall)
    -   [#changeMode](#drawchangemode)
    -   [#getMode](#drawgetmode)
    -   [#trash](#drawtrash)
    -   [#combineFeatures](#drawcombinefeatures)
    -   [#uncombineFeatures](#drawuncombinefeatures)
    -   [#setFeatureProperty](#drawsetfeatureproperty)

    -   Events
    -   [draw.create ⓔ](#draweventdrawcreate)
    -   [draw.delete ⓔ](#draweventdrawdelete)
    -   [draw.combine ⓔ](#draweventdrawcombine)
    -   [draw.uncombine ⓔ](#draweventdrawuncombine)
    -   [draw.update ⓔ](#draweventdrawupdate)
    -   [draw.selectionchange ⓔ](#draweventdrawselectionchange)
    -   [draw.modechange ⓔ](#draweventdrawmodechange)
    -   [draw.render ⓔ](#draweventdrawrender)
    -   [draw.actionable ⓔ](#draweventdrawactionable)

## Draw Tool Add-on

Draw tool allows us to draw on a map.

### Draw[](#draw)

```
new Draw(options: Object)
```

###### Parameters

`options` `([Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object))`

| Name | Type | Description |
| --- | --- | --- |
| `options.keybindings` | `[boolean](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Boolean)` (default: `true`) | Whether or not to enable keyboard interactions for drawing. |
| `options.touchEnabled` | `[boolean](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Boolean)` (default: `true`) | Whether or not to enable touch interactions for drawing. |
| `options.boxSelect` | `[boolean](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Boolean)` (default: `true`) | Whether or not to enable box selection of features with `shift` + `click` + drag. If `false` , `shift` + `click` + drag zooms into an area. |
| `options.clickBuffer` | `[number](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Number)` (default: `2`) | Number of pixels around any feature or vertex (in every direction) that will respond to a click. |
| `options.touchBuffer` | `[number](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Number)` (default: `25`) | Number of pixels around any feature of vertex (in every direction) that will respond to a touch. |
| `options.controls` | `[Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object)` | Hide or show individual controls. Each property's name is a control, and value is a boolean indicating whether the control is on or off. Available control names are `point` , `line_string` , `polygon` , `trash` , `combine_features` and `uncombine_features` . By default, all controls are on. To change that default, use `displayControlsDefault` . |
| `options.displayControlsDefault` | `[boolean](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Boolean)` (default: `true`) | The default value for `controls` . For example, if you would like all controls to be off by default, and specify an allowed list with `controls` , use `displayControlsDefault` : `false` . |
| `options.styles` | `[Array](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array)<[Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object)>` | An array of map style objects. By default, the addon provides a map style for you. |
| `options.modes` | `[Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object)` | Override the default modes with your own. `Draw.modes` can be used to see the default values. |
| `options.defaultMode` | `modes` (default: `Draw.modes.SIMPLE_SELECT`) | The initial/starting mode of the addon. |
| `options.userProperties` | `[boolean](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Boolean)` (default: `false`) | Whether or not the properties of a feature will also be available for styling and prefixed with `user_` , e.g., `['==', 'user_custom_label', 'Example']` |

###### Example

```

    const drawControl = new TrimbleMapsControl.Draw({
   defaultMode: TrimbleMapsControl.Draw.modes.DRAW_POLYGON,
   userProperties: true
});
map.addControl(drawControl);
```

###### Static Members

▸ modes

Available modes for the Draw addon.

```
modes
```

###### Properties

`SIMPLE_SELECT` `([string](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String))` : `Draw.modes.SIMPLE_SELECT`

`DIRECT_SELECT` `([string](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String))` : `Draw.modes.DIRECT_SELECT`

`DRAW_LINE_STRING` `([string](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String))` : `Draw.modes.DRAW_LINE_STRING`

`DRAW_POLYGON` `([string](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String))` : `Draw.modes.DRAW_POLYGON`

`DRAW_POINT` `([string](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String))` : `Draw.modes.DRAW_POINT`

###### Instance Members

▸ getFeatureIdsAt(point)

Returns an array of feature ids for features currently rendered at the specified point.

The point argument requires x, y coordinates from pixel space, rather than longitude, latitude coordinates. With this function, you can use the coordinates provided by mouse events to get information.

```
getFeatureIdsAt(point: Point): Array<string>
```

###### Parameters

`point` `(Point)`

###### Returns

`[Array](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array)<[string](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String)>`:

▸ getSelectedIds()

Returns an array of feature ids for features currently selected.

```
getSelectedIds(): Array<string>
```

###### Returns

`[Array](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array)<[string](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String)>`:

▸ getSelected()

Returns a GeoJSON FeatureCollection of all the features currently selected.

```
getSelected(): FeatureCollection
```

###### Returns

`FeatureCollection`:

▸ getSelectedPoints()

Returns a GeoJSON FeatureCollection of Points representing all the vertices currently selected.

```
getSelectedPoints(): FeatureCollection
```

###### Returns

`FeatureCollection`:

▸ set(featureCollection)

Sets the addon's features to those in the specified FeatureCollection.

Performs whatever delete, create, and update actions are necessary to make the addon's features match the specified FeatureCollection. Effectively, this is the same as `deleteAll()` followed by `add(featureCollection)` except that it does not affect performance as much.

```
set(featureCollection: FeatureCollection): Array<string>
```

###### Parameters

`featureCollection` `(FeatureCollection)`

###### Returns

`[Array](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array)<[string](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String)>`:

▸ add(geojson)

This method takes either a GeoJSON Feature, FeatureCollection, or Geometry and adds it to the addon. It returns an array of ids for interacting with the added features. If a feature does not have its own id, one is automatically generated.

The supported GeoJSON feature types are supported: `Point`, `LineString`, `Polygon`, `MultiPoint`, `MultiLineString`, and `MultiPolygon`.

If you `add()` a feature with an id that is already in use, the existing feature will be updated and no new feature will be added.

```
add(geojson: Object): Array<string>
```

###### Parameters

`geojson` `([Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object))`

###### Returns

`[Array](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array)<[string](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String)>`:

▸ get(id)

Returns the GeoJSON feature in addon with the specified id, or `undefined` if the id matches no feature.

```
get(id: string): (Feature | undefined)
```

###### Parameters

`id` `([string](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String))`

###### Returns

`(Feature | [undefined](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/undefined))`:

▸ getAll()

Returns a FeatureCollection of all features.

```
getAll(): FeatureCollection
```

###### Returns

`FeatureCollection`:

▸ delete(featureIds)

Removes features with the specified ids. Returns the addon instance for chaining.

In `direct_select` mode, deleting the active feature will exit that mode and revert to the `simple_select` mode.

```
delete(featureIds: (string | Array<string>)): Draw
```

###### Parameters

`featureIds` `(([string](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String) | [Array](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array)<[string](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String)>))`

###### Returns

`[Draw](#draw)`:

▸ deleteAll()

Removes all features. Returns the addon instance for chaining.

```
deleteAll(): Draw
```

###### Returns

`[Draw](#draw)`:

▸ changeMode(mode, modeOptions)

Changes the addon to another mode. Returns the addon instance for chaining.

The mode argument must be one of the mode names enumerated in `modes`.

`simple_select`, `direct_select`, and `draw_line_string` modes accept an `options` object.

```
changeMode(mode: any, modeOptions: Object): Draw
```

###### Parameters

`mode` `(any)`

`modeOptions` ``([Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object) = `{}`)``

###### Returns

`[Draw](#draw)`:

###### Example

```

    // `simple_select` options
{
  // Array of ids of features that will be initially selected
  featureIds: Array<string>
}
```

```

    // `direct_select` options
{
  // The id of the feature that will be directly selected (required)
  featureId: string
}
```

```

    // `draw_line_string` options
{
  // The id of the LineString to continue drawing
  featureId: string,
  // The point to continue drawing from
  from: Feature<Point>|Point|Array<number>
}
```

▸ getMode()

Returns the addon's current mode

```
getMode(): string
```

###### Returns

`[string](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String)`:

▸ trash()

Invokes the current mode's trash action. Returns the addon instance for chaining.

In `simple_select` mode, this deletes all selected features.

In `direct_select` mode, this deletes the selected vertices.

In drawing modes, this cancels drawing and reverts the addon to `simple_select` mode.

If you want to delete features regardless of the current mode, use the `delete` or `deleteAll` function.

```
trash(): Draw
```

###### Returns

`[Draw](#draw)`:

▸ combineFeatures()

Invokes the current mode's combineFeatures action. Returns the addon instance for chaining.

In `simple_select` mode, this combines all selected features into a single Multi\* feature, as long as they are all of the same geometry type. For example two LineStrings will become a MultiLineString.

Calling this function when features of different geometry types are selected will not cause any changes.

In `direct_select` mode and drawing modes, no action is taken.

```
combineFeatures(): Draw
```

###### Returns

`[Draw](#draw)`:

▸ uncombineFeatures()

Invokes the current mode's uncombineFeatures action. Returns the addon instance for chaining.

In `simple_select` mode, this splits each selected Multi\* feature into its component feature parts, and leaves non-multifeatures untouched. For example a MultiLineString of three parts will become LineString, LineString, LineString.

In the `direct_select` and drawing modes, no action is taken.

```
uncombineFeatures(): Draw
```

###### Returns

`[Draw](#draw)`:

▸ setFeatureProperty(featureId, property, value)

Sets the value of a property on the feature with the specified id. Returns the addon instance for chaining.

This can be helpful if you are using addon features as your primary data store in your application.

```
setFeatureProperty(featureId: string, property: string, value: any): Draw
```

###### Parameters

`featureId` `([string](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String))`

`property` `([string](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String))`

`value` `(any)`

###### Returns

`[Draw](#draw)`:

###### Events

▸ draw.create

Fired when a feature is created.

```
draw.create
```

###### Properties

`data` `([Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object))`

-   `data.features` [Array](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array)<[Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object)\>

    Array of GeoJSON objects representing the features that were created.

▸ draw.delete

Fired when one or more features are deleted.

```
draw.delete
```

###### Properties

`data` `([Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object))`

-   `data.features` [Array](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array)<[Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object)\>

    Array of GeoJSON objects representing the features that were deleted.

▸ draw.combine

Fired when features are combined.

```
draw.combine
```

###### Properties

`data` `([Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object))`

-   `data.deletedFeatures` [Array](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array)<[Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object)\>

    Array of deleted features (those incorporated into new multifeatures).

-   `data.createdFeatures` [Array](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array)<[Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object)\>

    Array of created multifeatures.

▸ draw.uncombine

Fired when features are uncombined.

```
draw.uncombine
```

###### Properties

`data` `([Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object))`

-   `data.deletedFeatures` [Array](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array)<[Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object)\>

    Array of deleted multifeatures (split into features).

-   `data.createdFeatures` [Array](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array)<[Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object)\>

    Array of created features.

▸ draw.update

Fired when one or more features are updated.

```
draw.update
```

###### Properties

`data` `([Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object))`

-   `data.features` [Array](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array)<[Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object)\>

    Array of features that were updated.

-   `data.action` [string](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String)

    Name of the action that triggered the update.

▸ draw.selectionchange

Fired when the selection is changed (i.e. one or more features are selected or deselected).

```
draw.selectionchange
```

###### Properties

`data` `([Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object))`

-   `data.features` [Array](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array)<[Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object)\>

    Array of features that are selected after the change.

▸ draw.modechange

Fired when the mode is changed.

```
draw.modechange
```

###### Properties

`data` `([Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object))`

-   `data.mode` [string](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String)

    The next mode, i.e. the mode that the addon is changing to.

▸ draw.render

Fired just after the addon calls setData() on the map. This does not imply that the set data call has finished updating the map, just that the map is being updated.

```
draw.render
```

▸ draw.actionable

Fired as the state of the addon changes to enable and disable different actions.

```
draw.actionable
```

###### Properties

`actions` `([Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object))`

-   `actions.trash` [boolean](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Boolean)
-   `actions.combineFeatures` [boolean](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Boolean)
-   `actions.uncombineFeatures` [boolean](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Boolean)

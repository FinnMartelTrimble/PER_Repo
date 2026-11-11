---
title: "VectorMarkers"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/docs/layers/vectormarkers/"
section: "developer-guide"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:37:26.794Z"
---
# VectorMarkers

Upgrade to Maps SDK v4 for a better mapping experience. [Learn more](../../../../../../versioned-guides/v4/v4-overview/index.md).

The `ALKMaps.Layer.VectorMarkers` layer is a new layer available in version 1.2. The VectorMarkers layer incorporates many of the desirable attributes of markers and the `ALKMaps.Layer.Markers` layer without having many of the limitations that come with using regular markers. Markers on the VectorMarkers layer can have popups, can be styled from a list of premade types or custom styled to your own specifications, and unlike the `ALKMaps.Layer.Markers` layer the `ALKMaps.Layer.VectorMarkers` layer can be used interactively in conglomeration with multiple layers.

### Create a New Marker

You can add a new marker to your VectorMarkers layer using the `createMarker` function. The three parameters are a `ALKMaps.LonLat` object, an attributes object, and an optional style object for custom styling. The list of possible attributes is laid out in the table below.

| Parameter | Type | Description |
| --- | --- | --- |
| isMarker | `Boolean` | This is a Read-Only attribute set to true by the system. |
| markerType | `String` |
-   Default - ![Create a New Marker](../../../img/marker.png)

-   "blue" - ![Create a New Marker](../../../img/marker_blue.png)

-   "green" - ![Create a New Marker](../../../img/marker_green.png)

-   "gold" - ![Create a New Marker](../../../img/marker_gold.png)

-   "custom" - Styled using the VectorMarker layer's `ALKMaps.StyleMap`

 |
| popupSize | `ALKMaps.Size` | Specifies size of the marker's popup. (Optional) |
| popupContentHTML | `String` | HTML string used to populate the contents of the marker popup. (Optional) |
| anchor | `Object` | Object used to anchor the popup. The anchor parameter has two properties, size `ALKMaps.Size` and offset `ALKMaps.Pixel`. (Optional) |
| overflow | `String` | Setting for popup overflow style e.g. 'auto' (Optional) |

### Using a Basic markerType

This example demonstrates how to create a VectorMarker with a popup using one of the basic markerTypes.

```text
//ALKMaps.APIKey = "YOUR_KEY_HERE";

var map = new ALKMaps.Map("map", { displayProjection: new ALKMaps.Projection("EPSG:4326") });
var layer = new ALKMaps.Layer.BaseMap( "ALK Maps", {style: ALKMaps.STYLE.LIGHTNESS}, {displayInLayerSwitcher: false});
var vectorMarkers = new ALKMaps.Layer.VectorMarkers("Vector Markers");
map.addLayers([layer,vectorMarkers]);

var center = new ALKMaps.LonLat(-73.996009, 40.729567).transform(new ALKMaps.Projection("EPSG:4326"), map.getProjectionObject());
map.setCenter(center, 9);
var vm = vectorMarkers.createMarker(center,  {
  markerType: "green",
  popupSize: new ALKMaps.Size(200, 80),
  popupContentHTML: "<p><b>Driver status:</b> Dispatched<br/><b>Cell Phone:</b>87654321<br/></p>",
  anchor: { size: new ALKMaps.Size(21,25), offset: new ALKMaps.Pixel(-5,-30)},
  overflow: 'auto'
});

// Sample code for adding popup.
// At the bottom of the page, sample code shows how to add popup by handling feature click or over event.
var vmPopup = vm.createPopup(true);
map.addPopup(vmPopup);
```

### Using The Style Parameter

This example demonstrates how to create and style a VectorMarker using the style parameter. If using the style parameter, you do not need to specify a `markerType`.

```text
//ALKMaps.APIKey = "YOUR_KEY_HERE";

var map = new ALKMaps.Map("map", {
  displayProjection: new ALKMaps.Projection("EPSG:4326")
});
var layer = new ALKMaps.Layer.BaseMap(
  "ALK Maps",
  { style: ALKMaps.STYLE.LIGHTNESS },
  { displayInLayerSwitcher: false }
);
var vectorMarkers = new ALKMaps.Layer.VectorMarkers("Vector Markers");
map.addLayers([layer, vectorMarkers]);

var center = new ALKMaps.LonLat(-73.996009, 40.729567).transform(
  new ALKMaps.Projection("EPSG:4326"),
  map.getProjectionObject()
);
map.setCenter(center, 9);

var vm = vectorMarkers.createMarker(
  center,
  {},
  {
    externalGraphic: "https://maps.trimble.com/img/alk-logo-icon.png",
    graphicHeight: 30,
    graphicWidth: 30,
    graphicXOffset: -11,
    graphicYOffset: -25
  }
);
```

### Using Custom markerType

This example demonstrates the use of a “custom” `markerType`, by adding a styleMap to your VectorMarkers layer.

```text
//ALKMaps.APIKey = "YOUR_KEY_HERE";

var map = new ALKMaps.Map("map", { displayProjection: new ALKMaps.Projection("EPSG:4326") });
var layer = new ALKMaps.Layer.BaseMap( "ALK Maps", {style: ALKMaps.STYLE.LIGHTNESS}, {displayInLayerSwitcher: false});

var markerStyle = new ALKMaps.Style({
  externalGraphic: ALKMaps.IMAGE.TRUCK_GREEN,
    graphicHeight: "${zoom}",
    graphicWidth: "${zoom}"
},{
  context: {
    zoom: function(feature){
      return map.getZoom() * 3.33;
    }
  }
});

markerStyleMap = new ALKMaps.StyleMap({
  default: markerStyle
});

var vectorMarkers = new ALKMaps.Layer.VectorMarkers("Vector Markers", {
  styleMap: markerStyleMap
});
map.addLayers([layer,vectorMarkers]);

var center = new ALKMaps.LonLat(-73.996009, 40.729567).transform(new ALKMaps.Projection("EPSG:4326"), map.getProjectionObject());
map.setCenter(center, 9);

var vm = vectorMarkers.createMarker(center,  {markerType: "custom"});
```

### FeatureEvent

In order to accommodate the need for the same interactive capabilities seen in the `ALKMaps.Layer.Markers` layer with the new `ALKMaps.Layer.VectorMarkers` layer, a new control was created. The `ALKMaps.Control.FeatureEvent` control allows you to control event handling over multiple layers.

The feature event control can be used on the `ALKMaps.Layer.Vector` and `ALKMaps.Layer.Routing` layers as well, but by default every VectorMarker comes with the attribute `isMarker` set to true. This allows you to filter out other feature events using the `featureAttributesFilter`, so that only VectorMarkers are affected.

For further information on the `ALKMaps.Control.FeatureEvent` control, please visit the FeatureEvent section of the Controls guide page: FeatureEvent

```js
var eventSelect = new ALKMaps.Control.FeatureEvent(
  [vectorMarkersLayer, routingLayer],
  {
    featureAttributesFilter: [{property: "isMarker", value: true}]
  }
);
map.addControls([eventSelect]);
eventSelect.activate();

// Display VectorMarker popup on click
var clickHandler = function (event) {
  event.feature.createPopup(true);
  // passing true will cause the popup to be displayed with a close button.
  map.addPopup(event.feature.popup, true);
  // passing true for the second parameter will cause all other popups to close when this popup is opened.
  event.feature.popup.show();
};
vectorMarkersLayer.events.register("featureclicked", this, clickHandler);
```

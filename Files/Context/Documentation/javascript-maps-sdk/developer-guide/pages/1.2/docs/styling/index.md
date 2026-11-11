---
title: "Styling"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/docs/styling/"
section: "developer-guide"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:42:29.075Z"
---
# Styling

Upgrade to Maps SDK v4 for a better mapping experience. [Learn more](../../../../../versioned-guides/v4/v4-overview/index.md).

The Style and StyleMap objects are used to control the styling of features in Vector Layer, such as Points, Lines, Vector Arrows, Linear Rings, Polygons and Clusters.

Basically, there are 3 different ways to define styles.

### Vector Style

You can define the style for a specific vector during declaration as the code sample below:

```text
//ALKMaps.APIKey = "YOUR_KEY_HERE";

var map = new ALKMaps.Map("map");
var layer = new ALKMaps.Layer.BaseMap( "ALK Maps", {}, {displayInLayerSwitcher: false});
var vectorLayer = new ALKMaps.Layer.Vector("Vector Layer");
map.addLayers([layer,vectorLayer]);
map.setCenter(new ALKMaps.LonLat(-74.655522, 40.367494).transform(new ALKMaps.Projection("EPSG:4326"), map.getProjectionObject()), 8);
var pointFeature = new ALKMaps.Feature.Vector(
  new ALKMaps.Geometry.Point(-74.655522, 40.367494).transform(new ALKMaps.Projection("EPSG:4326"), map.getProjectionObject()),
  null,
  {
    pointRadius: 10,
    fillColor: "#4444FF",
    label: "Store #463",
    labelYOffset: 20,
    fontWeight: "bold",
    fontColor: "#0000AA"
  }
);
var lineFeature = new ALKMaps.Feature.Vector(
  new ALKMaps.Geometry.LineString([
  new ALKMaps.Geometry.Point(-75.675522, 40.317494).transform(new ALKMaps.Projection("EPSG:4326"), map.getProjectionObject()),
  new ALKMaps.Geometry.Point(-76.177727, 39.924195).transform(new ALKMaps.Projection("EPSG:4326"), map.getProjectionObject())
  ]),
  null,
  {
    strokeColor: "#EE33EE",
    strokeWidth: 10
  }
);
vectorLayer.addFeatures([pointFeature, lineFeature]);
```

### Layer Style

The Vector Layer itself can have style. The style will apply to all features in this layer. An example static style for Vector layer:

```js
var layer = new ALKMaps.Layer.Vector("ALKMaps Vector",
  {},
    style: new ALKMaps.Style({
      // define style here
  })
);
```

Apart from static style, you can define a style function that passes in the layer’s feature objects:

```js
var layer = new ALKMaps.Layer.Vector("ALKMaps Vector",
  {},
    style: function(feature)({
      // define style here
      if (feature.get('class') === "redClass"){
        var styles = new ALKMaps.Style({
          fillColor: "red"
        })
        return styles;
        }
    })
  );
```

If you want to use a property value in the features, the common way is to use the attribute replacement syntax. For example, if you have a predefined `featureColor` property in your feature, you can do:

```js
var layer = new ALKMaps.Layer.Vector("ALKMaps Vector",
    {},
    style: new ALKMaps.Style({
        // define style here
        fillColor: '$featureColor'
    })
);
```

### StyleMap

A StyleMap is used with Vector layers to define styles for various rendering intents. The example here shows how to use StyleMap to style features with rule based styling. The styleMap here has different styles defined for the `"default"` and `"select"` intents.

Below is an example showing how to customize and differentiate styles based on feature’s Latitude, as well as how to define style for `"select"` rendering intents.

```text
//ALKMaps.APIKey = "YOUR_KEY_HERE";

var map = new ALKMaps.Map("map");
var baseLayer = new ALKMaps.Layer.BaseMap("ALK Maps",
  {}, { displayInLayerSwitcher: false, wrapDateLine: true });

// Define styles for default rendering intents. Different color based on the lonlat of the feature.
var defaultPointStyle = new ALKMaps.Style(
  {
    strokeColor: "#116666",
    pointRadius: "8",
    strokeWidth: 2,
    fillColor: "${fill}"
  },
  {
    context: {
      fill: function(feature) {
        return (feature.lonlat.lat > 0) ? "#99EEEE" : "#66AAAA";
      }
    }
  }
);

// Define styles for select rendering intents.
var selectPointStyle = new ALKMaps.Style({
  strokeColor: "#3399ff",
  fillColor: "#ffcc00",
  label: "selected",
  labelYOffset: "20"
});

// Define styleMap.
var pointStyleMap = new ALKMaps.StyleMap({
  default: defaultPointStyle,
  select: selectPointStyle
});

// Create vector layer with customized styleMap.
var vectorLayer = new ALKMaps.Layer.Vector("Vector Layer", {
  styleMap: pointStyleMap
});
map.addLayers([baseLayer, vectorLayer]);
map.setCenter(new ALKMaps.LonLat(0, 0).transform(new ALKMaps.Projection("EPSG:4326"), map.getProjectionObject()), 1);

// Add 30 random points to the map.
var featureArray = [];
for (var i = 0; i < 30; i++) {
  var lon = 360 * Math.random() - 180;
  var lat = 180 * Math.random() - 90;
  var pointFeature = new ALKMaps.Feature.Vector(
    new ALKMaps.Geometry.Point(lon, lat).transform(new ALKMaps.Projection("EPSG:4326"), map.getProjectionObject())
  );
  pointFeature.lonlat = new ALKMaps.LonLat(lon, lat);
  featureArray.push(pointFeature);
}
vectorLayer.addFeatures(featureArray);

var select = new ALKMaps.Control.SelectFeature(vectorLayer, { hover: true });
map.addControl(select);
select.activate();
```

### Style Classes Properties

The table below lists some commonly used properties for Style class. For comprehensive version, please see the ALK Maps API Documentation under feature/vector section.

| Option | Type | Description |
| --- | --- | --- |
| `fill` | `Boolean` | Set to `false` if no fill is desired. |
| `fillColor` | `String` | This is a RGB hex color used for filling in Polygons(e.g. "#FF0000" for red). It is also used in the center of marks for points: the interior color of circles or other shapes. It is not used if an externalGraphic is applied to a point. Default is `#ee9900`. |
| `fillOpacity` | `Number` | This is the opacity used for filling in Polygons(range 0-1). It is also used in the center of marks for points: the interior color of circles or other shapes. It is not used if an externalGraphic is applied to a point. Default is `0.4`. |
| `stroke` | `Boolean` | Set to `false` if no stroke is desired. |
| `strokeColor` | `String` | This is a RGB hex color of the line on features(e.g. "#FF0000" for red). On polygons and point marks, it is used as an outline to the feature. On lines, this is the representation of the feature. Default is `#ee9900`. |
| `strokeOpacity` | `Number` | This is opacity of the line on features(range 0-1). On polygons and point marks, it is used as an outline to the feature. On lines, this is the representation of the feature. Its range is (0-1). Default is `1`. |
| `strokeWidth` | `Number` | This is width of the line on features in pixel. On polygons and point marks, it is used as an outline to the feature. On lines, this is the representation of the feature. Default is `1`. |
| `strokeLinecap` | `String` | Options are `butt`, `round`, or `square`. This property is similar to the SVG stroke-linecap property. It determines what the end of lines should look like. Default is `round`. |
| `strokeDashstyle` | `String` | Stroke dash style according to the SLD spec. Note that the ALKMaps values for strokeDashstyle (`dot`, `dash`, `dashdot`, `longdash`, `longdashdot`, or `solid`) will not work in SLD, but most SLD patterns will render correctly in ALKMaps. Default is `Solid`. |
| `pointRadius` | `Number` | The radius of a point in pixel. |
| `pointerEvents` | `String` | Only used by the SVG Renderer. Default is `visiblePainted`. |
| `cursor` | `boolean` | Cursor used when mouse is over the feature. Default is `""` which inherits from parent elements. |
| `externalGraphic` | `String` | Url to an external graphic that will be used for rendering points. |
| `graphicWidth,graphicHeight` | `Number` | These properties define the pixel height and width of an externalGraphic. This is an alternative to the pointRadius symbolizer property to be used when your graphic has different sizes in the X and Y direction. |
| `graphicOpacity` | `Number` | Opacity of an external graphic(range 0-1). |
| `graphicXOffset, graphicYOffset` | `Number` | Pixel offset along the positive x axis and y axis for displacing an external graphic. |
| `rotation` | `Number` | The rotation of a graphic in the clockwise direction about its center point (or any point off center as specified by `graphicXOffset` and `graphicYOffset`). |
| `graphicName` | `String` | Named graphic to use when rendering points. Supported values include `circle`, `square`, `star`, `x`, `cross`, and `triangle`. |
| `label` | `String` | The text for an optional label. For browsers that use the canvas renderer, this requires either fillText or mozDrawText to be available. |
| `display` | `String` | Symbolizers will have no effect if display is set to "none". All other values have no effect. |

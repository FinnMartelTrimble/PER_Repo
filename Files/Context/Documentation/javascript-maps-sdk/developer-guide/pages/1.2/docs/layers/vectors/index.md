---
title: "Vectors"
source_url: "https://developer.trimblemaps.com/maps-sdk/1.2/docs/layers/vectors/"
section: "developer-guide"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:37:36.618Z"
---
# Vectors

Upgrade to Maps SDK v4 for a better mapping experience. [Learn more](../../../../../../versioned-guides/v4/v4-overview/index.md).

### Vector Layer

All the vector objects discussed in this section must be added to a Vector layer to be visible. The vector objects are added through the `addFeatures` method of the Vector layer.

### Points

Points can be used to mark specific locations on the map. The point can be drawn and styled as either a point of a particular radius or as an image.

Vector points are drawn using the `ALKMaps.Feature.Vector`. The first parameter of the Vector object is a `ALKMaps.Geometry.Point` defining the location for the point. The second parameter is addition attributes related to the point. The third parameter is for style definition.

```text
//ALKMaps.APIKey = "YOUR_KEY_HERE";

var map = new ALKMaps.Map("map");
var layer = new ALKMaps.Layer.BaseMap(
  "ALK Maps",
  {},
  { displayInLayerSwitcher: false }
);
var vectorLayer = new ALKMaps.Layer.Vector("Vector Layer");
map.addLayers([layer, vectorLayer]);

map.setCenter(
  new ALKMaps.LonLat(-74.655522, 40.367494).transform(
    new ALKMaps.Projection("EPSG:4326"),
    map.getProjectionObject()
  ),
  9
);

var pointFeature = new ALKMaps.Feature.Vector(
  new ALKMaps.Geometry.Point(-74.655522, 40.367494).transform(
    new ALKMaps.Projection("EPSG:4326"),
    map.getProjectionObject()
  ),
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

vectorLayer.addFeatures([pointFeature]);
```

### Image Points

In addition to manually styling the point, you can place an image at the desired location. This is done using different properties of the style parameter.

```text
//ALKMaps.APIKey = "YOUR_KEY_HERE";

var map = new ALKMaps.Map("map");
var layer = new ALKMaps.Layer.BaseMap( "ALK Maps", {}, {displayInLayerSwitcher: false});
var vectorLayer = new ALKMaps.Layer.Vector("Vector Layer");
map.addLayers([layer,vectorLayer]);

map.setCenter(new ALKMaps.LonLat(-74.655522, 40.367494).transform(new ALKMaps.Projection("EPSG:4326"), map.getProjectionObject()), 9);

var pointFeature = new ALKMaps.Feature.Vector(
new ALKMaps.Geometry.Point(-74.655522, 40.367494).transform(new ALKMaps.Projection("EPSG:4326"), map.getProjectionObject()),
null,
{
externalGraphic: "https://www.alk.com/img/alk-logo-icon.png",
graphicHeight: 27,
graphicWidth: 32
}
);

vectorLayer.addFeatures([pointFeature]);
```

### SVG Points

You now have the ability to specify custom SVG content for point vectors using the `svg` attribute of the given feature. The available properties of the `svg` object are explained in the table below.

| Property | Type | Description |
| --- | --- | --- |
| `content` | `String` | A string containing an SVG element. |
| `size` | `ALKMaps.Size` | Size of the SVG element. The default size is the bounding box of the element. |
| `offset` | `ALKMaps.Pixel` | The offset of the SVG element. Default `ALKMaps.Pixel(width/2,height/2)` |

```text
//ALKMaps.APIKey = "YOUR_KEY_HERE";

var map = new ALKMaps.Map("map");
var layer = new ALKMaps.Layer.BaseMap( "ALK Maps", {}, {displayInLayerSwitcher: false});
var vectorLayer = new ALKMaps.Layer.Vector("Vector Layer");
map.addLayers([layer,vectorLayer]);

map.setCenter(new ALKMaps.LonLat(-74.655522, 40.367494).transform(new ALKMaps.Projection("EPSG:4326"), map.getProjectionObject()), 9);

var svgSmile = '<svg xmlns="http://www.w3.org/2000/svg" >' +
  '<circle id="svgCircle" stroke="black" fill="yellow" cx="16" cy="16" r="16" />' +
  '<text id="svgText" x="16" y="16" font-size="16pt" font-family="arial" font-weight="bold" text-anchor="middle" fill="black" transform = "rotate(90 13 13)">: )</text>' +
  '</svg>';

var pointFeature = new ALKMaps.Feature.Vector(
  new ALKMaps.Geometry.Point(-74.655522, 40.367494).transform(new ALKMaps.Projection("EPSG:4326"), map.getProjectionObject()),
  {
    svg: {
      content: svgSmile
    }
  },
  null
);

vectorLayer.addFeatures([pointFeature]);
```

### Lines

Lines are drawn using `ALKMaps.Geometry.LineString`

```text
//ALKMaps.APIKey = "YOUR_KEY_HERE";

var map = new ALKMaps.Map("map");
var layer = new ALKMaps.Layer.BaseMap( "ALK Maps", {}, {displayInLayerSwitcher: false});
var vectorLayer = new ALKMaps.Layer.Vector("Vector Layer");
map.addLayers([layer,vectorLayer]);

map.setCenter(new ALKMaps.LonLat(-74.7, 39.65).transform(new ALKMaps.Projection("EPSG:4326"), map.getProjectionObject()), 7);

var lineFeature = new ALKMaps.Feature.Vector(
  new ALKMaps.Geometry.LineString([
    new ALKMaps.Geometry.Point(-75.173297, 39.942892).transform(new ALKMaps.Projection("EPSG:4326"), map.getProjectionObject()),
    new ALKMaps.Geometry.Point(-74.438942, 39.362469).transform(new ALKMaps.Projection("EPSG:4326"), map.getProjectionObject())
  ]),
  null,
  {
    strokeColor: "#EE33EE",
    strokeWidth: 5
  }
);

vectorLayer.addFeatures([lineFeature]);
```

### Vector Arrows

You now have the ability to add arrows along or at the end of your `ALKMaps.Geometry.LineString` and `ALKMaps.Geometry.MultiLineString` vectors. This is done using the arrow styling properties added to the same style object parameter used to do the rest of your vector styling. Please see the table below for a description of these properties.

Please note that you cannot use a `ALKMaps.StyleMap` to add arrows to your vectors. The arrow style properties will only work if they are specified inside the style object parameter of the individual `ALKMaps.Feature.Vector`.

| Property | Type/Values | Description |
| --- | --- | --- |
| `arrows` | `"line"/"end"/null` | This setting is used to enable the arrow functionality and indicate whether arrows should be placed along the line (“line”), or if a single arrow should be placed at the end of the line (“end”). The default value for this setting is null, which indicates that NO arrows should be drawn on the vector. |
| `arrowSize` | `number/string` | The size of the arrow(s) either as a number representing the point radius of the arrow, or a string indicating the size of the arrow as a percentage of the line’s stroke width. Default “100%”. |
| `arrowSpacing` | `number` | For “line” arrows only. The distance in pixels between arrows along the line. Default is 100. |
| `arrowStrokeColor` | `string` | Hex stroke color. Used as the color for the outline of the arrow(s). Default is “black”. |
| `arrowStrokeWidth` | `number` | Pixel stroke width. Used as the thickness for the outline of the arrow(s). Default is 1. |
| `arrowStrokeOpacity` | `number` | Stroke opacity (0-1). Used as the opacity for the outline of the arrow(s). Default is 1. |
| `arrowFillColor` | `string` | Hex fill color. Used as the color for the inside of the arrow(s). Default is “white”. |
| `arrowFillOpacity` | `number` | Fill opacity (0-1). Used as the opacity for the inside of the arrow(s). Default is 1. |

```text
//ALKMaps.APIKey = "YOUR_KEY_HERE";

var map = new ALKMaps.Map("map");
var layer = new ALKMaps.Layer.BaseMap( "ALK Maps", {}, {displayInLayerSwitcher: false});
var vectorLayer = new ALKMaps.Layer.Vector("Vector Layer");
map.addLayers([layer,vectorLayer]);

map.setCenter(new ALKMaps.LonLat(-74.7, 39.65).transform(new ALKMaps.Projection("EPSG:4326"), map.getProjectionObject()), 7);

var lineFeature = new ALKMaps.Feature.Vector(
  new ALKMaps.Geometry.LineString([
    new ALKMaps.Geometry.Point(-75.173297, 39.942892).transform(new ALKMaps.Projection("EPSG:4326"), map.getProjectionObject()),
    new ALKMaps.Geometry.Point(-74.438942, 39.362469).transform(new ALKMaps.Projection("EPSG:4326"), map.getProjectionObject())
  ]),
  null,
  {
    strokeColor: "#0000E6",
    strokeWidth: 9,
      strokeOpacity: 0.75,
      arrows: "line",
      arrowSpacing: 20
  }
);

vectorLayer.addFeatures([lineFeature]);
```

### LinearRing

A ALKMaps.Geometry.LinearRing object represents a closed sequence of points that can be filled. LinearRings are constructed from an array of points.

```text
//ALKMaps.APIKey = "YOUR_KEY_HERE";

var map = new ALKMaps.Map("map");
var layer = new ALKMaps.Layer.BaseMap(
  "ALK Maps",
  {},
  { displayInLayerSwitcher: false }
);
var vectorLayer = new ALKMaps.Layer.Vector("Vector Layer");
map.addLayers([layer, vectorLayer]);

map.setCenter(
  new ALKMaps.LonLat(-75.7, 40.9).transform(
    new ALKMaps.Projection("EPSG:4326"),
    map.getProjectionObject()
  ),
  4
);
var points = [
  new ALKMaps.Geometry.Point(-74.0, 40.7),
  new ALKMaps.Geometry.Point(-77.0, 38.8),
  new ALKMaps.Geometry.Point(-80.0, 40.4),
  new ALKMaps.Geometry.Point(-77.6, 43.1)
];
points = ALKMaps.Geometry.Point.transformArray(
  points,
  new ALKMaps.Projection("EPSG:4326"),
  map.getProjectionObject()
);
var ringFeature = new ALKMaps.Feature.Vector(
  new ALKMaps.Geometry.LinearRing(points),
  null,
  {
    fillColor: "#AA0000",
    fillOpacity: 0.5,
    strokeColor: "#AA0000",
    strokeWidth: 3
  }
);

vectorLayer.addFeatures([ringFeature]);
```

### Polygons

Polygons are constructed using a collection of ALKMaps.Geometry.LinearRing objects. The first ring object in the collection should represent the outer bounds of the polygon and the rest of the ring objects represent internal holes.

```text
//ALKMaps.APIKey = "YOUR_KEY_HERE";

var map = new ALKMaps.Map("map");
var layer = new ALKMaps.Layer.BaseMap(
  "ALK Maps",
  {},
  { displayInLayerSwitcher: false }
);
var vectorLayer = new ALKMaps.Layer.Vector("Vector Layer");
map.addLayers([layer, vectorLayer]);

map.setCenter(
  new ALKMaps.LonLat(-75.7, 40.9).transform(
    new ALKMaps.Projection("EPSG:4326"),
    map.getProjectionObject()
  ),
  4
);
var ring1 = [
  new ALKMaps.Geometry.Point(-74.0, 40.7),
  new ALKMaps.Geometry.Point(-77.0, 38.8),
  new ALKMaps.Geometry.Point(-80.0, 40.4),
  new ALKMaps.Geometry.Point(-77.6, 43.1)
];
var ring2 = [
  new ALKMaps.Geometry.Point(-75.0, 40.7),
  new ALKMaps.Geometry.Point(-77.0, 39.8),
  new ALKMaps.Geometry.Point(-79.0, 40.4),
  new ALKMaps.Geometry.Point(-77.6, 42.1)
];
ring1 = ALKMaps.Geometry.Point.transformArray(
  ring1,
  new ALKMaps.Projection("EPSG:4326"),
  map.getProjectionObject()
);
ring2 = ALKMaps.Geometry.Point.transformArray(
  ring2,
  new ALKMaps.Projection("EPSG:4326"),
  map.getProjectionObject()
);
var polyFeature = new ALKMaps.Feature.Vector(
  new ALKMaps.Geometry.Polygon([
    new ALKMaps.Geometry.LinearRing(ring1),
    new ALKMaps.Geometry.LinearRing(ring2)
  ]),
  null,
  {
    fillColor: "#0000AA",
    fillOpacity: 0.5,
    strokeColor: "#0000AA",
    strokeWidth: 3
  }
);

vectorLayer.addFeatures([polyFeature]);
```

### Clustering

If you have a vector layer with the potential of a high density of points, you may choose to use clustering to provide a cleaner visualization of those points.

```text
//ALKMaps.APIKey = "YOUR_KEY_HERE";

var map = new ALKMaps.Map("map");
map.setCenter(
  new ALKMaps.LonLat(-74.6, 40.25).transform(
    new ALKMaps.Projection("EPSG:4326"),
    map.getProjectionObject()
  ),
  7
);

//Define styles for normal and clustered points
var pointStyle = new ALKMaps.Style(
  {
    strokeColor: "#116666",
    pointRadius: "${radius}",
    strokeWidth: 2,
    fillColor: "${fill}",
    label: "${label}"
  },
  {
    context: {
      fill: function(feature) {
        return feature.cluster ? "#99EEEE" : "#66AAAA";
      },
      radius: function(feature) {
        return feature.cluster ? 15 : 8;
      },
      label: function(feature) {
        return feature.cluster ? feature.cluster.length : "";
      }
    }
  }
);

pointStyleMap = new ALKMaps.StyleMap({
  default: pointStyle
});

//Add cluster strategy to vector layer
var clusterStrategy = new ALKMaps.Strategy.Cluster({
  distance: 20,
  threshold: 2
});
var vectorLayer = new ALKMaps.Layer.Vector("Vector Layer", {
  strategies: [clusterStrategy],
  styleMap: pointStyleMap
});
map.addLayer(vectorLayer);

//Add 20 random points to the map
var featureArray = [];
for (var i = 0; i < 20; i++) {
  var lon = Math.random() * 0.5 + -75.0;
  var lat = Math.random() * 0.5 + 40.0;
  var pointFeature = new ALKMaps.Feature.Vector(
    new ALKMaps.Geometry.Point(lon, lat).transform(
      new ALKMaps.Projection("EPSG:4326"),
      map.getProjectionObject()
    )
  );

  featureArray.push(pointFeature);
}

vectorLayer.addFeatures(featureArray);
```

[https://player.vimeo.com/video/383993907?dnt=0](https://player.vimeo.com/video/383993907?dnt=0)

### Strategy

When clustering is enabled, the map will automatically cluster points on the chosen layer based on two criteria. The first is a distance specified in pixels. The second criteria is a threshold of the number of points.

You now have the ability to specify the maximum zoom level at which vectors will be clustered by setting the maxZoomLevel property to the desired zoom level integer. You can set this property value inside the options object of your strategy definition. This can be useful when you have more than one vector either extremely close or at the exact same location, or if you only want to cluster at lower zoom levels where the vectors can appear too jumbled.

```js
var clusterStrategy = new ALKMaps.Strategy.Cluster({
  distance: 20,
  threshold: 2
});
var vectorLayer = new ALKMaps.Layer.Vector("Vector Layer", {
  strategies: [clusterStrategy],
  styleMap: pointStyleMap
});
map.addLayer(vectorLayer);
```

#### Cluster by Attribute/Rule

Starting in version 1.2, in addition to distance and threshold you have the ability to cluster by attribute and/or rule. This can be done by specifying the attribute and rule properties of your cluster strategy. If an attribute is specified, only features with matching values for the specified attribute will be clustered together. If a rule is specified, only features that satisfy the rule are eligible for clustering.

This cluster strategy will only cluster vectors together if they have the same “highway” attribute value.

```js
var clusterStrategy = new ALKMaps.Strategy.Cluster({
  distance: 50,
  threshold: 2,
  attribute: "highway"
});
```

This cluster strategy will only cluster vectors containing a “Company” attribute with a value of “My Truck Company”.

```js
var rule = new ALKMaps.Rule({
  filter: new ALKMaps.Filter.Comparison({
    type: ALKMaps.Filter.Comparison.EQUAL_TO,
    property: "Company",
    value: "My Truck Company"
  })
});

var clusterStrategy = new ALKMaps.Strategy.Cluster({
  distance: 50,
  threshold: 2,
  rule: rule
});
```

### Styles

To make the most of clustering, you will want to vary the styling of clustered points. You can create a style for your points that uses dynamic values to changes the visualization based on clustering.

```js
var pointStyle = new ALKMaps.Style(
  {
    strokeColor: "#116666",
    pointRadius: "${radius}",
    strokeWidth: 2,
    fillColor: "${fill}",
    label: "${label}"
  },
  {
    context: {
      fill: function(feature) {
        return feature.cluster ? "#99EEEE" : "#66AAAA";
      },
      radius: function(feature) {
        return feature.cluster ? 15 : 8;
      },
      label: function(feature) {
        return feature.cluster ? feature.cluster.length : "";
      }
    }
  }
);
```

Dynamic values in styles are handled via the context of the style. Each function in the context will receive the feature as a parameter to allow for inspection and use in the dynamic value. If the feature is a cluster, it will have a cluster property which is an array of the features in the cluster. More details are at [Styling](../../styling/) section

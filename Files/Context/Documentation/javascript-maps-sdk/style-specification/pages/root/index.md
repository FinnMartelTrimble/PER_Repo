---
title: "Root"
source_url: "https://developer.trimblemaps.com/maps-sdk/style-spec/root/"
section: "style-specification"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:36:12.721Z"
---
# Root

Root level properties of a style specify the map’s layers, tile sources and other resources, and default values for the initial camera position when not specified elsewhere.

```json

{
    "version": 8,
    "name": "Demo Tiles",
    "sprite": "https://example.com.org/styles/osm-bright-gl-style/sprite",
    "glyphs": "https://example.com.org/font/{fontstack}/{range}.pbf",
    "sources": {... },
    "layers": [...]
}
```

## version

*Required [enum](../types/index.md#enum).*

Style specification version number. Must be 8.

```json
version: 8
```

## name

*Optional [string](../types/index.md#string).*

A human-readable name for the style.

```json
name: "Bright"
```

## metadata

*Optional.*

Arbitrary properties useful to track with the stylesheet, but do not influence rendering. Properties should be prefixed to avoid collisions.

```json
metadata: {
    "styleeditor:slimmode": true,
    "styleeditor:comment": "Style generated 1677776383",
    "styleeditor:version": "3.14.159265",
    "example:object": {
        "String": "one",
        "Number": 2,
        "Boolean": false
    }
}
```

## center

*Optional [array](../types/index.md#array).*

Default map center in longitude and latitude. The style center will be used only if the map has not been positioned by other means (e.g. map options or user interaction).

```json
center: [-73.9749, 40.7736]
```

## zoom

*Optional [number](../types/index.md#number).*

Default zoom level. The style zoom will be used only if the map has not been positioned by other means (e.g. map options or user interaction).

```json
zoom: 12.5
```

## bearing

*Optional [number](../types/index.md#number). Units in degrees. Defaults to `0`.*

Default bearing, in degrees. The bearing is the compass direction that is “up”; for example, a bearing of 90° orients the map so that east is up. This value will be used only if the map has not been positioned by other means (e.g. map options or user interaction).

```json
bearing: 29
```

## pitch

*Optional [number](../types/index.md#number). Units in degrees. Defaults to `0`.*

Default pitch, in degrees. Zero is perpendicular to the surface, for a look straight down at the map, while a greater value like 60 looks ahead towards the horizon. The style pitch will be used only if the map has not been positioned by other means (e.g. map options or user interaction).

```json
pitch: 50
```

## light

*Optional [light](../light/index.md).*

The global light source.

```json
light: {"anchor": "viewport", "color": "white", "intensity": 0.4}
```

## sky

*Optional [sky](https://developer.trimblemaps.com/maps-sdk/style-spec/root/sky/).*

The map’s sky configuration. **Note:** this definition is still experimental and is under development.

```json
sky: {
    "sky-color": "#199EF3",
    "sky-horizon-blend": 0.5,
    "horizon-color": "#ffffff",
    "horizon-fog-blend": 0.5,
    "fog-color": "#0000ff",
    "fog-ground-blend": 0.5,
    "atmosphere-blend": [
        "interpolate",
        ["linear"],
        ["zoom"],
        0,
        1,
        10,
        1,
        12,
        0
    ]
}
```

## projection

*Optional [projection](../projection/index.md).*

The projection configuration. **Note:** this definition is still experimental and is under development.

```json
projection: {"type": "globe"}
```

## terrain

*Optional [terrain](https://developer.trimblemaps.com/maps-sdk/style-spec/root/terrain/).*

The terrain configuration.

```json
terrain: {"source": "raster-dem-source", "exaggeration": 0.5}
```

## sources

*Required [sources](../sources/index.md).*

Sources state which data the map should display. Specify the type of source with the `type` property. Adding a source isn’t enough to make data appear on the map because sources don’t contain styling details like color or width. Layers refer to a source and give it a visual representation. This makes it possible to style the same source in different ways, like differentiating between types of roads in a highways layer.

Tiled sources (vector and raster) must specify their details according to the [TileJSON specification](https://github.com/mapbox/tilejson-spec).

```json
sources: {
    "demotiles": {
        "type": "vector",
        "url": "https://example.com/tiles/tiles.json"
    },
    "tilejson": {
        "type": "vector",
        "url": "http://api.example.com/tilejson.json"
    },
    "streets": {
        "type": "vector",
        "tiles": [
            "https://a.example.com/tiles/{z}/{x}/{y}.pbf",
            "https://b.example.com/tiles/{z}/{x}/{y}.pbf"
        ],
        "maxzoom": 14
    },
    "wms-imagery": {
        "type": "raster",
        "tiles": [
            "https://a.example.com/wms?bbox={bbox-epsg-3857}&format=image/png&service=WMS&version=1.1.1&request=GetMap&srs=EPSG:3857&width=256&height=256&layers=example"
        ],
        "tileSize": 256
    }
}
```

## sprite

*Optional [sprite](../sprite/index.md).*

An array of `{id: 'my-sprite', url: 'https://example.com/sprite'}` objects. Each object should represent a unique URL to load a sprite from and and a unique ID to use as a prefix when referencing images from that sprite (i.e. ‘my-sprite:image’). All the URLs are internally extended to load both .json and .png files. If the `id` field is equal to ‘default’, the prefix is omitted (just ‘image’ instead of ‘default:image’). All the IDs and URLs must be unique. For backwards compatibility, instead of an array, one can also provide a single string that represent a URL to load the sprite from. The images in this case won’t be prefixed.

```json
sprite: "https://example.com/styles/osm-bright-gl-style/sprite"
```

## glyphs

*Optional [string](../types/index.md#string).*

A URL template for loading signed-distance-field glyph sets in PBF format.

The URL must include:

-   `{fontstack}` - When requesting glyphs, this token is replaced with a comma separated list of fonts from a font stack specified in the text-font property of a symbol layer.

-   `{range}` - When requesting glyphs, this token is replaced with a range of 256 Unicode code points. For example, to load glyphs for the Unicode Basic Latin and Basic Latin-1 Supplement blocks, the range would be 0-255. The actual ranges that are loaded are determined at runtime based on what text needs to be displayed.

This property is required if any layer uses the `text-field` layout property. The URL must be absolute, containing the [scheme, authority and path components](https://en.wikipedia.org/wiki/URL#Syntax).

```json
glyphs: "https://example.com/font/{fontstack}/{range}.pbf"
```

## transition

*Optional [transition](../transition/index.md).*

A global transition definition to use as a default across properties, to be used for timing transitions between one value and the next when no property-specific transition is set. Collision-based symbol fading is controlled independently of the style’s `transition` property.

```json
transition: {"duration": 300, "delay": 0}
```

## layers

*Required [array](../types/index.md#array).*

A style’s `layers` property lists all the layers available in that style. The type of layer is specified by the `type` property, and must be one of `background`, `fill`, `line`, `symbol`, `raster`, `circle`, `fill-extrusion`, `heatmap`, `hillshade`.

Except for layers of the `background` type, each layer needs to refer to a source. Layers take the data that they get from a source, optionally filter features, and then define how those features are styled.

```json
layers: [
    {
        "id": "coastline",
        "source": "maps",
        "source-layer": "countries",
        "type": "line",
        "paint": {"line-color": "#198EC8"}
    }
]
```

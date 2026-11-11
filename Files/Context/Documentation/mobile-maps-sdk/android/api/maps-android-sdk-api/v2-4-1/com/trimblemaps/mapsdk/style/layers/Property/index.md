---
title: "Class Property"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/style/layers/Property.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:11.719Z"
---
Package [com.trimblemaps.mapsdk.style.layers](../package-summary/index.md)

# Class Property

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.style.layers.Property

* * *

public final class Property extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Paint/Layout properties for Layer

-   ## Nested Class Summary

    Nested Classes

    | Modifier and Type | Class | Description |
    | --- | --- | --- |
    | `static @interface`  | `[Property.ANCHOR](../Property.ANCHOR/index.md)` |
    Whether extruded geometries are lit relative to the map or viewport.

     |
    | `static @interface`  | `[Property.CIRCLE_PITCH_ALIGNMENT](../Property.CIRCLE_PITCH_ALIGNMENT/index.md)` |

    Orientation of circle when map is pitched.

     |
    | `static @interface`  | `[Property.CIRCLE_PITCH_SCALE](../Property.CIRCLE_PITCH_SCALE/index.md)` |

    Controls the scaling behavior of the circle when the map is pitched.

     |
    | `static @interface`  | `[Property.CIRCLE_TRANSLATE_ANCHOR](../Property.CIRCLE_TRANSLATE_ANCHOR/index.md)` |

    Controls the frame of reference for \`circle-translate\`.

     |
    | `static @interface`  | `[Property.FILL_EXTRUSION_TRANSLATE_ANCHOR](../Property.FILL_EXTRUSION_TRANSLATE_ANCHOR/index.md)` |

    Controls the frame of reference for \`fill-extrusion-translate\`.

     |
    | `static @interface`  | `[Property.FILL_TRANSLATE_ANCHOR](../Property.FILL_TRANSLATE_ANCHOR/index.md)` |

    Controls the frame of reference for \`fill-translate\`.

     |
    | `static @interface`  | `[Property.HILLSHADE_ILLUMINATION_ANCHOR](../Property.HILLSHADE_ILLUMINATION_ANCHOR/index.md)` |

    Direction of light source when map is rotated.

     |
    | `static @interface`  | `[Property.ICON_ANCHOR](../Property.ICON_ANCHOR/index.md)` |

    Part of the icon placed closest to the anchor.

     |
    | `static @interface`  | `[Property.ICON_PITCH_ALIGNMENT](../Property.ICON_PITCH_ALIGNMENT/index.md)` |

    Orientation of icon when map is pitched.

     |
    | `static @interface`  | `[Property.ICON_ROTATION_ALIGNMENT](../Property.ICON_ROTATION_ALIGNMENT/index.md)` |

    In combination with \`symbol-placement\`, determines the rotation behavior of icons.

     |
    | `static @interface`  | `[Property.ICON_TEXT_FIT](../Property.ICON_TEXT_FIT/index.md)` |

    Scales the icon to fit around the associated text.

     |
    | `static @interface`  | `[Property.ICON_TRANSLATE_ANCHOR](../Property.ICON_TRANSLATE_ANCHOR/index.md)` |

    Controls the frame of reference for \`icon-translate\`.

     |
    | `static @interface`  | `[Property.LINE_CAP](../Property.LINE_CAP/index.md)` |

    The display of line endings.

     |
    | `static @interface`  | `[Property.LINE_JOIN](../Property.LINE_JOIN/index.md)` |

    The display of lines when joining.

     |
    | `static @interface`  | `[Property.LINE_TRANSLATE_ANCHOR](../Property.LINE_TRANSLATE_ANCHOR/index.md)` |

    Controls the frame of reference for \`line-translate\`.

     |
    | `static @interface`  | `[Property.RASTER_RESAMPLING](../Property.RASTER_RESAMPLING/index.md)` |

    The resampling/interpolation method to use for overscaling, also known as texture magnification filter

     |
    | `static @interface`  | `[Property.SYMBOL_PLACEMENT](../Property.SYMBOL_PLACEMENT/index.md)` |

    Label placement relative to its geometry.

     |
    | `static @interface`  | `[Property.SYMBOL_Z_ORDER](../Property.SYMBOL_Z_ORDER/index.md)` |

    Controls the order in which overlapping symbols in the same layer are rendered

     |
    | `static @interface`  | `[Property.TEXT_ANCHOR](../Property.TEXT_ANCHOR/index.md)` |

    Part of the text placed closest to the anchor.

     |
    | `static @interface`  | `[Property.TEXT_JUSTIFY](../Property.TEXT_JUSTIFY/index.md)` |

    Text justification options.

     |
    | `static @interface`  | `[Property.TEXT_PITCH_ALIGNMENT](../Property.TEXT_PITCH_ALIGNMENT/index.md)` |

    Orientation of text when map is pitched.

     |
    | `static @interface`  | `[Property.TEXT_ROTATION_ALIGNMENT](../Property.TEXT_ROTATION_ALIGNMENT/index.md)` |

    In combination with \`symbol-placement\`, determines the rotation behavior of the individual glyphs forming the text.

     |
    | `static @interface`  | `[Property.TEXT_TRANSFORM](../Property.TEXT_TRANSFORM/index.md)` |

    Specifies how to capitalize text, similar to the CSS \`text-transform\` property.

     |
    | `static @interface`  | `[Property.TEXT_TRANSLATE_ANCHOR](../Property.TEXT_TRANSLATE_ANCHOR/index.md)` |

    Controls the frame of reference for \`text-translate\`.

     |
    | `static @interface`  | `[Property.TEXT_WRITING_MODE](../Property.TEXT_WRITING_MODE/index.md)` |

    The property allows control over a symbol's orientation.

     |
    | `static @interface`  | `[Property.VISIBILITY](../Property.VISIBILITY/index.md)` |   |

-   ## Field Summary

    Fields

    | Modifier and Type | Field | Description |
    | --- | --- | --- |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[ANCHOR_MAP](./index.md#ANCHOR_MAP)` |
    The position of the light source is aligned to the rotation of the map.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[ANCHOR_VIEWPORT](./index.md#ANCHOR_VIEWPORT)` |

    The position of the light source is aligned to the rotation of the viewport.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[CIRCLE_PITCH_ALIGNMENT_MAP](./index.md#CIRCLE_PITCH_ALIGNMENT_MAP)` |

    The circle is aligned to the plane of the map.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[CIRCLE_PITCH_ALIGNMENT_VIEWPORT](./index.md#CIRCLE_PITCH_ALIGNMENT_VIEWPORT)` |

    The circle is aligned to the plane of the viewport.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[CIRCLE_PITCH_SCALE_MAP](./index.md#CIRCLE_PITCH_SCALE_MAP)` |

    Circles are scaled according to their apparent distance to the camera.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[CIRCLE_PITCH_SCALE_VIEWPORT](./index.md#CIRCLE_PITCH_SCALE_VIEWPORT)` |

    Circles are not scaled.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[CIRCLE_TRANSLATE_ANCHOR_MAP](./index.md#CIRCLE_TRANSLATE_ANCHOR_MAP)` |

    The circle is translated relative to the map.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[CIRCLE_TRANSLATE_ANCHOR_VIEWPORT](./index.md#CIRCLE_TRANSLATE_ANCHOR_VIEWPORT)` |

    The circle is translated relative to the viewport.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[FILL_EXTRUSION_TRANSLATE_ANCHOR_MAP](./index.md#FILL_EXTRUSION_TRANSLATE_ANCHOR_MAP)` |

    The fill extrusion is translated relative to the map.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[FILL_EXTRUSION_TRANSLATE_ANCHOR_VIEWPORT](./index.md#FILL_EXTRUSION_TRANSLATE_ANCHOR_VIEWPORT)` |

    The fill extrusion is translated relative to the viewport.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[FILL_TRANSLATE_ANCHOR_MAP](./index.md#FILL_TRANSLATE_ANCHOR_MAP)` |

    The fill is translated relative to the map.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[FILL_TRANSLATE_ANCHOR_VIEWPORT](./index.md#FILL_TRANSLATE_ANCHOR_VIEWPORT)` |

    The fill is translated relative to the viewport.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[HILLSHADE_ILLUMINATION_ANCHOR_MAP](./index.md#HILLSHADE_ILLUMINATION_ANCHOR_MAP)` |

    The hillshade illumination is relative to the north direction.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[HILLSHADE_ILLUMINATION_ANCHOR_VIEWPORT](./index.md#HILLSHADE_ILLUMINATION_ANCHOR_VIEWPORT)` |

    The hillshade illumination is relative to the top of the viewport.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[ICON_ANCHOR_BOTTOM](./index.md#ICON_ANCHOR_BOTTOM)` |

    The bottom of the icon is placed closest to the anchor.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[ICON_ANCHOR_BOTTOM_LEFT](./index.md#ICON_ANCHOR_BOTTOM_LEFT)` |

    The bottom left corner of the icon is placed closest to the anchor.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[ICON_ANCHOR_BOTTOM_RIGHT](./index.md#ICON_ANCHOR_BOTTOM_RIGHT)` |

    The bottom right corner of the icon is placed closest to the anchor.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[ICON_ANCHOR_CENTER](./index.md#ICON_ANCHOR_CENTER)` |

    The center of the icon is placed closest to the anchor.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[ICON_ANCHOR_LEFT](./index.md#ICON_ANCHOR_LEFT)` |

    The left side of the icon is placed closest to the anchor.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[ICON_ANCHOR_RIGHT](./index.md#ICON_ANCHOR_RIGHT)` |

    The right side of the icon is placed closest to the anchor.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[ICON_ANCHOR_TOP](./index.md#ICON_ANCHOR_TOP)` |

    The top of the icon is placed closest to the anchor.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[ICON_ANCHOR_TOP_LEFT](./index.md#ICON_ANCHOR_TOP_LEFT)` |

    The top left corner of the icon is placed closest to the anchor.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[ICON_ANCHOR_TOP_RIGHT](./index.md#ICON_ANCHOR_TOP_RIGHT)` |

    The top right corner of the icon is placed closest to the anchor.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[ICON_PITCH_ALIGNMENT_AUTO](./index.md#ICON_PITCH_ALIGNMENT_AUTO)` |

    Automatically matches the value of [`Property.ICON_ROTATION_ALIGNMENT`](../Property.ICON_ROTATION_ALIGNMENT/index.md).

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[ICON_PITCH_ALIGNMENT_MAP](./index.md#ICON_PITCH_ALIGNMENT_MAP)` |

    The icon is aligned to the plane of the map.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[ICON_PITCH_ALIGNMENT_VIEWPORT](./index.md#ICON_PITCH_ALIGNMENT_VIEWPORT)` |

    The icon is aligned to the plane of the viewport.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[ICON_ROTATION_ALIGNMENT_AUTO](./index.md#ICON_ROTATION_ALIGNMENT_AUTO)` |

    When [`Property.SYMBOL_PLACEMENT`](../Property.SYMBOL_PLACEMENT/index.md) is set to [`SYMBOL_PLACEMENT_POINT`](./index.md#SYMBOL_PLACEMENT_POINT), this is equivalent to [`ICON_ROTATION_ALIGNMENT_VIEWPORT`](./index.md#ICON_ROTATION_ALIGNMENT_VIEWPORT).

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[ICON_ROTATION_ALIGNMENT_MAP](./index.md#ICON_ROTATION_ALIGNMENT_MAP)` |

    When [`Property.SYMBOL_PLACEMENT`](../Property.SYMBOL_PLACEMENT/index.md) is set to [`SYMBOL_PLACEMENT_POINT`](./index.md#SYMBOL_PLACEMENT_POINT), aligns icons east-west.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[ICON_ROTATION_ALIGNMENT_VIEWPORT](./index.md#ICON_ROTATION_ALIGNMENT_VIEWPORT)` |

    Produces icons whose x-axes are aligned with the x-axis of the viewport, regardless of the value of [`Property.SYMBOL_PLACEMENT`](../Property.SYMBOL_PLACEMENT/index.md).

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[ICON_TEXT_FIT_BOTH](./index.md#ICON_TEXT_FIT_BOTH)` |

    The icon is scaled in both x- and y-dimensions.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[ICON_TEXT_FIT_HEIGHT](./index.md#ICON_TEXT_FIT_HEIGHT)` |

    The icon is scaled in the y-dimension to fit the height of the text.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[ICON_TEXT_FIT_NONE](./index.md#ICON_TEXT_FIT_NONE)` |

    The icon is displayed at its intrinsic aspect ratio.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[ICON_TEXT_FIT_WIDTH](./index.md#ICON_TEXT_FIT_WIDTH)` |

    The icon is scaled in the x-dimension to fit the width of the text.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[ICON_TRANSLATE_ANCHOR_MAP](./index.md#ICON_TRANSLATE_ANCHOR_MAP)` |

    Icons are translated relative to the map.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[ICON_TRANSLATE_ANCHOR_VIEWPORT](./index.md#ICON_TRANSLATE_ANCHOR_VIEWPORT)` |

    Icons are translated relative to the viewport.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[LINE_CAP_BUTT](./index.md#LINE_CAP_BUTT)` |

    A cap with a squared-off end which is drawn to the exact endpoint of the line.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[LINE_CAP_ROUND](./index.md#LINE_CAP_ROUND)` |

    A cap with a rounded end which is drawn beyond the endpoint of the line at a radius of one-half of the line's width and centered on the endpoint of the line.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[LINE_CAP_SQUARE](./index.md#LINE_CAP_SQUARE)` |

    A cap with a squared-off end which is drawn beyond the endpoint of the line at a distance of one-half of the line's width.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[LINE_JOIN_BEVEL](./index.md#LINE_JOIN_BEVEL)` |

    A join with a squared-off end which is drawn beyond the endpoint of the line at a distance of one-half of the line's width.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[LINE_JOIN_MITER](./index.md#LINE_JOIN_MITER)` |

    A join with a sharp, angled corner which is drawn with the outer sides beyond the endpoint of the path until they meet.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[LINE_JOIN_ROUND](./index.md#LINE_JOIN_ROUND)` |

    A join with a rounded end which is drawn beyond the endpoint of the line at a radius of one-half of the line's width and centered on the endpoint of the line.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[LINE_TRANSLATE_ANCHOR_MAP](./index.md#LINE_TRANSLATE_ANCHOR_MAP)` |

    The line is translated relative to the map.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[LINE_TRANSLATE_ANCHOR_VIEWPORT](./index.md#LINE_TRANSLATE_ANCHOR_VIEWPORT)` |

    The line is translated relative to the viewport.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[NONE](./index.md#NONE)` |

    The layer is hidden.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[RASTER_RESAMPLING_LINEAR](./index.md#RASTER_RESAMPLING_LINEAR)` |

    (Bi)linear filtering interpolates pixel values using the weighted average of the four closest original source pixels creating a smooth but blurry look when overscaled

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[RASTER_RESAMPLING_NEAREST](./index.md#RASTER_RESAMPLING_NEAREST)` |

    Nearest neighbor filtering interpolates pixel values using the nearest original source pixel creating a sharp but pixelated look when overscaled

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[SYMBOL_PLACEMENT_LINE](./index.md#SYMBOL_PLACEMENT_LINE)` |

    The label is placed along the line of the geometry.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[SYMBOL_PLACEMENT_LINE_CENTER](./index.md#SYMBOL_PLACEMENT_LINE_CENTER)` |

    The label is placed at the center of the line of the geometry.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[SYMBOL_PLACEMENT_POINT](./index.md#SYMBOL_PLACEMENT_POINT)` |

    The label is placed at the point where the geometry is located.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[SYMBOL_Z_ORDER_AUTO](./index.md#SYMBOL_Z_ORDER_AUTO)` |

    If symbol sort key is set, sort based on that.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[SYMBOL_Z_ORDER_SOURCE](./index.md#SYMBOL_Z_ORDER_SOURCE)` |

    Symbols will be rendered in the same order as the source data with no sorting applied.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[SYMBOL_Z_ORDER_VIEWPORT_Y](./index.md#SYMBOL_Z_ORDER_VIEWPORT_Y)` |

    Symbols will be sorted by their y-position relative to the viewport.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TEXT_ANCHOR_BOTTOM](./index.md#TEXT_ANCHOR_BOTTOM)` |

    The bottom of the text is placed closest to the anchor.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TEXT_ANCHOR_BOTTOM_LEFT](./index.md#TEXT_ANCHOR_BOTTOM_LEFT)` |

    The bottom left corner of the text is placed closest to the anchor.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TEXT_ANCHOR_BOTTOM_RIGHT](./index.md#TEXT_ANCHOR_BOTTOM_RIGHT)` |

    The bottom right corner of the text is placed closest to the anchor.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TEXT_ANCHOR_CENTER](./index.md#TEXT_ANCHOR_CENTER)` |

    The center of the text is placed closest to the anchor.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TEXT_ANCHOR_LEFT](./index.md#TEXT_ANCHOR_LEFT)` |

    The left side of the text is placed closest to the anchor.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TEXT_ANCHOR_RIGHT](./index.md#TEXT_ANCHOR_RIGHT)` |

    The right side of the text is placed closest to the anchor.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TEXT_ANCHOR_TOP](./index.md#TEXT_ANCHOR_TOP)` |

    The top of the text is placed closest to the anchor.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TEXT_ANCHOR_TOP_LEFT](./index.md#TEXT_ANCHOR_TOP_LEFT)` |

    The top left corner of the text is placed closest to the anchor.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TEXT_ANCHOR_TOP_RIGHT](./index.md#TEXT_ANCHOR_TOP_RIGHT)` |

    The top right corner of the text is placed closest to the anchor.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TEXT_JUSTIFY_AUTO](./index.md#TEXT_JUSTIFY_AUTO)` |

    The text is aligned towards the anchor position.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TEXT_JUSTIFY_CENTER](./index.md#TEXT_JUSTIFY_CENTER)` |

    The text is centered.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TEXT_JUSTIFY_LEFT](./index.md#TEXT_JUSTIFY_LEFT)` |

    The text is aligned to the left.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TEXT_JUSTIFY_RIGHT](./index.md#TEXT_JUSTIFY_RIGHT)` |

    The text is aligned to the right.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TEXT_PITCH_ALIGNMENT_AUTO](./index.md#TEXT_PITCH_ALIGNMENT_AUTO)` |

    Automatically matches the value of [`Property.TEXT_ROTATION_ALIGNMENT`](../Property.TEXT_ROTATION_ALIGNMENT/index.md).

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TEXT_PITCH_ALIGNMENT_MAP](./index.md#TEXT_PITCH_ALIGNMENT_MAP)` |

    The text is aligned to the plane of the map.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TEXT_PITCH_ALIGNMENT_VIEWPORT](./index.md#TEXT_PITCH_ALIGNMENT_VIEWPORT)` |

    The text is aligned to the plane of the viewport.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TEXT_ROTATION_ALIGNMENT_AUTO](./index.md#TEXT_ROTATION_ALIGNMENT_AUTO)` |

    When [`Property.SYMBOL_PLACEMENT`](../Property.SYMBOL_PLACEMENT/index.md) is set to [`SYMBOL_PLACEMENT_POINT`](./index.md#SYMBOL_PLACEMENT_POINT), this is equivalent to [`TEXT_ROTATION_ALIGNMENT_VIEWPORT`](./index.md#TEXT_ROTATION_ALIGNMENT_VIEWPORT).

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TEXT_ROTATION_ALIGNMENT_MAP](./index.md#TEXT_ROTATION_ALIGNMENT_MAP)` |

    When [`Property.SYMBOL_PLACEMENT`](../Property.SYMBOL_PLACEMENT/index.md) is set to [`SYMBOL_PLACEMENT_POINT`](./index.md#SYMBOL_PLACEMENT_POINT), aligns text east-west.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TEXT_ROTATION_ALIGNMENT_VIEWPORT](./index.md#TEXT_ROTATION_ALIGNMENT_VIEWPORT)` |

    Produces glyphs whose x-axes are aligned with the x-axis of the viewport, regardless of the value of [`Property.SYMBOL_PLACEMENT`](../Property.SYMBOL_PLACEMENT/index.md).

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TEXT_TRANSFORM_LOWERCASE](./index.md#TEXT_TRANSFORM_LOWERCASE)` |

    Forces all letters to be displayed in lowercase.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TEXT_TRANSFORM_NONE](./index.md#TEXT_TRANSFORM_NONE)` |

    The text is not altered.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TEXT_TRANSFORM_UPPERCASE](./index.md#TEXT_TRANSFORM_UPPERCASE)` |

    Forces all letters to be displayed in uppercase.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TEXT_TRANSLATE_ANCHOR_MAP](./index.md#TEXT_TRANSLATE_ANCHOR_MAP)` |

    The text is translated relative to the map.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TEXT_TRANSLATE_ANCHOR_VIEWPORT](./index.md#TEXT_TRANSLATE_ANCHOR_VIEWPORT)` |

    The text is translated relative to the viewport.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TEXT_WRITING_MODE_HORIZONTAL](./index.md#TEXT_WRITING_MODE_HORIZONTAL)` |

    If a text's language supports horizontal writing mode, symbols with point placement would be laid out horizontally.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[TEXT_WRITING_MODE_VERTICAL](./index.md#TEXT_WRITING_MODE_VERTICAL)` |

    If a text's language supports vertical writing mode, symbols with point placement would be laid out vertically.

     |
    | `static final [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[VISIBLE](./index.md#VISIBLE)` |

    The layer is shown.

     |

-   ## Method Summary

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details

    -   ### VISIBLE

        ```
        public static final String VISIBLE
        ```

        The layer is shown.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.VISIBLE)

    -   ### NONE

        ```
        public static final String NONE
        ```

        The layer is hidden.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.NONE)

    -   ### LINE\_CAP\_BUTT

        ```
        public static final String LINE_CAP_BUTT
        ```

        A cap with a squared-off end which is drawn to the exact endpoint of the line.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.LINE_CAP_BUTT)

    -   ### LINE\_CAP\_ROUND

        ```
        public static final String LINE_CAP_ROUND
        ```

        A cap with a rounded end which is drawn beyond the endpoint of the line at a radius of one-half of the line's width and centered on the endpoint of the line.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.LINE_CAP_ROUND)

    -   ### LINE\_CAP\_SQUARE

        ```
        public static final String LINE_CAP_SQUARE
        ```

        A cap with a squared-off end which is drawn beyond the endpoint of the line at a distance of one-half of the line's width.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.LINE_CAP_SQUARE)

    -   ### LINE\_JOIN\_BEVEL

        ```
        public static final String LINE_JOIN_BEVEL
        ```

        A join with a squared-off end which is drawn beyond the endpoint of the line at a distance of one-half of the line's width.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.LINE_JOIN_BEVEL)

    -   ### LINE\_JOIN\_ROUND

        ```
        public static final String LINE_JOIN_ROUND
        ```

        A join with a rounded end which is drawn beyond the endpoint of the line at a radius of one-half of the line's width and centered on the endpoint of the line.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.LINE_JOIN_ROUND)

    -   ### LINE\_JOIN\_MITER

        ```
        public static final String LINE_JOIN_MITER
        ```

        A join with a sharp, angled corner which is drawn with the outer sides beyond the endpoint of the path until they meet.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.LINE_JOIN_MITER)

    -   ### SYMBOL\_PLACEMENT\_POINT

        ```
        public static final String SYMBOL_PLACEMENT_POINT
        ```

        The label is placed at the point where the geometry is located.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.SYMBOL_PLACEMENT_POINT)

    -   ### SYMBOL\_PLACEMENT\_LINE

        ```
        public static final String SYMBOL_PLACEMENT_LINE
        ```

        The label is placed along the line of the geometry. Can only be used on LineString and Polygon geometries.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.SYMBOL_PLACEMENT_LINE)

    -   ### SYMBOL\_PLACEMENT\_LINE\_CENTER

        ```
        public static final String SYMBOL_PLACEMENT_LINE_CENTER
        ```

        The label is placed at the center of the line of the geometry. Can only be used on LineString and Polygon geometries. Note that a single feature in a vector tile may contain multiple line geometries.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.SYMBOL_PLACEMENT_LINE_CENTER)

    -   ### SYMBOL\_Z\_ORDER\_AUTO

        ```
        public static final String SYMBOL_Z_ORDER_AUTO
        ```

        If symbol sort key is set, sort based on that. Otherwise sort symbols by their y-position relative to the viewport.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.SYMBOL_Z_ORDER_AUTO)

    -   ### SYMBOL\_Z\_ORDER\_VIEWPORT\_Y

        ```
        public static final String SYMBOL_Z_ORDER_VIEWPORT_Y
        ```

        Symbols will be sorted by their y-position relative to the viewport.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.SYMBOL_Z_ORDER_VIEWPORT_Y)

    -   ### SYMBOL\_Z\_ORDER\_SOURCE

        ```
        public static final String SYMBOL_Z_ORDER_SOURCE
        ```

        Symbols will be rendered in the same order as the source data with no sorting applied.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.SYMBOL_Z_ORDER_SOURCE)

    -   ### ICON\_ROTATION\_ALIGNMENT\_MAP

        ```
        public static final String ICON_ROTATION_ALIGNMENT_MAP
        ```

        When [`Property.SYMBOL_PLACEMENT`](../Property.SYMBOL_PLACEMENT/index.md) is set to [`SYMBOL_PLACEMENT_POINT`](./index.md#SYMBOL_PLACEMENT_POINT), aligns icons east-west. When [`Property.SYMBOL_PLACEMENT`](../Property.SYMBOL_PLACEMENT/index.md) is set to [`SYMBOL_PLACEMENT_LINE`](./index.md#SYMBOL_PLACEMENT_LINE) or [`SYMBOL_PLACEMENT_LINE_CENTER`](./index.md#SYMBOL_PLACEMENT_LINE_CENTER), aligns icon x-axes with the line.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.ICON_ROTATION_ALIGNMENT_MAP)

    -   ### ICON\_ROTATION\_ALIGNMENT\_VIEWPORT

        ```
        public static final String ICON_ROTATION_ALIGNMENT_VIEWPORT
        ```

        Produces icons whose x-axes are aligned with the x-axis of the viewport, regardless of the value of [`Property.SYMBOL_PLACEMENT`](../Property.SYMBOL_PLACEMENT/index.md).

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.ICON_ROTATION_ALIGNMENT_VIEWPORT)

    -   ### ICON\_ROTATION\_ALIGNMENT\_AUTO

        ```
        public static final String ICON_ROTATION_ALIGNMENT_AUTO
        ```

        When [`Property.SYMBOL_PLACEMENT`](../Property.SYMBOL_PLACEMENT/index.md) is set to [`SYMBOL_PLACEMENT_POINT`](./index.md#SYMBOL_PLACEMENT_POINT), this is equivalent to [`ICON_ROTATION_ALIGNMENT_VIEWPORT`](./index.md#ICON_ROTATION_ALIGNMENT_VIEWPORT). When [`Property.SYMBOL_PLACEMENT`](../Property.SYMBOL_PLACEMENT/index.md) is set to [`SYMBOL_PLACEMENT_LINE`](./index.md#SYMBOL_PLACEMENT_LINE) or [`SYMBOL_PLACEMENT_LINE_CENTER`](./index.md#SYMBOL_PLACEMENT_LINE_CENTER), this is equivalent to [`ICON_ROTATION_ALIGNMENT_MAP`](./index.md#ICON_ROTATION_ALIGNMENT_MAP).

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.ICON_ROTATION_ALIGNMENT_AUTO)

    -   ### ICON\_TEXT\_FIT\_NONE

        ```
        public static final String ICON_TEXT_FIT_NONE
        ```

        The icon is displayed at its intrinsic aspect ratio.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.ICON_TEXT_FIT_NONE)

    -   ### ICON\_TEXT\_FIT\_WIDTH

        ```
        public static final String ICON_TEXT_FIT_WIDTH
        ```

        The icon is scaled in the x-dimension to fit the width of the text.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.ICON_TEXT_FIT_WIDTH)

    -   ### ICON\_TEXT\_FIT\_HEIGHT

        ```
        public static final String ICON_TEXT_FIT_HEIGHT
        ```

        The icon is scaled in the y-dimension to fit the height of the text.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.ICON_TEXT_FIT_HEIGHT)

    -   ### ICON\_TEXT\_FIT\_BOTH

        ```
        public static final String ICON_TEXT_FIT_BOTH
        ```

        The icon is scaled in both x- and y-dimensions.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.ICON_TEXT_FIT_BOTH)

    -   ### ICON\_ANCHOR\_CENTER

        ```
        public static final String ICON_ANCHOR_CENTER
        ```

        The center of the icon is placed closest to the anchor.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.ICON_ANCHOR_CENTER)

    -   ### ICON\_ANCHOR\_LEFT

        ```
        public static final String ICON_ANCHOR_LEFT
        ```

        The left side of the icon is placed closest to the anchor.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.ICON_ANCHOR_LEFT)

    -   ### ICON\_ANCHOR\_RIGHT

        ```
        public static final String ICON_ANCHOR_RIGHT
        ```

        The right side of the icon is placed closest to the anchor.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.ICON_ANCHOR_RIGHT)

    -   ### ICON\_ANCHOR\_TOP

        ```
        public static final String ICON_ANCHOR_TOP
        ```

        The top of the icon is placed closest to the anchor.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.ICON_ANCHOR_TOP)

    -   ### ICON\_ANCHOR\_BOTTOM

        ```
        public static final String ICON_ANCHOR_BOTTOM
        ```

        The bottom of the icon is placed closest to the anchor.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.ICON_ANCHOR_BOTTOM)

    -   ### ICON\_ANCHOR\_TOP\_LEFT

        ```
        public static final String ICON_ANCHOR_TOP_LEFT
        ```

        The top left corner of the icon is placed closest to the anchor.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.ICON_ANCHOR_TOP_LEFT)

    -   ### ICON\_ANCHOR\_TOP\_RIGHT

        ```
        public static final String ICON_ANCHOR_TOP_RIGHT
        ```

        The top right corner of the icon is placed closest to the anchor.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.ICON_ANCHOR_TOP_RIGHT)

    -   ### ICON\_ANCHOR\_BOTTOM\_LEFT

        ```
        public static final String ICON_ANCHOR_BOTTOM_LEFT
        ```

        The bottom left corner of the icon is placed closest to the anchor.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.ICON_ANCHOR_BOTTOM_LEFT)

    -   ### ICON\_ANCHOR\_BOTTOM\_RIGHT

        ```
        public static final String ICON_ANCHOR_BOTTOM_RIGHT
        ```

        The bottom right corner of the icon is placed closest to the anchor.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.ICON_ANCHOR_BOTTOM_RIGHT)

    -   ### ICON\_PITCH\_ALIGNMENT\_MAP

        ```
        public static final String ICON_PITCH_ALIGNMENT_MAP
        ```

        The icon is aligned to the plane of the map.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.ICON_PITCH_ALIGNMENT_MAP)

    -   ### ICON\_PITCH\_ALIGNMENT\_VIEWPORT

        ```
        public static final String ICON_PITCH_ALIGNMENT_VIEWPORT
        ```

        The icon is aligned to the plane of the viewport.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.ICON_PITCH_ALIGNMENT_VIEWPORT)

    -   ### ICON\_PITCH\_ALIGNMENT\_AUTO

        ```
        public static final String ICON_PITCH_ALIGNMENT_AUTO
        ```

        Automatically matches the value of [`Property.ICON_ROTATION_ALIGNMENT`](../Property.ICON_ROTATION_ALIGNMENT/index.md).

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.ICON_PITCH_ALIGNMENT_AUTO)

    -   ### TEXT\_PITCH\_ALIGNMENT\_MAP

        ```
        public static final String TEXT_PITCH_ALIGNMENT_MAP
        ```

        The text is aligned to the plane of the map.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.TEXT_PITCH_ALIGNMENT_MAP)

    -   ### TEXT\_PITCH\_ALIGNMENT\_VIEWPORT

        ```
        public static final String TEXT_PITCH_ALIGNMENT_VIEWPORT
        ```

        The text is aligned to the plane of the viewport.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.TEXT_PITCH_ALIGNMENT_VIEWPORT)

    -   ### TEXT\_PITCH\_ALIGNMENT\_AUTO

        ```
        public static final String TEXT_PITCH_ALIGNMENT_AUTO
        ```

        Automatically matches the value of [`Property.TEXT_ROTATION_ALIGNMENT`](../Property.TEXT_ROTATION_ALIGNMENT/index.md).

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.TEXT_PITCH_ALIGNMENT_AUTO)

    -   ### TEXT\_ROTATION\_ALIGNMENT\_MAP

        ```
        public static final String TEXT_ROTATION_ALIGNMENT_MAP
        ```

        When [`Property.SYMBOL_PLACEMENT`](../Property.SYMBOL_PLACEMENT/index.md) is set to [`SYMBOL_PLACEMENT_POINT`](./index.md#SYMBOL_PLACEMENT_POINT), aligns text east-west. When [`Property.SYMBOL_PLACEMENT`](../Property.SYMBOL_PLACEMENT/index.md) is set to [`SYMBOL_PLACEMENT_LINE`](./index.md#SYMBOL_PLACEMENT_LINE) or [`SYMBOL_PLACEMENT_LINE_CENTER`](./index.md#SYMBOL_PLACEMENT_LINE_CENTER), aligns text x-axes with the line.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.TEXT_ROTATION_ALIGNMENT_MAP)

    -   ### TEXT\_ROTATION\_ALIGNMENT\_VIEWPORT

        ```
        public static final String TEXT_ROTATION_ALIGNMENT_VIEWPORT
        ```

        Produces glyphs whose x-axes are aligned with the x-axis of the viewport, regardless of the value of [`Property.SYMBOL_PLACEMENT`](../Property.SYMBOL_PLACEMENT/index.md).

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.TEXT_ROTATION_ALIGNMENT_VIEWPORT)

    -   ### TEXT\_ROTATION\_ALIGNMENT\_AUTO

        ```
        public static final String TEXT_ROTATION_ALIGNMENT_AUTO
        ```

        When [`Property.SYMBOL_PLACEMENT`](../Property.SYMBOL_PLACEMENT/index.md) is set to [`SYMBOL_PLACEMENT_POINT`](./index.md#SYMBOL_PLACEMENT_POINT), this is equivalent to [`TEXT_ROTATION_ALIGNMENT_VIEWPORT`](./index.md#TEXT_ROTATION_ALIGNMENT_VIEWPORT). When [`Property.SYMBOL_PLACEMENT`](../Property.SYMBOL_PLACEMENT/index.md) is set to [`SYMBOL_PLACEMENT_LINE`](./index.md#SYMBOL_PLACEMENT_LINE) or [`SYMBOL_PLACEMENT_LINE_CENTER`](./index.md#SYMBOL_PLACEMENT_LINE_CENTER), this is equivalent to [`TEXT_ROTATION_ALIGNMENT_MAP`](./index.md#TEXT_ROTATION_ALIGNMENT_MAP).

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.TEXT_ROTATION_ALIGNMENT_AUTO)

    -   ### TEXT\_JUSTIFY\_AUTO

        ```
        public static final String TEXT_JUSTIFY_AUTO
        ```

        The text is aligned towards the anchor position.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.TEXT_JUSTIFY_AUTO)

    -   ### TEXT\_JUSTIFY\_LEFT

        ```
        public static final String TEXT_JUSTIFY_LEFT
        ```

        The text is aligned to the left.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.TEXT_JUSTIFY_LEFT)

    -   ### TEXT\_JUSTIFY\_CENTER

        ```
        public static final String TEXT_JUSTIFY_CENTER
        ```

        The text is centered.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.TEXT_JUSTIFY_CENTER)

    -   ### TEXT\_JUSTIFY\_RIGHT

        ```
        public static final String TEXT_JUSTIFY_RIGHT
        ```

        The text is aligned to the right.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.TEXT_JUSTIFY_RIGHT)

    -   ### TEXT\_ANCHOR\_CENTER

        ```
        public static final String TEXT_ANCHOR_CENTER
        ```

        The center of the text is placed closest to the anchor.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.TEXT_ANCHOR_CENTER)

    -   ### TEXT\_ANCHOR\_LEFT

        ```
        public static final String TEXT_ANCHOR_LEFT
        ```

        The left side of the text is placed closest to the anchor.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.TEXT_ANCHOR_LEFT)

    -   ### TEXT\_ANCHOR\_RIGHT

        ```
        public static final String TEXT_ANCHOR_RIGHT
        ```

        The right side of the text is placed closest to the anchor.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.TEXT_ANCHOR_RIGHT)

    -   ### TEXT\_ANCHOR\_TOP

        ```
        public static final String TEXT_ANCHOR_TOP
        ```

        The top of the text is placed closest to the anchor.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.TEXT_ANCHOR_TOP)

    -   ### TEXT\_ANCHOR\_BOTTOM

        ```
        public static final String TEXT_ANCHOR_BOTTOM
        ```

        The bottom of the text is placed closest to the anchor.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.TEXT_ANCHOR_BOTTOM)

    -   ### TEXT\_ANCHOR\_TOP\_LEFT

        ```
        public static final String TEXT_ANCHOR_TOP_LEFT
        ```

        The top left corner of the text is placed closest to the anchor.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.TEXT_ANCHOR_TOP_LEFT)

    -   ### TEXT\_ANCHOR\_TOP\_RIGHT

        ```
        public static final String TEXT_ANCHOR_TOP_RIGHT
        ```

        The top right corner of the text is placed closest to the anchor.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.TEXT_ANCHOR_TOP_RIGHT)

    -   ### TEXT\_ANCHOR\_BOTTOM\_LEFT

        ```
        public static final String TEXT_ANCHOR_BOTTOM_LEFT
        ```

        The bottom left corner of the text is placed closest to the anchor.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.TEXT_ANCHOR_BOTTOM_LEFT)

    -   ### TEXT\_ANCHOR\_BOTTOM\_RIGHT

        ```
        public static final String TEXT_ANCHOR_BOTTOM_RIGHT
        ```

        The bottom right corner of the text is placed closest to the anchor.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.TEXT_ANCHOR_BOTTOM_RIGHT)

    -   ### TEXT\_TRANSFORM\_NONE

        ```
        public static final String TEXT_TRANSFORM_NONE
        ```

        The text is not altered.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.TEXT_TRANSFORM_NONE)

    -   ### TEXT\_TRANSFORM\_UPPERCASE

        ```
        public static final String TEXT_TRANSFORM_UPPERCASE
        ```

        Forces all letters to be displayed in uppercase.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.TEXT_TRANSFORM_UPPERCASE)

    -   ### TEXT\_TRANSFORM\_LOWERCASE

        ```
        public static final String TEXT_TRANSFORM_LOWERCASE
        ```

        Forces all letters to be displayed in lowercase.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.TEXT_TRANSFORM_LOWERCASE)

    -   ### FILL\_TRANSLATE\_ANCHOR\_MAP

        ```
        public static final String FILL_TRANSLATE_ANCHOR_MAP
        ```

        The fill is translated relative to the map.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.FILL_TRANSLATE_ANCHOR_MAP)

    -   ### FILL\_TRANSLATE\_ANCHOR\_VIEWPORT

        ```
        public static final String FILL_TRANSLATE_ANCHOR_VIEWPORT
        ```

        The fill is translated relative to the viewport.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.FILL_TRANSLATE_ANCHOR_VIEWPORT)

    -   ### LINE\_TRANSLATE\_ANCHOR\_MAP

        ```
        public static final String LINE_TRANSLATE_ANCHOR_MAP
        ```

        The line is translated relative to the map.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.LINE_TRANSLATE_ANCHOR_MAP)

    -   ### LINE\_TRANSLATE\_ANCHOR\_VIEWPORT

        ```
        public static final String LINE_TRANSLATE_ANCHOR_VIEWPORT
        ```

        The line is translated relative to the viewport.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.LINE_TRANSLATE_ANCHOR_VIEWPORT)

    -   ### ICON\_TRANSLATE\_ANCHOR\_MAP

        ```
        public static final String ICON_TRANSLATE_ANCHOR_MAP
        ```

        Icons are translated relative to the map.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.ICON_TRANSLATE_ANCHOR_MAP)

    -   ### ICON\_TRANSLATE\_ANCHOR\_VIEWPORT

        ```
        public static final String ICON_TRANSLATE_ANCHOR_VIEWPORT
        ```

        Icons are translated relative to the viewport.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.ICON_TRANSLATE_ANCHOR_VIEWPORT)

    -   ### TEXT\_TRANSLATE\_ANCHOR\_MAP

        ```
        public static final String TEXT_TRANSLATE_ANCHOR_MAP
        ```

        The text is translated relative to the map.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.TEXT_TRANSLATE_ANCHOR_MAP)

    -   ### TEXT\_TRANSLATE\_ANCHOR\_VIEWPORT

        ```
        public static final String TEXT_TRANSLATE_ANCHOR_VIEWPORT
        ```

        The text is translated relative to the viewport.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.TEXT_TRANSLATE_ANCHOR_VIEWPORT)

    -   ### CIRCLE\_TRANSLATE\_ANCHOR\_MAP

        ```
        public static final String CIRCLE_TRANSLATE_ANCHOR_MAP
        ```

        The circle is translated relative to the map.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.CIRCLE_TRANSLATE_ANCHOR_MAP)

    -   ### CIRCLE\_TRANSLATE\_ANCHOR\_VIEWPORT

        ```
        public static final String CIRCLE_TRANSLATE_ANCHOR_VIEWPORT
        ```

        The circle is translated relative to the viewport.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.CIRCLE_TRANSLATE_ANCHOR_VIEWPORT)

    -   ### CIRCLE\_PITCH\_SCALE\_MAP

        ```
        public static final String CIRCLE_PITCH_SCALE_MAP
        ```

        Circles are scaled according to their apparent distance to the camera.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.CIRCLE_PITCH_SCALE_MAP)

    -   ### CIRCLE\_PITCH\_SCALE\_VIEWPORT

        ```
        public static final String CIRCLE_PITCH_SCALE_VIEWPORT
        ```

        Circles are not scaled.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.CIRCLE_PITCH_SCALE_VIEWPORT)

    -   ### CIRCLE\_PITCH\_ALIGNMENT\_MAP

        ```
        public static final String CIRCLE_PITCH_ALIGNMENT_MAP
        ```

        The circle is aligned to the plane of the map.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.CIRCLE_PITCH_ALIGNMENT_MAP)

    -   ### CIRCLE\_PITCH\_ALIGNMENT\_VIEWPORT

        ```
        public static final String CIRCLE_PITCH_ALIGNMENT_VIEWPORT
        ```

        The circle is aligned to the plane of the viewport.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.CIRCLE_PITCH_ALIGNMENT_VIEWPORT)

    -   ### FILL\_EXTRUSION\_TRANSLATE\_ANCHOR\_MAP

        ```
        public static final String FILL_EXTRUSION_TRANSLATE_ANCHOR_MAP
        ```

        The fill extrusion is translated relative to the map.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.FILL_EXTRUSION_TRANSLATE_ANCHOR_MAP)

    -   ### FILL\_EXTRUSION\_TRANSLATE\_ANCHOR\_VIEWPORT

        ```
        public static final String FILL_EXTRUSION_TRANSLATE_ANCHOR_VIEWPORT
        ```

        The fill extrusion is translated relative to the viewport.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.FILL_EXTRUSION_TRANSLATE_ANCHOR_VIEWPORT)

    -   ### RASTER\_RESAMPLING\_LINEAR

        ```
        public static final String RASTER_RESAMPLING_LINEAR
        ```

        (Bi)linear filtering interpolates pixel values using the weighted average of the four closest original source pixels creating a smooth but blurry look when overscaled

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.RASTER_RESAMPLING_LINEAR)

    -   ### RASTER\_RESAMPLING\_NEAREST

        ```
        public static final String RASTER_RESAMPLING_NEAREST
        ```

        Nearest neighbor filtering interpolates pixel values using the nearest original source pixel creating a sharp but pixelated look when overscaled

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.RASTER_RESAMPLING_NEAREST)

    -   ### HILLSHADE\_ILLUMINATION\_ANCHOR\_MAP

        ```
        public static final String HILLSHADE_ILLUMINATION_ANCHOR_MAP
        ```

        The hillshade illumination is relative to the north direction.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.HILLSHADE_ILLUMINATION_ANCHOR_MAP)

    -   ### HILLSHADE\_ILLUMINATION\_ANCHOR\_VIEWPORT

        ```
        public static final String HILLSHADE_ILLUMINATION_ANCHOR_VIEWPORT
        ```

        The hillshade illumination is relative to the top of the viewport.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.HILLSHADE_ILLUMINATION_ANCHOR_VIEWPORT)

    -   ### ANCHOR\_MAP

        ```
        public static final String ANCHOR_MAP
        ```

        The position of the light source is aligned to the rotation of the map.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.ANCHOR_MAP)

    -   ### ANCHOR\_VIEWPORT

        ```
        public static final String ANCHOR_VIEWPORT
        ```

        The position of the light source is aligned to the rotation of the viewport.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.ANCHOR_VIEWPORT)

    -   ### TEXT\_WRITING\_MODE\_HORIZONTAL

        ```
        public static final String TEXT_WRITING_MODE_HORIZONTAL
        ```

        If a text's language supports horizontal writing mode, symbols with point placement would be laid out horizontally.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.TEXT_WRITING_MODE_HORIZONTAL)

    -   ### TEXT\_WRITING\_MODE\_VERTICAL

        ```
        public static final String TEXT_WRITING_MODE_VERTICAL
        ```

        If a text's language supports vertical writing mode, symbols with point placement would be laid out vertically.

        -   **See Also:**
            -   [Constant Field Values](../../../../../../constant-values/index.md#com.trimblemaps.mapsdk.style.layers.Property.TEXT_WRITING_MODE_VERTICAL)

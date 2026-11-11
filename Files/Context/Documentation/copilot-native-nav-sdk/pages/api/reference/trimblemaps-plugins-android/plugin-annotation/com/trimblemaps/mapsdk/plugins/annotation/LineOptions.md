---
title: "Class LineOptions"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/com/trimblemaps/mapsdk/plugins/annotation/LineOptions.html"
fetched_at: "2026-11-03T23:40:27.895Z"
---

Package [com.trimblemaps.mapsdk.plugins.annotation](./package-summary.md)

# Class LineOptions

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.plugins.annotation.Options](./Options.md "class in com.trimblemaps.mapsdk.plugins.annotation")<[Line](./Line.md "class in com.trimblemaps.mapsdk.plugins.annotation")\>

com.trimblemaps.mapsdk.plugins.annotation.LineOptions

* * *

public class LineOptions extends [Options](./Options.md "class in com.trimblemaps.mapsdk.plugins.annotation")<[Line](./Line.md "class in com.trimblemaps.mapsdk.plugins.annotation")\>

Builder class from which a line is created.

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[LineOptions](#%3Cinit%3E\(\))()`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `com.google.gson.JsonElement`

    `[getData](#getData\(\))()`

    Get the arbitrary json data of the annotation.

    `boolean`

    `[getDraggable](#getDraggable\(\))()`

    Returns whether this line is draggable, meaning it can be dragged across the screen when touched and moved.

    `com.trimblemaps.geojson.LineString`

    `[getGeometry](#getGeometry\(\))()`

    Get the geometry of the line, which represents the location of the line on the map

    `[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng>`

    `[getLatLngs](#getLatLngs\(\))()`

    Get a list of LatLng for the line, which represents the locations of the line on the map

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getLineBlur](#getLineBlur\(\))()`

    Get the current configured line-blur for the line

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getLineColor](#getLineColor\(\))()`

    Get the current configured line-color for the line

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getLineGapWidth](#getLineGapWidth\(\))()`

    Get the current configured line-gap-width for the line

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getLineJoin](#getLineJoin\(\))()`

    Get the current configured line-join for the line

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getLineOffset](#getLineOffset\(\))()`

    Get the current configured line-offset for the line

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getLineOpacity](#getLineOpacity\(\))()`

    Get the current configured line-opacity for the line

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getLinePattern](#getLinePattern\(\))()`

    Get the current configured line-pattern for the line

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getLineWidth](#getLineWidth\(\))()`

    Get the current configured line-width for the line

    `[LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withData](#withData\(com.google.gson.JsonElement\))(com.google.gson.JsonElement jsonElement)`

    Set the arbitrary json data of the annotation.

    `[LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withDraggable](#withDraggable\(boolean\))(boolean draggable)`

    Set whether this line should be draggable, meaning it can be dragged across the screen when touched and moved.

    `[LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withGeometry](#withGeometry\(com.trimblemaps.geojson.LineString\))(com.trimblemaps.geojson.LineString geometry)`

    Set the geometry of the line, which represents the location of the line on the map

    `[LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withLatLngs](#withLatLngs\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng> latLngs)`

    Set a list of LatLng for the line, which represents the locations of the line on the map

    `[LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withLineBlur](#withLineBlur\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") lineBlur)`

    Set line-blur to initialise the line with.

    `[LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withLineColor](#withLineColor\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") lineColor)`

    Set line-color to initialise the line with.

    `[LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withLineGapWidth](#withLineGapWidth\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") lineGapWidth)`

    Set line-gap-width to initialise the line with.

    `[LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withLineJoin](#withLineJoin\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") lineJoin)`

    Set line-join to initialise the line with.

    `[LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withLineOffset](#withLineOffset\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") lineOffset)`

    Set line-offset to initialise the line with.

    `[LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withLineOpacity](#withLineOpacity\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") lineOpacity)`

    Set line-opacity to initialise the line with.

    `[LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withLinePattern](#withLinePattern\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") linePattern)`

    Set line-pattern to initialise the line with.

    `[LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withLineWidth](#withLineWidth\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") lineWidth)`

    Set line-width to initialise the line with.

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#constructor-detail)

    -   ### LineOptions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#\<init\>\(\))

        public LineOptions()

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-detail)

    -   ### withLineJoin [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withLineJoin\(java.lang.String\))

        public [LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withLineJoin([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") lineJoin)

        Set line-join to initialise the line with.

        The display of lines when joining.

        **Parameters:**

        `lineJoin` - the line-join value

        **Returns:**

        this

    -   ### getLineJoin [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLineJoin\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getLineJoin()

        Get the current configured line-join for the line

        The display of lines when joining.

        **Returns:**

        lineJoin value

    -   ### withLineOpacity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withLineOpacity\(java.lang.Float\))

        public [LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withLineOpacity([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") lineOpacity)

        Set line-opacity to initialise the line with.

        The opacity at which the line will be drawn.

        **Parameters:**

        `lineOpacity` - the line-opacity value

        **Returns:**

        this

    -   ### getLineOpacity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLineOpacity\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getLineOpacity()

        Get the current configured line-opacity for the line

        The opacity at which the line will be drawn.

        **Returns:**

        lineOpacity value

    -   ### withLineColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withLineColor\(java.lang.String\))

        public [LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withLineColor([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") lineColor)

        Set line-color to initialise the line with.

        The color with which the line will be drawn.

        **Parameters:**

        `lineColor` - the line-color value

        **Returns:**

        this

    -   ### getLineColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLineColor\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getLineColor()

        Get the current configured line-color for the line

        The color with which the line will be drawn.

        **Returns:**

        lineColor value

    -   ### withLineWidth [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withLineWidth\(java.lang.Float\))

        public [LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withLineWidth([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") lineWidth)

        Set line-width to initialise the line with.

        Stroke thickness.

        **Parameters:**

        `lineWidth` - the line-width value

        **Returns:**

        this

    -   ### getLineWidth [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLineWidth\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getLineWidth()

        Get the current configured line-width for the line

        Stroke thickness.

        **Returns:**

        lineWidth value

    -   ### withLineGapWidth [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withLineGapWidth\(java.lang.Float\))

        public [LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withLineGapWidth([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") lineGapWidth)

        Set line-gap-width to initialise the line with.

        Draws a line casing outside of a line's actual path. Value indicates the width of the inner gap.

        **Parameters:**

        `lineGapWidth` - the line-gap-width value

        **Returns:**

        this

    -   ### getLineGapWidth [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLineGapWidth\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getLineGapWidth()

        Get the current configured line-gap-width for the line

        Draws a line casing outside of a line's actual path. Value indicates the width of the inner gap.

        **Returns:**

        lineGapWidth value

    -   ### withLineOffset [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withLineOffset\(java.lang.Float\))

        public [LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withLineOffset([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") lineOffset)

        Set line-offset to initialise the line with.

        The line's offset. For linear features, a positive value offsets the line to the right, relative to the direction of the line, and a negative value to the left. For polygon features, a positive value results in an inset, and a negative value results in an outset.

        **Parameters:**

        `lineOffset` - the line-offset value

        **Returns:**

        this

    -   ### getLineOffset [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLineOffset\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getLineOffset()

        Get the current configured line-offset for the line

        The line's offset. For linear features, a positive value offsets the line to the right, relative to the direction of the line, and a negative value to the left. For polygon features, a positive value results in an inset, and a negative value results in an outset.

        **Returns:**

        lineOffset value

    -   ### withLineBlur [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withLineBlur\(java.lang.Float\))

        public [LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withLineBlur([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") lineBlur)

        Set line-blur to initialise the line with.

        Blur applied to the line, in density-independent pixels.

        **Parameters:**

        `lineBlur` - the line-blur value

        **Returns:**

        this

    -   ### getLineBlur [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLineBlur\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getLineBlur()

        Get the current configured line-blur for the line

        Blur applied to the line, in density-independent pixels.

        **Returns:**

        lineBlur value

    -   ### withLinePattern [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withLinePattern\(java.lang.String\))

        public [LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withLinePattern([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") linePattern)

        Set line-pattern to initialise the line with.

        Name of image in sprite to use for drawing image lines. For seamless patterns, image width must be a factor of two (2, 4, 8, ..., 512). Note that zoom-dependent expressions will be evaluated only at integer zoom levels.

        **Parameters:**

        `linePattern` - the line-pattern value

        **Returns:**

        this

    -   ### getLinePattern [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLinePattern\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getLinePattern()

        Get the current configured line-pattern for the line

        Name of image in sprite to use for drawing image lines. For seamless patterns, image width must be a factor of two (2, 4, 8, ..., 512). Note that zoom-dependent expressions will be evaluated only at integer zoom levels.

        **Returns:**

        linePattern value

    -   ### withLatLngs [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withLatLngs\(java.util.List\))

        public [LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withLatLngs([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng> latLngs)

        Set a list of LatLng for the line, which represents the locations of the line on the map

        **Parameters:**

        `latLngs` - a list of the locations of the line in a longitude and latitude pairs

        **Returns:**

        this

    -   ### getLatLngs [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLatLngs\(\))

        public [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng> getLatLngs()

        Get a list of LatLng for the line, which represents the locations of the line on the map

        **Returns:**

        a list of the locations of the line in a longitude and latitude pairs

    -   ### withGeometry [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withGeometry\(com.trimblemaps.geojson.LineString\))

        public [LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withGeometry(com.trimblemaps.geojson.LineString geometry)

        Set the geometry of the line, which represents the location of the line on the map

        **Parameters:**

        `geometry` - the location of the line

        **Returns:**

        this

    -   ### getGeometry [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getGeometry\(\))

        public com.trimblemaps.geojson.LineString getGeometry()

        Get the geometry of the line, which represents the location of the line on the map

        **Returns:**

        the location of the line

    -   ### getDraggable [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getDraggable\(\))

        public boolean getDraggable()

        Returns whether this line is draggable, meaning it can be dragged across the screen when touched and moved.

        **Returns:**

        draggable when touched

    -   ### withDraggable [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withDraggable\(boolean\))

        public [LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withDraggable(boolean draggable)

        Set whether this line should be draggable, meaning it can be dragged across the screen when touched and moved.

        **Parameters:**

        `draggable` - should be draggable

    -   ### withData [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withData\(com.google.gson.JsonElement\))

        public [LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withData(@Nullable com.google.gson.JsonElement jsonElement)

        Set the arbitrary json data of the annotation.

        **Parameters:**

        `jsonElement` - the arbitrary json element data

    -   ### getData [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getData\(\))

        @Nullable public com.google.gson.JsonElement getData()

        Get the arbitrary json data of the annotation.

        **Returns:**

        the arbitrary json object data if set, else null

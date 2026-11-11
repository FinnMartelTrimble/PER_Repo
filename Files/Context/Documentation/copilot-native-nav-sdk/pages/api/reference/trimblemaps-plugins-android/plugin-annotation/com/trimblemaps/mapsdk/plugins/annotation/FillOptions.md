---
title: "Class FillOptions"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/com/trimblemaps/mapsdk/plugins/annotation/FillOptions.html"
fetched_at: "2026-11-03T23:40:25.547Z"
---

Package [com.trimblemaps.mapsdk.plugins.annotation](./package-summary.md)

# Class FillOptions

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.plugins.annotation.Options](./Options.md "class in com.trimblemaps.mapsdk.plugins.annotation")<[Fill](./Fill.md "class in com.trimblemaps.mapsdk.plugins.annotation")\>

com.trimblemaps.mapsdk.plugins.annotation.FillOptions

* * *

public class FillOptions extends [Options](./Options.md "class in com.trimblemaps.mapsdk.plugins.annotation")<[Fill](./Fill.md "class in com.trimblemaps.mapsdk.plugins.annotation")\>

Builder class from which a fill is created.

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[FillOptions](#%3Cinit%3E\(\))()`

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

    Returns whether this fill is draggable, meaning it can be dragged across the screen when touched and moved.

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getFillColor](#getFillColor\(\))()`

    Get the current configured fill-color for the fill

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getFillOpacity](#getFillOpacity\(\))()`

    Get the current configured fill-opacity for the fill

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getFillOutlineColor](#getFillOutlineColor\(\))()`

    Get the current configured fill-outline-color for the fill

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getFillPattern](#getFillPattern\(\))()`

    Get the current configured fill-pattern for the fill

    `com.trimblemaps.geojson.Polygon`

    `[getGeometry](#getGeometry\(\))()`

    Get the geometry of the fill, which represents the location of the fill on the map

    `[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng>>`

    `[getLatLngs](#getLatLngs\(\))()`

    Get a list of lists of LatLng for the fill, which represents the locations of the fill on the map

    `[FillOptions](./FillOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withData](#withData\(com.google.gson.JsonElement\))(com.google.gson.JsonElement jsonElement)`

    Set the arbitrary json data of the annotation.

    `[FillOptions](./FillOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withDraggable](#withDraggable\(boolean\))(boolean draggable)`

    Set whether this fill should be draggable, meaning it can be dragged across the screen when touched and moved.

    `[FillOptions](./FillOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withFillColor](#withFillColor\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") fillColor)`

    Set fill-color to initialise the fill with.

    `[FillOptions](./FillOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withFillOpacity](#withFillOpacity\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") fillOpacity)`

    Set fill-opacity to initialise the fill with.

    `[FillOptions](./FillOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withFillOutlineColor](#withFillOutlineColor\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") fillOutlineColor)`

    Set fill-outline-color to initialise the fill with.

    `[FillOptions](./FillOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withFillPattern](#withFillPattern\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") fillPattern)`

    Set fill-pattern to initialise the fill with.

    `[FillOptions](./FillOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withGeometry](#withGeometry\(com.trimblemaps.geojson.Polygon\))(com.trimblemaps.geojson.Polygon geometry)`

    Set the geometry of the fill, which represents the location of the fill on the map

    `[FillOptions](./FillOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withLatLngs](#withLatLngs\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng>> latLngs)`

    Set a list of lists of LatLng for the fill, which represents the locations of the fill on the map

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#constructor-detail)

    -   ### FillOptions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#\<init\>\(\))

        public FillOptions()

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-detail)

    -   ### withFillOpacity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withFillOpacity\(java.lang.Float\))

        public [FillOptions](./FillOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withFillOpacity([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") fillOpacity)

        Set fill-opacity to initialise the fill with.

        The opacity of the entire fill layer. In contrast to the `PropertyFactory.fillColor(int)`, this value will also affect the 1px stroke around the fill, if the stroke is used.

        **Parameters:**

        `fillOpacity` - the fill-opacity value

        **Returns:**

        this

    -   ### getFillOpacity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getFillOpacity\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getFillOpacity()

        Get the current configured fill-opacity for the fill

        The opacity of the entire fill layer. In contrast to the `PropertyFactory.fillColor(int)`, this value will also affect the 1px stroke around the fill, if the stroke is used.

        **Returns:**

        fillOpacity value

    -   ### withFillColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withFillColor\(java.lang.String\))

        public [FillOptions](./FillOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withFillColor([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") fillColor)

        Set fill-color to initialise the fill with.

        The color of the filled part of this layer. This color can be specified as \`rgba\` with an alpha component and the color's opacity will not affect the opacity of the 1px stroke, if it is used.

        **Parameters:**

        `fillColor` - the fill-color value

        **Returns:**

        this

    -   ### getFillColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getFillColor\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getFillColor()

        Get the current configured fill-color for the fill

        The color of the filled part of this layer. This color can be specified as \`rgba\` with an alpha component and the color's opacity will not affect the opacity of the 1px stroke, if it is used.

        **Returns:**

        fillColor value

    -   ### withFillOutlineColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withFillOutlineColor\(java.lang.String\))

        public [FillOptions](./FillOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withFillOutlineColor([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") fillOutlineColor)

        Set fill-outline-color to initialise the fill with.

        The outline color of the fill. Matches the value of `PropertyFactory.fillColor(int)` if unspecified.

        **Parameters:**

        `fillOutlineColor` - the fill-outline-color value

        **Returns:**

        this

    -   ### getFillOutlineColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getFillOutlineColor\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getFillOutlineColor()

        Get the current configured fill-outline-color for the fill

        The outline color of the fill. Matches the value of `PropertyFactory.fillColor(int)` if unspecified.

        **Returns:**

        fillOutlineColor value

    -   ### withFillPattern [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withFillPattern\(java.lang.String\))

        public [FillOptions](./FillOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withFillPattern([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") fillPattern)

        Set fill-pattern to initialise the fill with.

        Name of image in sprite to use for drawing image fills. For seamless patterns, image width and height must be a factor of two (2, 4, 8, ..., 512). Note that zoom-dependent expressions will be evaluated only at integer zoom levels.

        **Parameters:**

        `fillPattern` - the fill-pattern value

        **Returns:**

        this

    -   ### getFillPattern [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getFillPattern\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getFillPattern()

        Get the current configured fill-pattern for the fill

        Name of image in sprite to use for drawing image fills. For seamless patterns, image width and height must be a factor of two (2, 4, 8, ..., 512). Note that zoom-dependent expressions will be evaluated only at integer zoom levels.

        **Returns:**

        fillPattern value

    -   ### withLatLngs [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withLatLngs\(java.util.List\))

        public [FillOptions](./FillOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withLatLngs([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng>> latLngs)

        Set a list of lists of LatLng for the fill, which represents the locations of the fill on the map

        **Parameters:**

        `latLngs` - a list of a lists of the locations of the line in a longitude and latitude pairs

        **Returns:**

        this

    -   ### getLatLngs [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLatLngs\(\))

        public [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng>> getLatLngs()

        Get a list of lists of LatLng for the fill, which represents the locations of the fill on the map

        **Returns:**

        a list of a lists of the locations of the line in a longitude and latitude pairs

    -   ### withGeometry [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withGeometry\(com.trimblemaps.geojson.Polygon\))

        public [FillOptions](./FillOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withGeometry(com.trimblemaps.geojson.Polygon geometry)

        Set the geometry of the fill, which represents the location of the fill on the map

        **Parameters:**

        `geometry` - the location of the fill

        **Returns:**

        this

    -   ### getGeometry [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getGeometry\(\))

        public com.trimblemaps.geojson.Polygon getGeometry()

        Get the geometry of the fill, which represents the location of the fill on the map

        **Returns:**

        the location of the fill

    -   ### getDraggable [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getDraggable\(\))

        public boolean getDraggable()

        Returns whether this fill is draggable, meaning it can be dragged across the screen when touched and moved.

        **Returns:**

        draggable when touched

    -   ### withDraggable [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withDraggable\(boolean\))

        public [FillOptions](./FillOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withDraggable(boolean draggable)

        Set whether this fill should be draggable, meaning it can be dragged across the screen when touched and moved.

        **Parameters:**

        `draggable` - should be draggable

    -   ### withData [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withData\(com.google.gson.JsonElement\))

        public [FillOptions](./FillOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withData(@Nullable com.google.gson.JsonElement jsonElement)

        Set the arbitrary json data of the annotation.

        **Parameters:**

        `jsonElement` - the arbitrary json element data

    -   ### getData [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getData\(\))

        @Nullable public com.google.gson.JsonElement getData()

        Get the arbitrary json data of the annotation.

        **Returns:**

        the arbitrary json object data if set, else null

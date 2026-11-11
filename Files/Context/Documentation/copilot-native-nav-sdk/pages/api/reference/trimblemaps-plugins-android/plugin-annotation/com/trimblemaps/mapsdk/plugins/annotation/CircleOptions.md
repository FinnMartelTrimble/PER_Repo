---
title: "Class CircleOptions"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/com/trimblemaps/mapsdk/plugins/annotation/CircleOptions.html"
fetched_at: "2026-11-03T23:40:21.592Z"
---

Package [com.trimblemaps.mapsdk.plugins.annotation](./package-summary.md)

# Class CircleOptions

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.plugins.annotation.Options](./Options.md "class in com.trimblemaps.mapsdk.plugins.annotation")<[Circle](./Circle.md "class in com.trimblemaps.mapsdk.plugins.annotation")\>

com.trimblemaps.mapsdk.plugins.annotation.CircleOptions

* * *

public class CircleOptions extends [Options](./Options.md "class in com.trimblemaps.mapsdk.plugins.annotation")<[Circle](./Circle.md "class in com.trimblemaps.mapsdk.plugins.annotation")\>

Builder class from which a circle is created.

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[CircleOptions](#%3Cinit%3E\(\))()`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getCircleBlur](#getCircleBlur\(\))()`

    Get the current configured circle-blur for the circle

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getCircleColor](#getCircleColor\(\))()`

    Get the current configured circle-color for the circle

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getCircleOpacity](#getCircleOpacity\(\))()`

    Get the current configured circle-opacity for the circle

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getCircleRadius](#getCircleRadius\(\))()`

    Get the current configured circle-radius for the circle

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getCircleStrokeColor](#getCircleStrokeColor\(\))()`

    Get the current configured circle-stroke-color for the circle

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getCircleStrokeOpacity](#getCircleStrokeOpacity\(\))()`

    Get the current configured circle-stroke-opacity for the circle

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getCircleStrokeWidth](#getCircleStrokeWidth\(\))()`

    Get the current configured circle-stroke-width for the circle

    `com.google.gson.JsonElement`

    `[getData](#getData\(\))()`

    Get the arbitrary json data of the annotation.

    `boolean`

    `[getDraggable](#getDraggable\(\))()`

    Returns whether this circle is draggable, meaning it can be dragged across the screen when touched and moved.

    `com.trimblemaps.geojson.Point`

    `[getGeometry](#getGeometry\(\))()`

    Get the geometry of the circle, which represents the location of the circle on the map

    `com.trimblemaps.mapsdk.geometry.LatLng`

    `[getLatLng](#getLatLng\(\))()`

    Get the LatLng of the circle, which represents the location of the circle on the map

    `[CircleOptions](./CircleOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withCircleBlur](#withCircleBlur\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") circleBlur)`

    Set circle-blur to initialise the circle with.

    `[CircleOptions](./CircleOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withCircleColor](#withCircleColor\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") circleColor)`

    Set circle-color to initialise the circle with.

    `[CircleOptions](./CircleOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withCircleOpacity](#withCircleOpacity\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") circleOpacity)`

    Set circle-opacity to initialise the circle with.

    `[CircleOptions](./CircleOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withCircleRadius](#withCircleRadius\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") circleRadius)`

    Set circle-radius to initialise the circle with.

    `[CircleOptions](./CircleOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withCircleStrokeColor](#withCircleStrokeColor\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") circleStrokeColor)`

    Set circle-stroke-color to initialise the circle with.

    `[CircleOptions](./CircleOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withCircleStrokeOpacity](#withCircleStrokeOpacity\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") circleStrokeOpacity)`

    Set circle-stroke-opacity to initialise the circle with.

    `[CircleOptions](./CircleOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withCircleStrokeWidth](#withCircleStrokeWidth\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") circleStrokeWidth)`

    Set circle-stroke-width to initialise the circle with.

    `[CircleOptions](./CircleOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withData](#withData\(com.google.gson.JsonElement\))(com.google.gson.JsonElement jsonElement)`

    Set the arbitrary json data of the annotation.

    `[CircleOptions](./CircleOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withDraggable](#withDraggable\(boolean\))(boolean draggable)`

    Set whether this circle should be draggable, meaning it can be dragged across the screen when touched and moved.

    `[CircleOptions](./CircleOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withGeometry](#withGeometry\(com.trimblemaps.geojson.Point\))(com.trimblemaps.geojson.Point geometry)`

    Set the geometry of the circle, which represents the location of the circle on the map

    `[CircleOptions](./CircleOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withLatLng](#withLatLng\(com.trimblemaps.mapsdk.geometry.LatLng\))(com.trimblemaps.mapsdk.geometry.LatLng latLng)`

    Set the LatLng of the circle, which represents the location of the circle on the map

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#constructor-detail)

    -   ### CircleOptions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#\<init\>\(\))

        public CircleOptions()

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-detail)

    -   ### withCircleRadius [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withCircleRadius\(java.lang.Float\))

        public [CircleOptions](./CircleOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withCircleRadius([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") circleRadius)

        Set circle-radius to initialise the circle with.

        Circle radius.

        **Parameters:**

        `circleRadius` - the circle-radius value

        **Returns:**

        this

    -   ### getCircleRadius [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getCircleRadius\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getCircleRadius()

        Get the current configured circle-radius for the circle

        Circle radius.

        **Returns:**

        circleRadius value

    -   ### withCircleColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withCircleColor\(java.lang.String\))

        public [CircleOptions](./CircleOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withCircleColor([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") circleColor)

        Set circle-color to initialise the circle with.

        The fill color of the circle.

        **Parameters:**

        `circleColor` - the circle-color value

        **Returns:**

        this

    -   ### getCircleColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getCircleColor\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getCircleColor()

        Get the current configured circle-color for the circle

        The fill color of the circle.

        **Returns:**

        circleColor value

    -   ### withCircleBlur [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withCircleBlur\(java.lang.Float\))

        public [CircleOptions](./CircleOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withCircleBlur([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") circleBlur)

        Set circle-blur to initialise the circle with.

        Amount to blur the circle. 1 blurs the circle such that only the centerpoint is full opacity.

        **Parameters:**

        `circleBlur` - the circle-blur value

        **Returns:**

        this

    -   ### getCircleBlur [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getCircleBlur\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getCircleBlur()

        Get the current configured circle-blur for the circle

        Amount to blur the circle. 1 blurs the circle such that only the centerpoint is full opacity.

        **Returns:**

        circleBlur value

    -   ### withCircleOpacity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withCircleOpacity\(java.lang.Float\))

        public [CircleOptions](./CircleOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withCircleOpacity([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") circleOpacity)

        Set circle-opacity to initialise the circle with.

        The opacity at which the circle will be drawn.

        **Parameters:**

        `circleOpacity` - the circle-opacity value

        **Returns:**

        this

    -   ### getCircleOpacity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getCircleOpacity\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getCircleOpacity()

        Get the current configured circle-opacity for the circle

        The opacity at which the circle will be drawn.

        **Returns:**

        circleOpacity value

    -   ### withCircleStrokeWidth [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withCircleStrokeWidth\(java.lang.Float\))

        public [CircleOptions](./CircleOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withCircleStrokeWidth([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") circleStrokeWidth)

        Set circle-stroke-width to initialise the circle with.

        The width of the circle's stroke. Strokes are placed outside of the `PropertyFactory.circleRadius(java.lang.Float)`.

        **Parameters:**

        `circleStrokeWidth` - the circle-stroke-width value

        **Returns:**

        this

    -   ### getCircleStrokeWidth [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getCircleStrokeWidth\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getCircleStrokeWidth()

        Get the current configured circle-stroke-width for the circle

        The width of the circle's stroke. Strokes are placed outside of the `PropertyFactory.circleRadius(java.lang.Float)`.

        **Returns:**

        circleStrokeWidth value

    -   ### withCircleStrokeColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withCircleStrokeColor\(java.lang.String\))

        public [CircleOptions](./CircleOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withCircleStrokeColor([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") circleStrokeColor)

        Set circle-stroke-color to initialise the circle with.

        The stroke color of the circle.

        **Parameters:**

        `circleStrokeColor` - the circle-stroke-color value

        **Returns:**

        this

    -   ### getCircleStrokeColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getCircleStrokeColor\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getCircleStrokeColor()

        Get the current configured circle-stroke-color for the circle

        The stroke color of the circle.

        **Returns:**

        circleStrokeColor value

    -   ### withCircleStrokeOpacity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withCircleStrokeOpacity\(java.lang.Float\))

        public [CircleOptions](./CircleOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withCircleStrokeOpacity([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") circleStrokeOpacity)

        Set circle-stroke-opacity to initialise the circle with.

        The opacity of the circle's stroke.

        **Parameters:**

        `circleStrokeOpacity` - the circle-stroke-opacity value

        **Returns:**

        this

    -   ### getCircleStrokeOpacity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getCircleStrokeOpacity\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getCircleStrokeOpacity()

        Get the current configured circle-stroke-opacity for the circle

        The opacity of the circle's stroke.

        **Returns:**

        circleStrokeOpacity value

    -   ### withLatLng [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withLatLng\(com.trimblemaps.mapsdk.geometry.LatLng\))

        public [CircleOptions](./CircleOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withLatLng(com.trimblemaps.mapsdk.geometry.LatLng latLng)

        Set the LatLng of the circle, which represents the location of the circle on the map

        **Parameters:**

        `latLng` - the location of the circle in a longitude and latitude pair

        **Returns:**

        this

    -   ### getLatLng [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLatLng\(\))

        public com.trimblemaps.mapsdk.geometry.LatLng getLatLng()

        Get the LatLng of the circle, which represents the location of the circle on the map

        **Returns:**

        the location of the circle in a longitude and latitude pair

    -   ### withGeometry [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withGeometry\(com.trimblemaps.geojson.Point\))

        public [CircleOptions](./CircleOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withGeometry(com.trimblemaps.geojson.Point geometry)

        Set the geometry of the circle, which represents the location of the circle on the map

        **Parameters:**

        `geometry` - the location of the circle

        **Returns:**

        this

    -   ### getGeometry [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getGeometry\(\))

        public com.trimblemaps.geojson.Point getGeometry()

        Get the geometry of the circle, which represents the location of the circle on the map

        **Returns:**

        the location of the circle

    -   ### getDraggable [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getDraggable\(\))

        public boolean getDraggable()

        Returns whether this circle is draggable, meaning it can be dragged across the screen when touched and moved.

        **Returns:**

        draggable when touched

    -   ### withDraggable [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withDraggable\(boolean\))

        public [CircleOptions](./CircleOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withDraggable(boolean draggable)

        Set whether this circle should be draggable, meaning it can be dragged across the screen when touched and moved.

        **Parameters:**

        `draggable` - should be draggable

    -   ### withData [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withData\(com.google.gson.JsonElement\))

        public [CircleOptions](./CircleOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withData(@Nullable com.google.gson.JsonElement jsonElement)

        Set the arbitrary json data of the annotation.

        **Parameters:**

        `jsonElement` - the arbitrary json element data

    -   ### getData [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getData\(\))

        @Nullable public com.google.gson.JsonElement getData()

        Get the arbitrary json data of the annotation.

        **Returns:**

        the arbitrary json object data if set, else null

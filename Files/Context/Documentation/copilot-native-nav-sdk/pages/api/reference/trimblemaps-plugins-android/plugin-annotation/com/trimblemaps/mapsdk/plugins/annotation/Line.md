---
title: "Class Line"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/com/trimblemaps/mapsdk/plugins/annotation/Line.html"
fetched_at: "2026-11-03T23:40:25.879Z"
---

Package [com.trimblemaps.mapsdk.plugins.annotation](./package-summary.md)

# Class Line

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.plugins.annotation.Annotation](./Annotation.md "class in com.trimblemaps.mapsdk.plugins.annotation")<com.trimblemaps.geojson.LineString>

com.trimblemaps.mapsdk.plugins.annotation.Line

* * *

@UiThread public class Line extends [Annotation](./Annotation.md "class in com.trimblemaps.mapsdk.plugins.annotation")<com.trimblemaps.geojson.LineString>

-   ## Field Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#field-summary)

    ### Fields inherited from class com.trimblemaps.mapsdk.plugins.annotation.[Annotation](./Annotation.md "class in com.trimblemaps.mapsdk.plugins.annotation") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#fields-inherited-from-class-com.trimblemaps.mapsdk.plugins.annotation.Annotation)

    `[geometry](./Annotation.md#geometry), [jsonObject](./Annotation.md#jsonObject)`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng>`

    `[getLatLngs](#getLatLngs\(\))()`

    Get a list of LatLng for the line, which represents the locations of the line on the map

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getLineBlur](#getLineBlur\(\))()`

    Get the LineBlur property

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getLineColor](#getLineColor\(\))()`

    Get the LineColor property

    `int`

    `[getLineColorAsInt](#getLineColorAsInt\(\))()`

    Get the LineColor property

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getLineGapWidth](#getLineGapWidth\(\))()`

    Get the LineGapWidth property

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getLineJoin](#getLineJoin\(\))()`

    Get the LineJoin property

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getLineOffset](#getLineOffset\(\))()`

    Get the LineOffset property

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getLineOpacity](#getLineOpacity\(\))()`

    Get the LineOpacity property

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getLinePattern](#getLinePattern\(\))()`

    Get the LinePattern property

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getLineWidth](#getLineWidth\(\))()`

    Get the LineWidth property

    `void`

    `[setLatLngs](#setLatLngs\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng> latLngs)`

    Set a list of LatLng for the line, which represents the locations of the line on the map

    `void`

    `[setLineBlur](#setLineBlur\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)`

    Set the LineBlur property

    `void`

    `[setLineColor](#setLineColor\(int\))(int color)`

    Set the LineColor property

    `void`

    `[setLineColor](#setLineColor\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") color)`

    Set the LineColor property

    `void`

    `[setLineGapWidth](#setLineGapWidth\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)`

    Set the LineGapWidth property

    `void`

    `[setLineJoin](#setLineJoin\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)`

    Set the LineJoin property

    `void`

    `[setLineOffset](#setLineOffset\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)`

    Set the LineOffset property

    `void`

    `[setLineOpacity](#setLineOpacity\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)`

    Set the LineOpacity property

    `void`

    `[setLinePattern](#setLinePattern\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)`

    Set the LinePattern property

    `void`

    `[setLineWidth](#setLineWidth\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)`

    Set the LineWidth property

    ### Methods inherited from class com.trimblemaps.mapsdk.plugins.annotation.[Annotation](./Annotation.md "class in com.trimblemaps.mapsdk.plugins.annotation") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#methods-inherited-from-class-com.trimblemaps.mapsdk.plugins.annotation.Annotation)

    `[equals](./Annotation.md#equals\(java.lang.Object\)), [getData](./Annotation.md#getData\(\)), [getGeometry](./Annotation.md#getGeometry\(\)), [getId](./Annotation.md#getId\(\)), [hashCode](./Annotation.md#hashCode\(\)), [isDraggable](./Annotation.md#isDraggable\(\)), [setData](./Annotation.md#setData\(com.google.gson.JsonElement\)), [setDraggable](./Annotation.md#setDraggable\(boolean\)), [setGeometry](./Annotation.md#setGeometry\(T\)), [toString](./Annotation.md#toString\(\))`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-detail)

    -   ### setLatLngs [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setLatLngs\(java.util.List\))

        public void setLatLngs([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng> latLngs)

        Set a list of LatLng for the line, which represents the locations of the line on the map

        To update the line on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `latLngs` - a list of the locations of the line in a longitude and latitude pairs

    -   ### getLatLngs [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLatLngs\(\))

        @NonNull public [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng> getLatLngs()

        Get a list of LatLng for the line, which represents the locations of the line on the map

        **Returns:**

        a list of the locations of the line in a latitude and longitude pairs

    -   ### getLineJoin [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLineJoin\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getLineJoin()

        Get the LineJoin property

        The display of lines when joining.

        **Returns:**

        property wrapper value around String

    -   ### setLineJoin [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setLineJoin\(java.lang.String\))

        public void setLineJoin([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)

        Set the LineJoin property

        The display of lines when joining.

        To update the line on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `value` - constant property value for String

    -   ### getLineOpacity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLineOpacity\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getLineOpacity()

        Get the LineOpacity property

        The opacity at which the line will be drawn.

        **Returns:**

        property wrapper value around Float

    -   ### setLineOpacity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setLineOpacity\(java.lang.Float\))

        public void setLineOpacity([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)

        Set the LineOpacity property

        The opacity at which the line will be drawn.

        To update the line on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `value` - constant property value for Float

    -   ### getLineColorAsInt [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLineColorAsInt\(\))

        @ColorInt public int getLineColorAsInt()

        Get the LineColor property

        The color with which the line will be drawn.

        **Returns:**

        color value for String

    -   ### getLineColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLineColor\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getLineColor()

        Get the LineColor property

        The color with which the line will be drawn.

        **Returns:**

        color value for String

    -   ### setLineColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setLineColor\(int\))

        public void setLineColor(@ColorInt int color)

        Set the LineColor property

        The color with which the line will be drawn.

        To update the line on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `color` - value for String

    -   ### setLineColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setLineColor\(java.lang.String\))

        public void setLineColor(@NonNull [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") color)

        Set the LineColor property

        The color with which the line will be drawn.

        To update the line on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `color` - value for String

    -   ### getLineWidth [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLineWidth\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getLineWidth()

        Get the LineWidth property

        Stroke thickness.

        **Returns:**

        property wrapper value around Float

    -   ### setLineWidth [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setLineWidth\(java.lang.Float\))

        public void setLineWidth([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)

        Set the LineWidth property

        Stroke thickness.

        To update the line on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `value` - constant property value for Float

    -   ### getLineGapWidth [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLineGapWidth\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getLineGapWidth()

        Get the LineGapWidth property

        Draws a line casing outside of a line's actual path. Value indicates the width of the inner gap.

        **Returns:**

        property wrapper value around Float

    -   ### setLineGapWidth [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setLineGapWidth\(java.lang.Float\))

        public void setLineGapWidth([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)

        Set the LineGapWidth property

        Draws a line casing outside of a line's actual path. Value indicates the width of the inner gap.

        To update the line on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `value` - constant property value for Float

    -   ### getLineOffset [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLineOffset\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getLineOffset()

        Get the LineOffset property

        The line's offset. For linear features, a positive value offsets the line to the right, relative to the direction of the line, and a negative value to the left. For polygon features, a positive value results in an inset, and a negative value results in an outset.

        **Returns:**

        property wrapper value around Float

    -   ### setLineOffset [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setLineOffset\(java.lang.Float\))

        public void setLineOffset([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)

        Set the LineOffset property

        The line's offset. For linear features, a positive value offsets the line to the right, relative to the direction of the line, and a negative value to the left. For polygon features, a positive value results in an inset, and a negative value results in an outset.

        To update the line on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `value` - constant property value for Float

    -   ### getLineBlur [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLineBlur\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getLineBlur()

        Get the LineBlur property

        Blur applied to the line, in density-independent pixels.

        **Returns:**

        property wrapper value around Float

    -   ### setLineBlur [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setLineBlur\(java.lang.Float\))

        public void setLineBlur([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)

        Set the LineBlur property

        Blur applied to the line, in density-independent pixels.

        To update the line on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `value` - constant property value for Float

    -   ### getLinePattern [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLinePattern\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getLinePattern()

        Get the LinePattern property

        Name of image in sprite to use for drawing image lines. For seamless patterns, image width must be a factor of two (2, 4, 8, ..., 512). Note that zoom-dependent expressions will be evaluated only at integer zoom levels.

        **Returns:**

        property wrapper value around String

    -   ### setLinePattern [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setLinePattern\(java.lang.String\))

        public void setLinePattern([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)

        Set the LinePattern property

        Name of image in sprite to use for drawing image lines. For seamless patterns, image width must be a factor of two (2, 4, 8, ..., 512). Note that zoom-dependent expressions will be evaluated only at integer zoom levels.

        To update the line on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `value` - constant property value for String

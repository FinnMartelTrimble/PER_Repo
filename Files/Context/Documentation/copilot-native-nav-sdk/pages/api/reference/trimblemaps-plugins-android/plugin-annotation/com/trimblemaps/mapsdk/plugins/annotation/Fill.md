---
title: "Class Fill"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/com/trimblemaps/mapsdk/plugins/annotation/Fill.html"
fetched_at: "2026-11-03T23:40:22.895Z"
---

Package [com.trimblemaps.mapsdk.plugins.annotation](./package-summary.md)

# Class Fill

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.plugins.annotation.Annotation](./Annotation.md "class in com.trimblemaps.mapsdk.plugins.annotation")<com.trimblemaps.geojson.Polygon>

com.trimblemaps.mapsdk.plugins.annotation.Fill

* * *

@UiThread public class Fill extends [Annotation](./Annotation.md "class in com.trimblemaps.mapsdk.plugins.annotation")<com.trimblemaps.geojson.Polygon>

-   ## Field Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#field-summary)

    ### Fields inherited from class com.trimblemaps.mapsdk.plugins.annotation.[Annotation](./Annotation.md "class in com.trimblemaps.mapsdk.plugins.annotation") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#fields-inherited-from-class-com.trimblemaps.mapsdk.plugins.annotation.Annotation)

    `[geometry](./Annotation.md#geometry), [jsonObject](./Annotation.md#jsonObject)`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getFillColor](#getFillColor\(\))()`

    Get the FillColor property

    `int`

    `[getFillColorAsInt](#getFillColorAsInt\(\))()`

    Get the FillColor property

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getFillOpacity](#getFillOpacity\(\))()`

    Get the FillOpacity property

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getFillOutlineColor](#getFillOutlineColor\(\))()`

    Get the FillOutlineColor property

    `int`

    `[getFillOutlineColorAsInt](#getFillOutlineColorAsInt\(\))()`

    Get the FillOutlineColor property

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getFillPattern](#getFillPattern\(\))()`

    Get the FillPattern property

    `[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng>>`

    `[getLatLngs](#getLatLngs\(\))()`

    Get a list of lists of LatLng for the fill, which represents the locations of the fill on the map

    `void`

    `[setFillColor](#setFillColor\(int\))(int color)`

    Set the FillColor property

    `void`

    `[setFillColor](#setFillColor\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") color)`

    Set the FillColor property

    `void`

    `[setFillOpacity](#setFillOpacity\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)`

    Set the FillOpacity property

    `void`

    `[setFillOutlineColor](#setFillOutlineColor\(int\))(int color)`

    Set the FillOutlineColor property

    `void`

    `[setFillOutlineColor](#setFillOutlineColor\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") color)`

    Set the FillOutlineColor property

    `void`

    `[setFillPattern](#setFillPattern\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)`

    Set the FillPattern property

    `void`

    `[setLatLngs](#setLatLngs\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng>> latLngs)`

    Set a list of lists of LatLng for the fill, which represents the locations of the fill on the map

    ### Methods inherited from class com.trimblemaps.mapsdk.plugins.annotation.[Annotation](./Annotation.md "class in com.trimblemaps.mapsdk.plugins.annotation") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#methods-inherited-from-class-com.trimblemaps.mapsdk.plugins.annotation.Annotation)

    `[equals](./Annotation.md#equals\(java.lang.Object\)), [getData](./Annotation.md#getData\(\)), [getGeometry](./Annotation.md#getGeometry\(\)), [getId](./Annotation.md#getId\(\)), [hashCode](./Annotation.md#hashCode\(\)), [isDraggable](./Annotation.md#isDraggable\(\)), [setData](./Annotation.md#setData\(com.google.gson.JsonElement\)), [setDraggable](./Annotation.md#setDraggable\(boolean\)), [setGeometry](./Annotation.md#setGeometry\(T\)), [toString](./Annotation.md#toString\(\))`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-detail)

    -   ### setLatLngs [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setLatLngs\(java.util.List\))

        public void setLatLngs([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng>> latLngs)

        Set a list of lists of LatLng for the fill, which represents the locations of the fill on the map

        To update the fill on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `latLngs` - a list of a lists of the locations of the polygon in a latitude and longitude pairs

    -   ### getLatLngs [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLatLngs\(\))

        @NonNull public [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.mapsdk.geometry.LatLng>> getLatLngs()

        Get a list of lists of LatLng for the fill, which represents the locations of the fill on the map

        **Returns:**

        a list of a lists of the locations of the polygon in a latitude and longitude pairs

    -   ### getFillOpacity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getFillOpacity\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getFillOpacity()

        Get the FillOpacity property

        The opacity of the entire fill layer. In contrast to the `PropertyFactory.fillColor(int)`, this value will also affect the 1px stroke around the fill, if the stroke is used.

        **Returns:**

        property wrapper value around Float

    -   ### setFillOpacity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setFillOpacity\(java.lang.Float\))

        public void setFillOpacity([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)

        Set the FillOpacity property

        The opacity of the entire fill layer. In contrast to the `PropertyFactory.fillColor(int)`, this value will also affect the 1px stroke around the fill, if the stroke is used.

        To update the fill on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `value` - constant property value for Float

    -   ### getFillColorAsInt [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getFillColorAsInt\(\))

        @ColorInt public int getFillColorAsInt()

        Get the FillColor property

        The color of the filled part of this layer. This color can be specified as \`rgba\` with an alpha component and the color's opacity will not affect the opacity of the 1px stroke, if it is used.

        **Returns:**

        color value for String

    -   ### getFillColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getFillColor\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getFillColor()

        Get the FillColor property

        The color of the filled part of this layer. This color can be specified as \`rgba\` with an alpha component and the color's opacity will not affect the opacity of the 1px stroke, if it is used.

        **Returns:**

        color value for String

    -   ### setFillColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setFillColor\(int\))

        public void setFillColor(@ColorInt int color)

        Set the FillColor property

        The color of the filled part of this layer. This color can be specified as \`rgba\` with an alpha component and the color's opacity will not affect the opacity of the 1px stroke, if it is used.

        To update the fill on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `color` - value for String

    -   ### setFillColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setFillColor\(java.lang.String\))

        public void setFillColor(@NonNull [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") color)

        Set the FillColor property

        The color of the filled part of this layer. This color can be specified as \`rgba\` with an alpha component and the color's opacity will not affect the opacity of the 1px stroke, if it is used.

        To update the fill on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `color` - value for String

    -   ### getFillOutlineColorAsInt [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getFillOutlineColorAsInt\(\))

        @ColorInt public int getFillOutlineColorAsInt()

        Get the FillOutlineColor property

        The outline color of the fill. Matches the value of `PropertyFactory.fillColor(int)` if unspecified.

        **Returns:**

        color value for String

    -   ### getFillOutlineColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getFillOutlineColor\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getFillOutlineColor()

        Get the FillOutlineColor property

        The outline color of the fill. Matches the value of `PropertyFactory.fillColor(int)` if unspecified.

        **Returns:**

        color value for String

    -   ### setFillOutlineColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setFillOutlineColor\(int\))

        public void setFillOutlineColor(@ColorInt int color)

        Set the FillOutlineColor property

        The outline color of the fill. Matches the value of `PropertyFactory.fillColor(int)` if unspecified.

        To update the fill on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `color` - value for String

    -   ### setFillOutlineColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setFillOutlineColor\(java.lang.String\))

        public void setFillOutlineColor(@NonNull [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") color)

        Set the FillOutlineColor property

        The outline color of the fill. Matches the value of `PropertyFactory.fillColor(int)` if unspecified.

        To update the fill on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `color` - value for String

    -   ### getFillPattern [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getFillPattern\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getFillPattern()

        Get the FillPattern property

        Name of image in sprite to use for drawing image fills. For seamless patterns, image width and height must be a factor of two (2, 4, 8, ..., 512). Note that zoom-dependent expressions will be evaluated only at integer zoom levels.

        **Returns:**

        property wrapper value around String

    -   ### setFillPattern [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setFillPattern\(java.lang.String\))

        public void setFillPattern([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)

        Set the FillPattern property

        Name of image in sprite to use for drawing image fills. For seamless patterns, image width and height must be a factor of two (2, 4, 8, ..., 512). Note that zoom-dependent expressions will be evaluated only at integer zoom levels.

        To update the fill on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `value` - constant property value for String

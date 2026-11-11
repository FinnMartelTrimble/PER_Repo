---
title: "Class Circle"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/com/trimblemaps/mapsdk/plugins/annotation/Circle.html"
fetched_at: "2026-11-03T23:40:19.516Z"
---

Package [com.trimblemaps.mapsdk.plugins.annotation](./package-summary.md)

# Class Circle

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.plugins.annotation.Annotation](./Annotation.md "class in com.trimblemaps.mapsdk.plugins.annotation")<com.trimblemaps.geojson.Point>

com.trimblemaps.mapsdk.plugins.annotation.Circle

* * *

@UiThread public class Circle extends [Annotation](./Annotation.md "class in com.trimblemaps.mapsdk.plugins.annotation")<com.trimblemaps.geojson.Point>

-   ## Field Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#field-summary)

    ### Fields inherited from class com.trimblemaps.mapsdk.plugins.annotation.[Annotation](./Annotation.md "class in com.trimblemaps.mapsdk.plugins.annotation") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#fields-inherited-from-class-com.trimblemaps.mapsdk.plugins.annotation.Annotation)

    `[geometry](./Annotation.md#geometry), [jsonObject](./Annotation.md#jsonObject)`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getCircleBlur](#getCircleBlur\(\))()`

    Get the CircleBlur property

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getCircleColor](#getCircleColor\(\))()`

    Get the CircleColor property

    `int`

    `[getCircleColorAsInt](#getCircleColorAsInt\(\))()`

    Get the CircleColor property

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getCircleOpacity](#getCircleOpacity\(\))()`

    Get the CircleOpacity property

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getCircleRadius](#getCircleRadius\(\))()`

    Get the CircleRadius property

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getCircleStrokeColor](#getCircleStrokeColor\(\))()`

    Get the CircleStrokeColor property

    `int`

    `[getCircleStrokeColorAsInt](#getCircleStrokeColorAsInt\(\))()`

    Get the CircleStrokeColor property

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getCircleStrokeOpacity](#getCircleStrokeOpacity\(\))()`

    Get the CircleStrokeOpacity property

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getCircleStrokeWidth](#getCircleStrokeWidth\(\))()`

    Get the CircleStrokeWidth property

    `com.trimblemaps.mapsdk.geometry.LatLng`

    `[getLatLng](#getLatLng\(\))()`

    Get the LatLng of the circle, which represents the location of the circle on the map

    `void`

    `[setCircleBlur](#setCircleBlur\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)`

    Set the CircleBlur property

    `void`

    `[setCircleColor](#setCircleColor\(int\))(int color)`

    Set the CircleColor property

    `void`

    `[setCircleColor](#setCircleColor\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") color)`

    Set the CircleColor property

    `void`

    `[setCircleOpacity](#setCircleOpacity\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)`

    Set the CircleOpacity property

    `void`

    `[setCircleRadius](#setCircleRadius\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)`

    Set the CircleRadius property

    `void`

    `[setCircleStrokeColor](#setCircleStrokeColor\(int\))(int color)`

    Set the CircleStrokeColor property

    `void`

    `[setCircleStrokeColor](#setCircleStrokeColor\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") color)`

    Set the CircleStrokeColor property

    `void`

    `[setCircleStrokeOpacity](#setCircleStrokeOpacity\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)`

    Set the CircleStrokeOpacity property

    `void`

    `[setCircleStrokeWidth](#setCircleStrokeWidth\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)`

    Set the CircleStrokeWidth property

    `void`

    `[setLatLng](#setLatLng\(com.trimblemaps.mapsdk.geometry.LatLng\))(com.trimblemaps.mapsdk.geometry.LatLng latLng)`

    Set the LatLng of the circle, which represents the location of the circle on the map

    ### Methods inherited from class com.trimblemaps.mapsdk.plugins.annotation.[Annotation](./Annotation.md "class in com.trimblemaps.mapsdk.plugins.annotation") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#methods-inherited-from-class-com.trimblemaps.mapsdk.plugins.annotation.Annotation)

    `[equals](./Annotation.md#equals\(java.lang.Object\)), [getData](./Annotation.md#getData\(\)), [getGeometry](./Annotation.md#getGeometry\(\)), [getId](./Annotation.md#getId\(\)), [hashCode](./Annotation.md#hashCode\(\)), [isDraggable](./Annotation.md#isDraggable\(\)), [setData](./Annotation.md#setData\(com.google.gson.JsonElement\)), [setDraggable](./Annotation.md#setDraggable\(boolean\)), [setGeometry](./Annotation.md#setGeometry\(T\)), [toString](./Annotation.md#toString\(\))`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-detail)

    -   ### setLatLng [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setLatLng\(com.trimblemaps.mapsdk.geometry.LatLng\))

        public void setLatLng(com.trimblemaps.mapsdk.geometry.LatLng latLng)

        Set the LatLng of the circle, which represents the location of the circle on the map

        To update the circle on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `latLng` - the location of the circle in a latitude and longitude pair

    -   ### getLatLng [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLatLng\(\))

        @NonNull public com.trimblemaps.mapsdk.geometry.LatLng getLatLng()

        Get the LatLng of the circle, which represents the location of the circle on the map

        **Returns:**

        the location of the circle

    -   ### getCircleRadius [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getCircleRadius\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getCircleRadius()

        Get the CircleRadius property

        Circle radius.

        **Returns:**

        property wrapper value around Float

    -   ### setCircleRadius [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setCircleRadius\(java.lang.Float\))

        public void setCircleRadius([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)

        Set the CircleRadius property

        Circle radius.

        To update the circle on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `value` - constant property value for Float

    -   ### getCircleColorAsInt [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getCircleColorAsInt\(\))

        @ColorInt public int getCircleColorAsInt()

        Get the CircleColor property

        The fill color of the circle.

        **Returns:**

        color value for String

    -   ### getCircleColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getCircleColor\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getCircleColor()

        Get the CircleColor property

        The fill color of the circle.

        **Returns:**

        color value for String

    -   ### setCircleColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setCircleColor\(int\))

        public void setCircleColor(@ColorInt int color)

        Set the CircleColor property

        The fill color of the circle.

        To update the circle on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `color` - value for String

    -   ### setCircleColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setCircleColor\(java.lang.String\))

        public void setCircleColor(@NonNull [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") color)

        Set the CircleColor property

        The fill color of the circle.

        To update the circle on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `color` - value for String

    -   ### getCircleBlur [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getCircleBlur\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getCircleBlur()

        Get the CircleBlur property

        Amount to blur the circle. 1 blurs the circle such that only the centerpoint is full opacity.

        **Returns:**

        property wrapper value around Float

    -   ### setCircleBlur [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setCircleBlur\(java.lang.Float\))

        public void setCircleBlur([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)

        Set the CircleBlur property

        Amount to blur the circle. 1 blurs the circle such that only the centerpoint is full opacity.

        To update the circle on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `value` - constant property value for Float

    -   ### getCircleOpacity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getCircleOpacity\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getCircleOpacity()

        Get the CircleOpacity property

        The opacity at which the circle will be drawn.

        **Returns:**

        property wrapper value around Float

    -   ### setCircleOpacity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setCircleOpacity\(java.lang.Float\))

        public void setCircleOpacity([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)

        Set the CircleOpacity property

        The opacity at which the circle will be drawn.

        To update the circle on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `value` - constant property value for Float

    -   ### getCircleStrokeWidth [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getCircleStrokeWidth\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getCircleStrokeWidth()

        Get the CircleStrokeWidth property

        The width of the circle's stroke. Strokes are placed outside of the `PropertyFactory.circleRadius(java.lang.Float)`.

        **Returns:**

        property wrapper value around Float

    -   ### setCircleStrokeWidth [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setCircleStrokeWidth\(java.lang.Float\))

        public void setCircleStrokeWidth([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)

        Set the CircleStrokeWidth property

        The width of the circle's stroke. Strokes are placed outside of the `PropertyFactory.circleRadius(java.lang.Float)`.

        To update the circle on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `value` - constant property value for Float

    -   ### getCircleStrokeColorAsInt [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getCircleStrokeColorAsInt\(\))

        @ColorInt public int getCircleStrokeColorAsInt()

        Get the CircleStrokeColor property

        The stroke color of the circle.

        **Returns:**

        color value for String

    -   ### getCircleStrokeColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getCircleStrokeColor\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getCircleStrokeColor()

        Get the CircleStrokeColor property

        The stroke color of the circle.

        **Returns:**

        color value for String

    -   ### setCircleStrokeColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setCircleStrokeColor\(int\))

        public void setCircleStrokeColor(@ColorInt int color)

        Set the CircleStrokeColor property

        The stroke color of the circle.

        To update the circle on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `color` - value for String

    -   ### setCircleStrokeColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setCircleStrokeColor\(java.lang.String\))

        public void setCircleStrokeColor(@NonNull [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") color)

        Set the CircleStrokeColor property

        The stroke color of the circle.

        To update the circle on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `color` - value for String

    -   ### getCircleStrokeOpacity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getCircleStrokeOpacity\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getCircleStrokeOpacity()

        Get the CircleStrokeOpacity property

        The opacity of the circle's stroke.

        **Returns:**

        property wrapper value around Float

    -   ### setCircleStrokeOpacity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setCircleStrokeOpacity\(java.lang.Float\))

        public void setCircleStrokeOpacity([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)

        Set the CircleStrokeOpacity property

        The opacity of the circle's stroke.

        To update the circle on the map use [`AnnotationManager.update(Annotation)`](./AnnotationManager.md#update\(T\)).

        **Parameters:**

        `value` - constant property value for Float

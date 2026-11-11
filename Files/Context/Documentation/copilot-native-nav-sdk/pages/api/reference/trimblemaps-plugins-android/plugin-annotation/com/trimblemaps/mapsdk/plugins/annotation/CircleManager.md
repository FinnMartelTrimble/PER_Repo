---
title: "Class CircleManager"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/com/trimblemaps/mapsdk/plugins/annotation/CircleManager.html"
fetched_at: "2026-11-03T23:40:20.945Z"
---

Package [com.trimblemaps.mapsdk.plugins.annotation](./package-summary.md)

# Class CircleManager

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.plugins.annotation.AnnotationManager](./AnnotationManager.md "class in com.trimblemaps.mapsdk.plugins.annotation")<com.trimblemaps.mapsdk.style.layers.CircleLayer,[Circle](./Circle.md "class in com.trimblemaps.mapsdk.plugins.annotation"),[CircleOptions](./CircleOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation"),[OnCircleDragListener](./OnCircleDragListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation"),[OnCircleClickListener](./OnCircleClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation"),[OnCircleLongClickListener](./OnCircleLongClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")\>

com.trimblemaps.mapsdk.plugins.annotation.CircleManager

* * *

public class CircleManager extends [AnnotationManager](./AnnotationManager.md "class in com.trimblemaps.mapsdk.plugins.annotation")<com.trimblemaps.mapsdk.style.layers.CircleLayer,[Circle](./Circle.md "class in com.trimblemaps.mapsdk.plugins.annotation"),[CircleOptions](./CircleOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation"),[OnCircleDragListener](./OnCircleDragListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation"),[OnCircleClickListener](./OnCircleClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation"),[OnCircleLongClickListener](./OnCircleLongClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")\>

The circle manager allows to add circles to a map.

-   ## Field Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#field-summary)

    ### Fields inherited from class com.trimblemaps.mapsdk.plugins.annotation.[AnnotationManager](./AnnotationManager.md "class in com.trimblemaps.mapsdk.plugins.annotation") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#fields-inherited-from-class-com.trimblemaps.mapsdk.plugins.annotation.AnnotationManager)

    `[annotations](./AnnotationManager.md#annotations), [layer](./AnnotationManager.md#layer), [trimbleMapsMap](./AnnotationManager.md#trimbleMapsMap)`

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[CircleManager](#%3Cinit%3E\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Style\))(com.trimblemaps.mapsdk.maps.MapView mapView, com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, com.trimblemaps.mapsdk.maps.Style style)`

    Create a circle manager, used to manage circles.

    `[CircleManager](#%3Cinit%3E\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Style,java.lang.String\))(com.trimblemaps.mapsdk.maps.MapView mapView, com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, com.trimblemaps.mapsdk.maps.Style style, [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") belowLayerId)`

    Create a circle manager, used to manage circles.

    `[CircleManager](#%3Cinit%3E\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Style,java.lang.String,com.trimblemaps.mapsdk.style.sources.GeoJsonOptions\))(com.trimblemaps.mapsdk.maps.MapView mapView, com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, com.trimblemaps.mapsdk.maps.Style style, [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") belowLayerId, com.trimblemaps.mapsdk.style.sources.GeoJsonOptions geoJsonOptions)`

    Create a circle manager, used to manage circles.

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Circle](./Circle.md "class in com.trimblemaps.mapsdk.plugins.annotation")>`

    `[create](#create\(com.trimblemaps.geojson.FeatureCollection\))(com.trimblemaps.geojson.FeatureCollection featureCollection)`

    Create a list of circles on the map.

    `[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Circle](./Circle.md "class in com.trimblemaps.mapsdk.plugins.annotation")>`

    `[create](#create\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") json)`

    Create a list of circles on the map.

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getCirclePitchAlignment](#getCirclePitchAlignment\(\))()`

    Get the CirclePitchAlignment property

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getCirclePitchScale](#getCirclePitchScale\(\))()`

    Get the CirclePitchScale property

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[]`

    `[getCircleTranslate](#getCircleTranslate\(\))()`

    Get the CircleTranslate property

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getCircleTranslateAnchor](#getCircleTranslateAnchor\(\))()`

    Get the CircleTranslateAnchor property

    `com.trimblemaps.mapsdk.style.expressions.Expression`

    `[getFilter](#getFilter\(\))()`

    Get filter of the managed circles.

    `void`

    `[setCirclePitchAlignment](#setCirclePitchAlignment\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)`

    Set the CirclePitchAlignment property

    `void`

    `[setCirclePitchScale](#setCirclePitchScale\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)`

    Set the CirclePitchScale property

    `void`

    `[setCircleTranslate](#setCircleTranslate\(java.lang.Float%5B%5D\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[] value)`

    Set the CircleTranslate property

    `void`

    `[setCircleTranslateAnchor](#setCircleTranslateAnchor\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)`

    Set the CircleTranslateAnchor property

    `protected void`

    `[setDataDrivenPropertyIsUsed](#setDataDrivenPropertyIsUsed\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") property)`

    `void`

    `[setFilter](#setFilter\(com.trimblemaps.mapsdk.style.expressions.Expression\))(com.trimblemaps.mapsdk.style.expressions.Expression expression)`

    Set filter on the managed circles.

    ### Methods inherited from class com.trimblemaps.mapsdk.plugins.annotation.[AnnotationManager](./AnnotationManager.md "class in com.trimblemaps.mapsdk.plugins.annotation") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#methods-inherited-from-class-com.trimblemaps.mapsdk.plugins.annotation.AnnotationManager)

    `[addClickListener](./AnnotationManager.md#addClickListener\(U\)), [addDragListener](./AnnotationManager.md#addDragListener\(D\)), [addLongClickListener](./AnnotationManager.md#addLongClickListener\(V\)), [create](./AnnotationManager.md#create\(java.util.List\)), [create](./AnnotationManager.md#create\(S\)), [delete](./AnnotationManager.md#delete\(java.util.List\)), [delete](./AnnotationManager.md#delete\(T\)), [deleteAll](./AnnotationManager.md#deleteAll\(\)), [getAnnotations](./AnnotationManager.md#getAnnotations\(\)), [getLayerId](./AnnotationManager.md#getLayerId\(\)), [onDestroy](./AnnotationManager.md#onDestroy\(\)), [removeClickListener](./AnnotationManager.md#removeClickListener\(U\)), [removeDragListener](./AnnotationManager.md#removeDragListener\(D\)), [removeLongClickListener](./AnnotationManager.md#removeLongClickListener\(V\)), [update](./AnnotationManager.md#update\(java.util.List\)), [update](./AnnotationManager.md#update\(T\)), [updateSource](./AnnotationManager.md#updateSource\(\))`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#constructor-detail)

    -   ### CircleManager [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#\<init\>\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Style\))

        @UiThread public CircleManager(@NonNull com.trimblemaps.mapsdk.maps.MapView mapView, @NonNull com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, @NonNull com.trimblemaps.mapsdk.maps.Style style)

        Create a circle manager, used to manage circles.

        **Parameters:**

        `trimbleMapsMap` - the map object to add circles to

        `style` - a valid a fully loaded style object

    -   ### CircleManager [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#\<init\>\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Style,java.lang.String\))

        @UiThread public CircleManager(@NonNull com.trimblemaps.mapsdk.maps.MapView mapView, @NonNull com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, @NonNull com.trimblemaps.mapsdk.maps.Style style, @Nullable [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") belowLayerId)

        Create a circle manager, used to manage circles.

        **Parameters:**

        `trimbleMapsMap` - the map object to add circles to

        `style` - a valid a fully loaded style object

        `belowLayerId` - the id of the layer above the circle layer

    -   ### CircleManager [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#\<init\>\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Style,java.lang.String,com.trimblemaps.mapsdk.style.sources.GeoJsonOptions\))

        @UiThread public CircleManager(@NonNull com.trimblemaps.mapsdk.maps.MapView mapView, @NonNull com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, @NonNull com.trimblemaps.mapsdk.maps.Style style, @Nullable [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") belowLayerId, @Nullable com.trimblemaps.mapsdk.style.sources.GeoJsonOptions geoJsonOptions)

        Create a circle manager, used to manage circles.

        **Parameters:**

        `trimbleMapsMap` - the map object to add circles to

        `style` - a valid a fully loaded style object

        `belowLayerId` - the id of the layer above the circle layer

        `geoJsonOptions` - options for the internal source

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-detail)

    -   ### setDataDrivenPropertyIsUsed [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setDataDrivenPropertyIsUsed\(java.lang.String\))

        protected void setDataDrivenPropertyIsUsed(@NonNull [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") property)

        **Specified by:**

        `[setDataDrivenPropertyIsUsed](./AnnotationManager.md#setDataDrivenPropertyIsUsed\(java.lang.String\))` in class `[AnnotationManager](./AnnotationManager.md "class in com.trimblemaps.mapsdk.plugins.annotation")<com.trimblemaps.mapsdk.style.layers.CircleLayer,[Circle](./Circle.md "class in com.trimblemaps.mapsdk.plugins.annotation"),[CircleOptions](./CircleOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation"),[OnCircleDragListener](./OnCircleDragListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation"),[OnCircleClickListener](./OnCircleClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation"),[OnCircleLongClickListener](./OnCircleLongClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")>`

    -   ### create [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#create\(java.lang.String\))

        @UiThread public [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Circle](./Circle.md "class in com.trimblemaps.mapsdk.plugins.annotation")\> create(@NonNull [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") json)

        Create a list of circles on the map.

        Circles are going to be created only for features with a matching geometry.

        All supported properties are:
        CircleOptions.PROPERTY\_CIRCLE\_RADIUS - Float
        CircleOptions.PROPERTY\_CIRCLE\_COLOR - String
        CircleOptions.PROPERTY\_CIRCLE\_BLUR - Float
        CircleOptions.PROPERTY\_CIRCLE\_OPACITY - Float
        CircleOptions.PROPERTY\_CIRCLE\_STROKE\_WIDTH - Float
        CircleOptions.PROPERTY\_CIRCLE\_STROKE\_COLOR - String
        CircleOptions.PROPERTY\_CIRCLE\_STROKE\_OPACITY - Float

        Out of spec properties:
        "is-draggable" - Boolean, true if the circle should be draggable, false otherwise

        **Parameters:**

        `json` - the GeoJSON defining the list of circles to build

        **Returns:**

        the list of built circles

    -   ### create [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#create\(com.trimblemaps.geojson.FeatureCollection\))

        @UiThread public [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Circle](./Circle.md "class in com.trimblemaps.mapsdk.plugins.annotation")\> create(@NonNull com.trimblemaps.geojson.FeatureCollection featureCollection)

        Create a list of circles on the map.

        Circles are going to be created only for features with a matching geometry.

        All supported properties are:
        CircleOptions.PROPERTY\_CIRCLE\_RADIUS - Float
        CircleOptions.PROPERTY\_CIRCLE\_COLOR - String
        CircleOptions.PROPERTY\_CIRCLE\_BLUR - Float
        CircleOptions.PROPERTY\_CIRCLE\_OPACITY - Float
        CircleOptions.PROPERTY\_CIRCLE\_STROKE\_WIDTH - Float
        CircleOptions.PROPERTY\_CIRCLE\_STROKE\_COLOR - String
        CircleOptions.PROPERTY\_CIRCLE\_STROKE\_OPACITY - Float

        Out of spec properties:
        "is-draggable" - Boolean, true if the circle should be draggable, false otherwise

        **Parameters:**

        `featureCollection` - the featureCollection defining the list of circles to build

        **Returns:**

        the list of built circles

    -   ### getCircleTranslate [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getCircleTranslate\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")\[\] getCircleTranslate()

        Get the CircleTranslate property

        The geometry's offset. Values are \[x, y\] where negatives indicate left and up, respectively.

        **Returns:**

        property wrapper value around Float\[\]

    -   ### setCircleTranslate [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setCircleTranslate\(java.lang.Float[]\))

        public void setCircleTranslate([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")\[\] value)

        Set the CircleTranslate property

        The geometry's offset. Values are \[x, y\] where negatives indicate left and up, respectively.

        **Parameters:**

        `value` - property wrapper value around Float\[\]

    -   ### getCircleTranslateAnchor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getCircleTranslateAnchor\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getCircleTranslateAnchor()

        Get the CircleTranslateAnchor property

        Controls the frame of reference for `PropertyFactory.circleTranslate(java.lang.Float[])`.

        **Returns:**

        property wrapper value around String

    -   ### setCircleTranslateAnchor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setCircleTranslateAnchor\(java.lang.String\))

        public void setCircleTranslateAnchor([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)

        Set the CircleTranslateAnchor property

        Controls the frame of reference for `PropertyFactory.circleTranslate(java.lang.Float[])`.

        **Parameters:**

        `value` - property wrapper value around String

    -   ### getCirclePitchScale [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getCirclePitchScale\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getCirclePitchScale()

        Get the CirclePitchScale property

        Controls the scaling behavior of the circle when the map is pitched.

        **Returns:**

        property wrapper value around String

    -   ### setCirclePitchScale [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setCirclePitchScale\(java.lang.String\))

        public void setCirclePitchScale([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)

        Set the CirclePitchScale property

        Controls the scaling behavior of the circle when the map is pitched.

        **Parameters:**

        `value` - property wrapper value around String

    -   ### getCirclePitchAlignment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getCirclePitchAlignment\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getCirclePitchAlignment()

        Get the CirclePitchAlignment property

        Orientation of circle when map is pitched.

        **Returns:**

        property wrapper value around String

    -   ### setCirclePitchAlignment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setCirclePitchAlignment\(java.lang.String\))

        public void setCirclePitchAlignment([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)

        Set the CirclePitchAlignment property

        Orientation of circle when map is pitched.

        **Parameters:**

        `value` - property wrapper value around String

    -   ### setFilter [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setFilter\(com.trimblemaps.mapsdk.style.expressions.Expression\))

        public void setFilter(@NonNull com.trimblemaps.mapsdk.style.expressions.Expression expression)

        Set filter on the managed circles.

        **Parameters:**

        `expression` - expression

    -   ### getFilter [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getFilter\(\))

        @Nullable public com.trimblemaps.mapsdk.style.expressions.Expression getFilter()

        Get filter of the managed circles.

        **Returns:**

        expression

---
title: "Class LineManager"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/com/trimblemaps/mapsdk/plugins/annotation/LineManager.html"
fetched_at: "2026-11-03T23:40:27.483Z"
---

Package [com.trimblemaps.mapsdk.plugins.annotation](./package-summary.md)

# Class LineManager

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.plugins.annotation.AnnotationManager](./AnnotationManager.md "class in com.trimblemaps.mapsdk.plugins.annotation")<com.trimblemaps.mapsdk.style.layers.LineLayer,[Line](./Line.md "class in com.trimblemaps.mapsdk.plugins.annotation"),[LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation"),[OnLineDragListener](./OnLineDragListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation"),[OnLineClickListener](./OnLineClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation"),[OnLineLongClickListener](./OnLineLongClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")\>

com.trimblemaps.mapsdk.plugins.annotation.LineManager

* * *

public class LineManager extends [AnnotationManager](./AnnotationManager.md "class in com.trimblemaps.mapsdk.plugins.annotation")<com.trimblemaps.mapsdk.style.layers.LineLayer,[Line](./Line.md "class in com.trimblemaps.mapsdk.plugins.annotation"),[LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation"),[OnLineDragListener](./OnLineDragListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation"),[OnLineClickListener](./OnLineClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation"),[OnLineLongClickListener](./OnLineLongClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")\>

The line manager allows to add lines to a map.

-   ## Field Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#field-summary)

    ### Fields inherited from class com.trimblemaps.mapsdk.plugins.annotation.[AnnotationManager](./AnnotationManager.md "class in com.trimblemaps.mapsdk.plugins.annotation") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#fields-inherited-from-class-com.trimblemaps.mapsdk.plugins.annotation.AnnotationManager)

    `[annotations](./AnnotationManager.md#annotations), [layer](./AnnotationManager.md#layer), [trimbleMapsMap](./AnnotationManager.md#trimbleMapsMap)`

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[LineManager](#%3Cinit%3E\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Style\))(com.trimblemaps.mapsdk.maps.MapView mapView, com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, com.trimblemaps.mapsdk.maps.Style style)`

    Create a line manager, used to manage lines.

    `[LineManager](#%3Cinit%3E\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Style,java.lang.String\))(com.trimblemaps.mapsdk.maps.MapView mapView, com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, com.trimblemaps.mapsdk.maps.Style style, [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") belowLayerId)`

    Create a line manager, used to manage lines.

    `[LineManager](#%3Cinit%3E\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Style,java.lang.String,com.trimblemaps.mapsdk.style.sources.GeoJsonOptions\))(com.trimblemaps.mapsdk.maps.MapView mapView, com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, com.trimblemaps.mapsdk.maps.Style style, [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") belowLayerId, com.trimblemaps.mapsdk.style.sources.GeoJsonOptions geoJsonOptions)`

    Create a line manager, used to manage lines.

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Line](./Line.md "class in com.trimblemaps.mapsdk.plugins.annotation")>`

    `[create](#create\(com.trimblemaps.geojson.FeatureCollection\))(com.trimblemaps.geojson.FeatureCollection featureCollection)`

    Create a list of lines on the map.

    `[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Line](./Line.md "class in com.trimblemaps.mapsdk.plugins.annotation")>`

    `[create](#create\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") json)`

    Create a list of lines on the map.

    `com.trimblemaps.mapsdk.style.expressions.Expression`

    `[getFilter](#getFilter\(\))()`

    Get filter of the managed lines.

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getLineCap](#getLineCap\(\))()`

    Get the LineCap property

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[]`

    `[getLineDasharray](#getLineDasharray\(\))()`

    Get the LineDasharray property

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getLineMiterLimit](#getLineMiterLimit\(\))()`

    Get the LineMiterLimit property

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getLineRoundLimit](#getLineRoundLimit\(\))()`

    Get the LineRoundLimit property

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[]`

    `[getLineTranslate](#getLineTranslate\(\))()`

    Get the LineTranslate property

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getLineTranslateAnchor](#getLineTranslateAnchor\(\))()`

    Get the LineTranslateAnchor property

    `protected void`

    `[setDataDrivenPropertyIsUsed](#setDataDrivenPropertyIsUsed\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") property)`

    `void`

    `[setFilter](#setFilter\(com.trimblemaps.mapsdk.style.expressions.Expression\))(com.trimblemaps.mapsdk.style.expressions.Expression expression)`

    Set filter on the managed lines.

    `void`

    `[setLineCap](#setLineCap\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)`

    Set the LineCap property

    `void`

    `[setLineDasharray](#setLineDasharray\(java.lang.Float%5B%5D\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[] value)`

    Set the LineDasharray property

    `void`

    `[setLineMiterLimit](#setLineMiterLimit\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)`

    Set the LineMiterLimit property

    `void`

    `[setLineRoundLimit](#setLineRoundLimit\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)`

    Set the LineRoundLimit property

    `void`

    `[setLineTranslate](#setLineTranslate\(java.lang.Float%5B%5D\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[] value)`

    Set the LineTranslate property

    `void`

    `[setLineTranslateAnchor](#setLineTranslateAnchor\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)`

    Set the LineTranslateAnchor property

    ### Methods inherited from class com.trimblemaps.mapsdk.plugins.annotation.[AnnotationManager](./AnnotationManager.md "class in com.trimblemaps.mapsdk.plugins.annotation") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#methods-inherited-from-class-com.trimblemaps.mapsdk.plugins.annotation.AnnotationManager)

    `[addClickListener](./AnnotationManager.md#addClickListener\(U\)), [addDragListener](./AnnotationManager.md#addDragListener\(D\)), [addLongClickListener](./AnnotationManager.md#addLongClickListener\(V\)), [create](./AnnotationManager.md#create\(java.util.List\)), [create](./AnnotationManager.md#create\(S\)), [delete](./AnnotationManager.md#delete\(java.util.List\)), [delete](./AnnotationManager.md#delete\(T\)), [deleteAll](./AnnotationManager.md#deleteAll\(\)), [getAnnotations](./AnnotationManager.md#getAnnotations\(\)), [getLayerId](./AnnotationManager.md#getLayerId\(\)), [onDestroy](./AnnotationManager.md#onDestroy\(\)), [removeClickListener](./AnnotationManager.md#removeClickListener\(U\)), [removeDragListener](./AnnotationManager.md#removeDragListener\(D\)), [removeLongClickListener](./AnnotationManager.md#removeLongClickListener\(V\)), [update](./AnnotationManager.md#update\(java.util.List\)), [update](./AnnotationManager.md#update\(T\)), [updateSource](./AnnotationManager.md#updateSource\(\))`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#constructor-detail)

    -   ### LineManager [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#\<init\>\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Style\))

        @UiThread public LineManager(@NonNull com.trimblemaps.mapsdk.maps.MapView mapView, @NonNull com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, @NonNull com.trimblemaps.mapsdk.maps.Style style)

        Create a line manager, used to manage lines.

        **Parameters:**

        `trimbleMapsMap` - the map object to add lines to

        `style` - a valid a fully loaded style object

    -   ### LineManager [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#\<init\>\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Style,java.lang.String\))

        @UiThread public LineManager(@NonNull com.trimblemaps.mapsdk.maps.MapView mapView, @NonNull com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, @NonNull com.trimblemaps.mapsdk.maps.Style style, @Nullable [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") belowLayerId)

        Create a line manager, used to manage lines.

        **Parameters:**

        `trimbleMapsMap` - the map object to add lines to

        `style` - a valid a fully loaded style object

        `belowLayerId` - the id of the layer above the circle layer

    -   ### LineManager [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#\<init\>\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Style,java.lang.String,com.trimblemaps.mapsdk.style.sources.GeoJsonOptions\))

        @UiThread public LineManager(@NonNull com.trimblemaps.mapsdk.maps.MapView mapView, @NonNull com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, @NonNull com.trimblemaps.mapsdk.maps.Style style, @Nullable [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") belowLayerId, @Nullable com.trimblemaps.mapsdk.style.sources.GeoJsonOptions geoJsonOptions)

        Create a line manager, used to manage lines.

        **Parameters:**

        `trimbleMapsMap` - the map object to add lines to

        `style` - a valid a fully loaded style object

        `belowLayerId` - the id of the layer above the circle layer

        `geoJsonOptions` - options for the internal source

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-detail)

    -   ### setDataDrivenPropertyIsUsed [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setDataDrivenPropertyIsUsed\(java.lang.String\))

        protected void setDataDrivenPropertyIsUsed(@NonNull [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") property)

        **Specified by:**

        `[setDataDrivenPropertyIsUsed](./AnnotationManager.md#setDataDrivenPropertyIsUsed\(java.lang.String\))` in class `[AnnotationManager](./AnnotationManager.md "class in com.trimblemaps.mapsdk.plugins.annotation")<com.trimblemaps.mapsdk.style.layers.LineLayer,[Line](./Line.md "class in com.trimblemaps.mapsdk.plugins.annotation"),[LineOptions](./LineOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation"),[OnLineDragListener](./OnLineDragListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation"),[OnLineClickListener](./OnLineClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation"),[OnLineLongClickListener](./OnLineLongClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")>`

    -   ### create [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#create\(java.lang.String\))

        @UiThread public [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Line](./Line.md "class in com.trimblemaps.mapsdk.plugins.annotation")\> create(@NonNull [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") json)

        Create a list of lines on the map.

        Lines are going to be created only for features with a matching geometry.

        All supported properties are:
        LineOptions.PROPERTY\_LINE\_JOIN - String
        LineOptions.PROPERTY\_LINE\_OPACITY - Float
        LineOptions.PROPERTY\_LINE\_COLOR - String
        LineOptions.PROPERTY\_LINE\_WIDTH - Float
        LineOptions.PROPERTY\_LINE\_GAP\_WIDTH - Float
        LineOptions.PROPERTY\_LINE\_OFFSET - Float
        LineOptions.PROPERTY\_LINE\_BLUR - Float
        LineOptions.PROPERTY\_LINE\_PATTERN - String

        Out of spec properties:
        "is-draggable" - Boolean, true if the line should be draggable, false otherwise

        **Parameters:**

        `json` - the GeoJSON defining the list of lines to build

        **Returns:**

        the list of built lines

    -   ### create [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#create\(com.trimblemaps.geojson.FeatureCollection\))

        @UiThread public [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Line](./Line.md "class in com.trimblemaps.mapsdk.plugins.annotation")\> create(@NonNull com.trimblemaps.geojson.FeatureCollection featureCollection)

        Create a list of lines on the map.

        Lines are going to be created only for features with a matching geometry.

        All supported properties are:
        LineOptions.PROPERTY\_LINE\_JOIN - String
        LineOptions.PROPERTY\_LINE\_OPACITY - Float
        LineOptions.PROPERTY\_LINE\_COLOR - String
        LineOptions.PROPERTY\_LINE\_WIDTH - Float
        LineOptions.PROPERTY\_LINE\_GAP\_WIDTH - Float
        LineOptions.PROPERTY\_LINE\_OFFSET - Float
        LineOptions.PROPERTY\_LINE\_BLUR - Float
        LineOptions.PROPERTY\_LINE\_PATTERN - String

        Out of spec properties:
        "is-draggable" - Boolean, true if the line should be draggable, false otherwise

        **Parameters:**

        `featureCollection` - the featureCollection defining the list of lines to build

        **Returns:**

        the list of built lines

    -   ### getLineCap [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLineCap\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getLineCap()

        Get the LineCap property

        The display of line endings.

        **Returns:**

        property wrapper value around String

    -   ### setLineCap [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setLineCap\(java.lang.String\))

        public void setLineCap([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)

        Set the LineCap property

        The display of line endings.

        **Parameters:**

        `value` - property wrapper value around String

    -   ### getLineMiterLimit [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLineMiterLimit\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getLineMiterLimit()

        Get the LineMiterLimit property

        Used to automatically convert miter joins to bevel joins for sharp angles.

        **Returns:**

        property wrapper value around Float

    -   ### setLineMiterLimit [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setLineMiterLimit\(java.lang.Float\))

        public void setLineMiterLimit([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)

        Set the LineMiterLimit property

        Used to automatically convert miter joins to bevel joins for sharp angles.

        **Parameters:**

        `value` - property wrapper value around Float

    -   ### getLineRoundLimit [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLineRoundLimit\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getLineRoundLimit()

        Get the LineRoundLimit property

        Used to automatically convert round joins to miter joins for shallow angles.

        **Returns:**

        property wrapper value around Float

    -   ### setLineRoundLimit [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setLineRoundLimit\(java.lang.Float\))

        public void setLineRoundLimit([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)

        Set the LineRoundLimit property

        Used to automatically convert round joins to miter joins for shallow angles.

        **Parameters:**

        `value` - property wrapper value around Float

    -   ### getLineTranslate [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLineTranslate\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")\[\] getLineTranslate()

        Get the LineTranslate property

        The geometry's offset. Values are \[x, y\] where negatives indicate left and up, respectively.

        **Returns:**

        property wrapper value around Float\[\]

    -   ### setLineTranslate [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setLineTranslate\(java.lang.Float[]\))

        public void setLineTranslate([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")\[\] value)

        Set the LineTranslate property

        The geometry's offset. Values are \[x, y\] where negatives indicate left and up, respectively.

        **Parameters:**

        `value` - property wrapper value around Float\[\]

    -   ### getLineTranslateAnchor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLineTranslateAnchor\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getLineTranslateAnchor()

        Get the LineTranslateAnchor property

        Controls the frame of reference for `PropertyFactory.lineTranslate(java.lang.Float[])`.

        **Returns:**

        property wrapper value around String

    -   ### setLineTranslateAnchor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setLineTranslateAnchor\(java.lang.String\))

        public void setLineTranslateAnchor([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)

        Set the LineTranslateAnchor property

        Controls the frame of reference for `PropertyFactory.lineTranslate(java.lang.Float[])`.

        **Parameters:**

        `value` - property wrapper value around String

    -   ### getLineDasharray [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLineDasharray\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")\[\] getLineDasharray()

        Get the LineDasharray property

        Specifies the lengths of the alternating dashes and gaps that form the dash pattern. The lengths are later scaled by the line width. To convert a dash length to density-independent pixels, multiply the length by the current line width. Note that GeoJSON sources with \`lineMetrics: true\` specified won't render dashed lines to the expected scale. Also note that zoom-dependent expressions will be evaluated only at integer zoom levels.

        **Returns:**

        property wrapper value around Float\[\]

    -   ### setLineDasharray [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setLineDasharray\(java.lang.Float[]\))

        public void setLineDasharray([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")\[\] value)

        Set the LineDasharray property

        Specifies the lengths of the alternating dashes and gaps that form the dash pattern. The lengths are later scaled by the line width. To convert a dash length to density-independent pixels, multiply the length by the current line width. Note that GeoJSON sources with \`lineMetrics: true\` specified won't render dashed lines to the expected scale. Also note that zoom-dependent expressions will be evaluated only at integer zoom levels.

        **Parameters:**

        `value` - property wrapper value around Float\[\]

    -   ### setFilter [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setFilter\(com.trimblemaps.mapsdk.style.expressions.Expression\))

        public void setFilter(@NonNull com.trimblemaps.mapsdk.style.expressions.Expression expression)

        Set filter on the managed lines.

        **Parameters:**

        `expression` - expression

    -   ### getFilter [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getFilter\(\))

        @Nullable public com.trimblemaps.mapsdk.style.expressions.Expression getFilter()

        Get filter of the managed lines.

        **Returns:**

        expression

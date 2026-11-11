---
title: "Class FillManager"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/com/trimblemaps/mapsdk/plugins/annotation/FillManager.html"
fetched_at: "2026-11-03T23:40:23.659Z"
---

Package [com.trimblemaps.mapsdk.plugins.annotation](./package-summary.md)

# Class FillManager

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.plugins.annotation.AnnotationManager](./AnnotationManager.md "class in com.trimblemaps.mapsdk.plugins.annotation")<com.trimblemaps.mapsdk.style.layers.FillLayer,[Fill](./Fill.md "class in com.trimblemaps.mapsdk.plugins.annotation"),[FillOptions](./FillOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation"),[OnFillDragListener](./OnFillDragListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation"),[OnFillClickListener](./OnFillClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation"),[OnFillLongClickListener](./OnFillLongClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")\>

com.trimblemaps.mapsdk.plugins.annotation.FillManager

* * *

public class FillManager extends [AnnotationManager](./AnnotationManager.md "class in com.trimblemaps.mapsdk.plugins.annotation")<com.trimblemaps.mapsdk.style.layers.FillLayer,[Fill](./Fill.md "class in com.trimblemaps.mapsdk.plugins.annotation"),[FillOptions](./FillOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation"),[OnFillDragListener](./OnFillDragListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation"),[OnFillClickListener](./OnFillClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation"),[OnFillLongClickListener](./OnFillLongClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")\>

The fill manager allows to add fills to a map.

-   ## Field Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#field-summary)

    ### Fields inherited from class com.trimblemaps.mapsdk.plugins.annotation.[AnnotationManager](./AnnotationManager.md "class in com.trimblemaps.mapsdk.plugins.annotation") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#fields-inherited-from-class-com.trimblemaps.mapsdk.plugins.annotation.AnnotationManager)

    `[annotations](./AnnotationManager.md#annotations), [layer](./AnnotationManager.md#layer), [trimbleMapsMap](./AnnotationManager.md#trimbleMapsMap)`

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[FillManager](#%3Cinit%3E\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Style\))(com.trimblemaps.mapsdk.maps.MapView mapView, com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, com.trimblemaps.mapsdk.maps.Style style)`

    Create a fill manager, used to manage fills.

    `[FillManager](#%3Cinit%3E\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Style,java.lang.String\))(com.trimblemaps.mapsdk.maps.MapView mapView, com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, com.trimblemaps.mapsdk.maps.Style style, [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") belowLayerId)`

    Create a fill manager, used to manage fills.

    `[FillManager](#%3Cinit%3E\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Style,java.lang.String,com.trimblemaps.mapsdk.style.sources.GeoJsonOptions\))(com.trimblemaps.mapsdk.maps.MapView mapView, com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, com.trimblemaps.mapsdk.maps.Style style, [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") belowLayerId, com.trimblemaps.mapsdk.style.sources.GeoJsonOptions geoJsonOptions)`

    Create a fill manager, used to manage fills.

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Fill](./Fill.md "class in com.trimblemaps.mapsdk.plugins.annotation")>`

    `[create](#create\(com.trimblemaps.geojson.FeatureCollection\))(com.trimblemaps.geojson.FeatureCollection featureCollection)`

    Create a list of fills on the map.

    `[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Fill](./Fill.md "class in com.trimblemaps.mapsdk.plugins.annotation")>`

    `[create](#create\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") json)`

    Create a list of fills on the map.

    `[Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")`

    `[getFillAntialias](#getFillAntialias\(\))()`

    Get the FillAntialias property

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[]`

    `[getFillTranslate](#getFillTranslate\(\))()`

    Get the FillTranslate property

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getFillTranslateAnchor](#getFillTranslateAnchor\(\))()`

    Get the FillTranslateAnchor property

    `com.trimblemaps.mapsdk.style.expressions.Expression`

    `[getFilter](#getFilter\(\))()`

    Get filter of the managed fills.

    `protected void`

    `[setDataDrivenPropertyIsUsed](#setDataDrivenPropertyIsUsed\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") property)`

    `void`

    `[setFillAntialias](#setFillAntialias\(java.lang.Boolean\))([Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") value)`

    Set the FillAntialias property

    `void`

    `[setFillTranslate](#setFillTranslate\(java.lang.Float%5B%5D\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[] value)`

    Set the FillTranslate property

    `void`

    `[setFillTranslateAnchor](#setFillTranslateAnchor\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)`

    Set the FillTranslateAnchor property

    `void`

    `[setFilter](#setFilter\(com.trimblemaps.mapsdk.style.expressions.Expression\))(com.trimblemaps.mapsdk.style.expressions.Expression expression)`

    Set filter on the managed fills.

    ### Methods inherited from class com.trimblemaps.mapsdk.plugins.annotation.[AnnotationManager](./AnnotationManager.md "class in com.trimblemaps.mapsdk.plugins.annotation") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#methods-inherited-from-class-com.trimblemaps.mapsdk.plugins.annotation.AnnotationManager)

    `[addClickListener](./AnnotationManager.md#addClickListener\(U\)), [addDragListener](./AnnotationManager.md#addDragListener\(D\)), [addLongClickListener](./AnnotationManager.md#addLongClickListener\(V\)), [create](./AnnotationManager.md#create\(java.util.List\)), [create](./AnnotationManager.md#create\(S\)), [delete](./AnnotationManager.md#delete\(java.util.List\)), [delete](./AnnotationManager.md#delete\(T\)), [deleteAll](./AnnotationManager.md#deleteAll\(\)), [getAnnotations](./AnnotationManager.md#getAnnotations\(\)), [getLayerId](./AnnotationManager.md#getLayerId\(\)), [onDestroy](./AnnotationManager.md#onDestroy\(\)), [removeClickListener](./AnnotationManager.md#removeClickListener\(U\)), [removeDragListener](./AnnotationManager.md#removeDragListener\(D\)), [removeLongClickListener](./AnnotationManager.md#removeLongClickListener\(V\)), [update](./AnnotationManager.md#update\(java.util.List\)), [update](./AnnotationManager.md#update\(T\)), [updateSource](./AnnotationManager.md#updateSource\(\))`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#constructor-detail)

    -   ### FillManager [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#\<init\>\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Style\))

        @UiThread public FillManager(@NonNull com.trimblemaps.mapsdk.maps.MapView mapView, @NonNull com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, @NonNull com.trimblemaps.mapsdk.maps.Style style)

        Create a fill manager, used to manage fills.

        **Parameters:**

        `trimbleMapsMap` - the map object to add fills to

        `style` - a valid a fully loaded style object

    -   ### FillManager [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#\<init\>\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Style,java.lang.String\))

        @UiThread public FillManager(@NonNull com.trimblemaps.mapsdk.maps.MapView mapView, @NonNull com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, @NonNull com.trimblemaps.mapsdk.maps.Style style, @Nullable [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") belowLayerId)

        Create a fill manager, used to manage fills.

        **Parameters:**

        `trimbleMapsMap` - the map object to add fills to

        `style` - a valid a fully loaded style object

        `belowLayerId` - the id of the layer above the circle layer

    -   ### FillManager [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#\<init\>\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Style,java.lang.String,com.trimblemaps.mapsdk.style.sources.GeoJsonOptions\))

        @UiThread public FillManager(@NonNull com.trimblemaps.mapsdk.maps.MapView mapView, @NonNull com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, @NonNull com.trimblemaps.mapsdk.maps.Style style, @Nullable [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") belowLayerId, @Nullable com.trimblemaps.mapsdk.style.sources.GeoJsonOptions geoJsonOptions)

        Create a fill manager, used to manage fills.

        **Parameters:**

        `trimbleMapsMap` - the map object to add fills to

        `style` - a valid a fully loaded style object

        `belowLayerId` - the id of the layer above the circle layer

        `geoJsonOptions` - options for the internal source

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-detail)

    -   ### setDataDrivenPropertyIsUsed [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setDataDrivenPropertyIsUsed\(java.lang.String\))

        protected void setDataDrivenPropertyIsUsed(@NonNull [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") property)

        **Specified by:**

        `[setDataDrivenPropertyIsUsed](./AnnotationManager.md#setDataDrivenPropertyIsUsed\(java.lang.String\))` in class `[AnnotationManager](./AnnotationManager.md "class in com.trimblemaps.mapsdk.plugins.annotation")<com.trimblemaps.mapsdk.style.layers.FillLayer,[Fill](./Fill.md "class in com.trimblemaps.mapsdk.plugins.annotation"),[FillOptions](./FillOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation"),[OnFillDragListener](./OnFillDragListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation"),[OnFillClickListener](./OnFillClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation"),[OnFillLongClickListener](./OnFillLongClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")>`

    -   ### create [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#create\(java.lang.String\))

        @UiThread public [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Fill](./Fill.md "class in com.trimblemaps.mapsdk.plugins.annotation")\> create(@NonNull [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") json)

        Create a list of fills on the map.

        Fills are going to be created only for features with a matching geometry.

        All supported properties are:
        FillOptions.PROPERTY\_FILL\_OPACITY - Float
        FillOptions.PROPERTY\_FILL\_COLOR - String
        FillOptions.PROPERTY\_FILL\_OUTLINE\_COLOR - String
        FillOptions.PROPERTY\_FILL\_PATTERN - String

        Out of spec properties:
        "is-draggable" - Boolean, true if the fill should be draggable, false otherwise

        **Parameters:**

        `json` - the GeoJSON defining the list of fills to build

        **Returns:**

        the list of built fills

    -   ### create [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#create\(com.trimblemaps.geojson.FeatureCollection\))

        @UiThread public [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Fill](./Fill.md "class in com.trimblemaps.mapsdk.plugins.annotation")\> create(@NonNull com.trimblemaps.geojson.FeatureCollection featureCollection)

        Create a list of fills on the map.

        Fills are going to be created only for features with a matching geometry.

        All supported properties are:
        FillOptions.PROPERTY\_FILL\_OPACITY - Float
        FillOptions.PROPERTY\_FILL\_COLOR - String
        FillOptions.PROPERTY\_FILL\_OUTLINE\_COLOR - String
        FillOptions.PROPERTY\_FILL\_PATTERN - String

        Out of spec properties:
        "is-draggable" - Boolean, true if the fill should be draggable, false otherwise

        **Parameters:**

        `featureCollection` - the featureCollection defining the list of fills to build

        **Returns:**

        the list of built fills

    -   ### getFillAntialias [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getFillAntialias\(\))

        public [Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") getFillAntialias()

        Get the FillAntialias property

        Whether or not the fill should be antialiased.

        **Returns:**

        property wrapper value around Boolean

    -   ### setFillAntialias [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setFillAntialias\(java.lang.Boolean\))

        public void setFillAntialias([Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") value)

        Set the FillAntialias property

        Whether or not the fill should be antialiased.

        **Parameters:**

        `value` - property wrapper value around Boolean

    -   ### getFillTranslate [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getFillTranslate\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")\[\] getFillTranslate()

        Get the FillTranslate property

        The geometry's offset. Values are \[x, y\] where negatives indicate left and up, respectively.

        **Returns:**

        property wrapper value around Float\[\]

    -   ### setFillTranslate [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setFillTranslate\(java.lang.Float[]\))

        public void setFillTranslate([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")\[\] value)

        Set the FillTranslate property

        The geometry's offset. Values are \[x, y\] where negatives indicate left and up, respectively.

        **Parameters:**

        `value` - property wrapper value around Float\[\]

    -   ### getFillTranslateAnchor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getFillTranslateAnchor\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getFillTranslateAnchor()

        Get the FillTranslateAnchor property

        Controls the frame of reference for `PropertyFactory.fillTranslate(java.lang.Float[])`.

        **Returns:**

        property wrapper value around String

    -   ### setFillTranslateAnchor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setFillTranslateAnchor\(java.lang.String\))

        public void setFillTranslateAnchor([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)

        Set the FillTranslateAnchor property

        Controls the frame of reference for `PropertyFactory.fillTranslate(java.lang.Float[])`.

        **Parameters:**

        `value` - property wrapper value around String

    -   ### setFilter [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setFilter\(com.trimblemaps.mapsdk.style.expressions.Expression\))

        public void setFilter(@NonNull com.trimblemaps.mapsdk.style.expressions.Expression expression)

        Set filter on the managed fills.

        **Parameters:**

        `expression` - expression

    -   ### getFilter [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getFilter\(\))

        @Nullable public com.trimblemaps.mapsdk.style.expressions.Expression getFilter()

        Get filter of the managed fills.

        **Returns:**

        expression

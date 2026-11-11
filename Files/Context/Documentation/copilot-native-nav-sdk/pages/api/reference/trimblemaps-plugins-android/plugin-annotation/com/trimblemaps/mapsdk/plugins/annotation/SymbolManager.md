---
title: "Class SymbolManager"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/com/trimblemaps/mapsdk/plugins/annotation/SymbolManager.html"
fetched_at: "2026-11-03T23:40:43.939Z"
---

Package [com.trimblemaps.mapsdk.plugins.annotation](./package-summary.md)

# Class SymbolManager

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.plugins.annotation.AnnotationManager](./AnnotationManager.md "class in com.trimblemaps.mapsdk.plugins.annotation")<com.trimblemaps.mapsdk.style.layers.SymbolLayer,[Symbol](./Symbol.md "class in com.trimblemaps.mapsdk.plugins.annotation"),[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation"),[OnSymbolDragListener](./OnSymbolDragListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation"),[OnSymbolClickListener](./OnSymbolClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation"),[OnSymbolLongClickListener](./OnSymbolLongClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")\>

com.trimblemaps.mapsdk.plugins.annotation.SymbolManager

* * *

public class SymbolManager extends [AnnotationManager](./AnnotationManager.md "class in com.trimblemaps.mapsdk.plugins.annotation")<com.trimblemaps.mapsdk.style.layers.SymbolLayer,[Symbol](./Symbol.md "class in com.trimblemaps.mapsdk.plugins.annotation"),[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation"),[OnSymbolDragListener](./OnSymbolDragListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation"),[OnSymbolClickListener](./OnSymbolClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation"),[OnSymbolLongClickListener](./OnSymbolLongClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")\>

The symbol manager allows to add symbols to a map.

-   ## Field Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#field-summary)

    ### Fields inherited from class com.trimblemaps.mapsdk.plugins.annotation.[AnnotationManager](./AnnotationManager.md "class in com.trimblemaps.mapsdk.plugins.annotation") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#fields-inherited-from-class-com.trimblemaps.mapsdk.plugins.annotation.AnnotationManager)

    `[annotations](./AnnotationManager.md#annotations), [layer](./AnnotationManager.md#layer), [trimbleMapsMap](./AnnotationManager.md#trimbleMapsMap)`

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[SymbolManager](#%3Cinit%3E\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Style\))(com.trimblemaps.mapsdk.maps.MapView mapView, com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, com.trimblemaps.mapsdk.maps.Style style)`

    Create a symbol manager, used to manage symbols.

    `[SymbolManager](#%3Cinit%3E\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Style,java.lang.String\))(com.trimblemaps.mapsdk.maps.MapView mapView, com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, com.trimblemaps.mapsdk.maps.Style style, [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") belowLayerId)`

    Create a symbol manager, used to manage symbols.

    `[SymbolManager](#%3Cinit%3E\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Style,java.lang.String,com.trimblemaps.mapsdk.style.sources.GeoJsonOptions\))(com.trimblemaps.mapsdk.maps.MapView mapView, com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, com.trimblemaps.mapsdk.maps.Style style, [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") belowLayerId, com.trimblemaps.mapsdk.style.sources.GeoJsonOptions geoJsonOptions)`

    Create a symbol manager, used to manage symbols.

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Symbol](./Symbol.md "class in com.trimblemaps.mapsdk.plugins.annotation")>`

    `[create](#create\(com.trimblemaps.geojson.FeatureCollection\))(com.trimblemaps.geojson.FeatureCollection featureCollection)`

    Create a list of symbols on the map.

    `[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Symbol](./Symbol.md "class in com.trimblemaps.mapsdk.plugins.annotation")>`

    `[create](#create\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") json)`

    Create a list of symbols on the map.

    `com.trimblemaps.mapsdk.style.expressions.Expression`

    `[getFilter](#getFilter\(\))()`

    Get filter of the managed symbols.

    `[Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")`

    `[getIconAllowOverlap](#getIconAllowOverlap\(\))()`

    Get the IconAllowOverlap property

    `[Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")`

    `[getIconIgnorePlacement](#getIconIgnorePlacement\(\))()`

    Get the IconIgnorePlacement property

    `[Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")`

    `[getIconKeepUpright](#getIconKeepUpright\(\))()`

    Get the IconKeepUpright property

    `[Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")`

    `[getIconOptional](#getIconOptional\(\))()`

    Get the IconOptional property

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getIconPadding](#getIconPadding\(\))()`

    Get the IconPadding property

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getIconPitchAlignment](#getIconPitchAlignment\(\))()`

    Get the IconPitchAlignment property

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getIconRotationAlignment](#getIconRotationAlignment\(\))()`

    Get the IconRotationAlignment property

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getIconTextFit](#getIconTextFit\(\))()`

    Get the IconTextFit property

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[]`

    `[getIconTextFitPadding](#getIconTextFitPadding\(\))()`

    Get the IconTextFitPadding property

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[]`

    `[getIconTranslate](#getIconTranslate\(\))()`

    Get the IconTranslate property

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getIconTranslateAnchor](#getIconTranslateAnchor\(\))()`

    Get the IconTranslateAnchor property

    `[Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")`

    `[getSymbolAvoidEdges](#getSymbolAvoidEdges\(\))()`

    Get the SymbolAvoidEdges property

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getSymbolPlacement](#getSymbolPlacement\(\))()`

    Get the SymbolPlacement property

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getSymbolSpacing](#getSymbolSpacing\(\))()`

    Get the SymbolSpacing property

    `[Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")`

    `[getTextAllowOverlap](#getTextAllowOverlap\(\))()`

    Get the TextAllowOverlap property

    `[Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")`

    `[getTextIgnorePlacement](#getTextIgnorePlacement\(\))()`

    Get the TextIgnorePlacement property

    `[Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")`

    `[getTextKeepUpright](#getTextKeepUpright\(\))()`

    Get the TextKeepUpright property

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getTextLineHeight](#getTextLineHeight\(\))()`

    Get the TextLineHeight property

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getTextMaxAngle](#getTextMaxAngle\(\))()`

    Get the TextMaxAngle property

    `[Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")`

    `[getTextOptional](#getTextOptional\(\))()`

    Get the TextOptional property

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getTextPadding](#getTextPadding\(\))()`

    Get the TextPadding property

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getTextPitchAlignment](#getTextPitchAlignment\(\))()`

    Get the TextPitchAlignment property

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getTextRotationAlignment](#getTextRotationAlignment\(\))()`

    Get the TextRotationAlignment property

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[]`

    `[getTextTranslate](#getTextTranslate\(\))()`

    Get the TextTranslate property

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getTextTranslateAnchor](#getTextTranslateAnchor\(\))()`

    Get the TextTranslateAnchor property

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[]`

    `[getTextVariableAnchor](#getTextVariableAnchor\(\))()`

    Get the TextVariableAnchor property

    `protected void`

    `[setDataDrivenPropertyIsUsed](#setDataDrivenPropertyIsUsed\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") property)`

    `void`

    `[setFilter](#setFilter\(com.trimblemaps.mapsdk.style.expressions.Expression\))(com.trimblemaps.mapsdk.style.expressions.Expression expression)`

    Set filter on the managed symbols.

    `void`

    `[setIconAllowOverlap](#setIconAllowOverlap\(java.lang.Boolean\))([Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") value)`

    Set the IconAllowOverlap property

    `void`

    `[setIconIgnorePlacement](#setIconIgnorePlacement\(java.lang.Boolean\))([Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") value)`

    Set the IconIgnorePlacement property

    `void`

    `[setIconKeepUpright](#setIconKeepUpright\(java.lang.Boolean\))([Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") value)`

    Set the IconKeepUpright property

    `void`

    `[setIconOptional](#setIconOptional\(java.lang.Boolean\))([Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") value)`

    Set the IconOptional property

    `void`

    `[setIconPadding](#setIconPadding\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)`

    Set the IconPadding property

    `void`

    `[setIconPitchAlignment](#setIconPitchAlignment\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)`

    Set the IconPitchAlignment property

    `void`

    `[setIconRotationAlignment](#setIconRotationAlignment\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)`

    Set the IconRotationAlignment property

    `void`

    `[setIconTextFit](#setIconTextFit\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)`

    Set the IconTextFit property

    `void`

    `[setIconTextFitPadding](#setIconTextFitPadding\(java.lang.Float%5B%5D\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[] value)`

    Set the IconTextFitPadding property

    `void`

    `[setIconTranslate](#setIconTranslate\(java.lang.Float%5B%5D\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[] value)`

    Set the IconTranslate property

    `void`

    `[setIconTranslateAnchor](#setIconTranslateAnchor\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)`

    Set the IconTranslateAnchor property

    `void`

    `[setSymbolAvoidEdges](#setSymbolAvoidEdges\(java.lang.Boolean\))([Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") value)`

    Set the SymbolAvoidEdges property

    `void`

    `[setSymbolPlacement](#setSymbolPlacement\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)`

    Set the SymbolPlacement property

    `void`

    `[setSymbolSpacing](#setSymbolSpacing\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)`

    Set the SymbolSpacing property

    `void`

    `[setTextAllowOverlap](#setTextAllowOverlap\(java.lang.Boolean\))([Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") value)`

    Set the TextAllowOverlap property

    `void`

    `[setTextIgnorePlacement](#setTextIgnorePlacement\(java.lang.Boolean\))([Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") value)`

    Set the TextIgnorePlacement property

    `void`

    `[setTextKeepUpright](#setTextKeepUpright\(java.lang.Boolean\))([Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") value)`

    Set the TextKeepUpright property

    `void`

    `[setTextLineHeight](#setTextLineHeight\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)`

    Set the TextLineHeight property

    `void`

    `[setTextMaxAngle](#setTextMaxAngle\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)`

    Set the TextMaxAngle property

    `void`

    `[setTextOptional](#setTextOptional\(java.lang.Boolean\))([Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") value)`

    Set the TextOptional property

    `void`

    `[setTextPadding](#setTextPadding\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)`

    Set the TextPadding property

    `void`

    `[setTextPitchAlignment](#setTextPitchAlignment\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)`

    Set the TextPitchAlignment property

    `void`

    `[setTextRotationAlignment](#setTextRotationAlignment\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)`

    Set the TextRotationAlignment property

    `void`

    `[setTextTranslate](#setTextTranslate\(java.lang.Float%5B%5D\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[] value)`

    Set the TextTranslate property

    `void`

    `[setTextTranslateAnchor](#setTextTranslateAnchor\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)`

    Set the TextTranslateAnchor property

    `void`

    `[setTextVariableAnchor](#setTextVariableAnchor\(java.lang.String%5B%5D\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[] value)`

    Set the TextVariableAnchor property

    ### Methods inherited from class com.trimblemaps.mapsdk.plugins.annotation.[AnnotationManager](./AnnotationManager.md "class in com.trimblemaps.mapsdk.plugins.annotation") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#methods-inherited-from-class-com.trimblemaps.mapsdk.plugins.annotation.AnnotationManager)

    `[addClickListener](./AnnotationManager.md#addClickListener\(U\)), [addDragListener](./AnnotationManager.md#addDragListener\(D\)), [addLongClickListener](./AnnotationManager.md#addLongClickListener\(V\)), [create](./AnnotationManager.md#create\(java.util.List\)), [create](./AnnotationManager.md#create\(S\)), [delete](./AnnotationManager.md#delete\(java.util.List\)), [delete](./AnnotationManager.md#delete\(T\)), [deleteAll](./AnnotationManager.md#deleteAll\(\)), [getAnnotations](./AnnotationManager.md#getAnnotations\(\)), [getLayerId](./AnnotationManager.md#getLayerId\(\)), [onDestroy](./AnnotationManager.md#onDestroy\(\)), [removeClickListener](./AnnotationManager.md#removeClickListener\(U\)), [removeDragListener](./AnnotationManager.md#removeDragListener\(D\)), [removeLongClickListener](./AnnotationManager.md#removeLongClickListener\(V\)), [update](./AnnotationManager.md#update\(java.util.List\)), [update](./AnnotationManager.md#update\(T\)), [updateSource](./AnnotationManager.md#updateSource\(\))`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#constructor-detail)

    -   ### SymbolManager [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#\<init\>\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Style\))

        @UiThread public SymbolManager(@NonNull com.trimblemaps.mapsdk.maps.MapView mapView, @NonNull com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, @NonNull com.trimblemaps.mapsdk.maps.Style style)

        Create a symbol manager, used to manage symbols.

        **Parameters:**

        `trimbleMapsMap` - the map object to add symbols to

        `style` - a valid a fully loaded style object

    -   ### SymbolManager [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#\<init\>\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Style,java.lang.String\))

        @UiThread public SymbolManager(@NonNull com.trimblemaps.mapsdk.maps.MapView mapView, @NonNull com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, @NonNull com.trimblemaps.mapsdk.maps.Style style, @Nullable [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") belowLayerId)

        Create a symbol manager, used to manage symbols.

        **Parameters:**

        `trimbleMapsMap` - the map object to add symbols to

        `style` - a valid a fully loaded style object

        `belowLayerId` - the id of the layer above the circle layer

    -   ### SymbolManager [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#\<init\>\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Style,java.lang.String,com.trimblemaps.mapsdk.style.sources.GeoJsonOptions\))

        @UiThread public SymbolManager(@NonNull com.trimblemaps.mapsdk.maps.MapView mapView, @NonNull com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, @NonNull com.trimblemaps.mapsdk.maps.Style style, @Nullable [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") belowLayerId, @Nullable com.trimblemaps.mapsdk.style.sources.GeoJsonOptions geoJsonOptions)

        Create a symbol manager, used to manage symbols.

        **Parameters:**

        `trimbleMapsMap` - the map object to add symbols to

        `style` - a valid a fully loaded style object

        `belowLayerId` - the id of the layer above the circle layer

        `geoJsonOptions` - options for the internal source

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-detail)

    -   ### setDataDrivenPropertyIsUsed [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setDataDrivenPropertyIsUsed\(java.lang.String\))

        protected void setDataDrivenPropertyIsUsed(@NonNull [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") property)

        **Specified by:**

        `[setDataDrivenPropertyIsUsed](./AnnotationManager.md#setDataDrivenPropertyIsUsed\(java.lang.String\))` in class `[AnnotationManager](./AnnotationManager.md "class in com.trimblemaps.mapsdk.plugins.annotation")<com.trimblemaps.mapsdk.style.layers.SymbolLayer,[Symbol](./Symbol.md "class in com.trimblemaps.mapsdk.plugins.annotation"),[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation"),[OnSymbolDragListener](./OnSymbolDragListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation"),[OnSymbolClickListener](./OnSymbolClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation"),[OnSymbolLongClickListener](./OnSymbolLongClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")>`

    -   ### create [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#create\(java.lang.String\))

        @UiThread public [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Symbol](./Symbol.md "class in com.trimblemaps.mapsdk.plugins.annotation")\> create(@NonNull [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") json)

        Create a list of symbols on the map.

        Symbols are going to be created only for features with a matching geometry.

        All supported properties are:
        SymbolOptions.PROPERTY\_SYMBOL\_SORT\_KEY - Float
        SymbolOptions.PROPERTY\_ICON\_SIZE - Float
        SymbolOptions.PROPERTY\_ICON\_IMAGE - String
        SymbolOptions.PROPERTY\_ICON\_ROTATE - Float
        SymbolOptions.PROPERTY\_ICON\_OFFSET - Float\[\]
        SymbolOptions.PROPERTY\_ICON\_ANCHOR - String
        SymbolOptions.PROPERTY\_TEXT\_FIELD - String
        SymbolOptions.PROPERTY\_TEXT\_FONT - String\[\]
        SymbolOptions.PROPERTY\_TEXT\_SIZE - Float
        SymbolOptions.PROPERTY\_TEXT\_MAX\_WIDTH - Float
        SymbolOptions.PROPERTY\_TEXT\_LETTER\_SPACING - Float
        SymbolOptions.PROPERTY\_TEXT\_JUSTIFY - String
        SymbolOptions.PROPERTY\_TEXT\_RADIAL\_OFFSET - Float
        SymbolOptions.PROPERTY\_TEXT\_ANCHOR - String
        SymbolOptions.PROPERTY\_TEXT\_ROTATE - Float
        SymbolOptions.PROPERTY\_TEXT\_TRANSFORM - String
        SymbolOptions.PROPERTY\_TEXT\_OFFSET - Float\[\]
        SymbolOptions.PROPERTY\_ICON\_OPACITY - Float
        SymbolOptions.PROPERTY\_ICON\_COLOR - String
        SymbolOptions.PROPERTY\_ICON\_HALO\_COLOR - String
        SymbolOptions.PROPERTY\_ICON\_HALO\_WIDTH - Float
        SymbolOptions.PROPERTY\_ICON\_HALO\_BLUR - Float
        SymbolOptions.PROPERTY\_TEXT\_OPACITY - Float
        SymbolOptions.PROPERTY\_TEXT\_COLOR - String
        SymbolOptions.PROPERTY\_TEXT\_HALO\_COLOR - String
        SymbolOptions.PROPERTY\_TEXT\_HALO\_WIDTH - Float
        SymbolOptions.PROPERTY\_TEXT\_HALO\_BLUR - Float

        Out of spec properties:
        "is-draggable" - Boolean, true if the symbol should be draggable, false otherwise

        **Parameters:**

        `json` - the GeoJSON defining the list of symbols to build

        **Returns:**

        the list of built symbols

    -   ### create [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#create\(com.trimblemaps.geojson.FeatureCollection\))

        @UiThread public [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[Symbol](./Symbol.md "class in com.trimblemaps.mapsdk.plugins.annotation")\> create(@NonNull com.trimblemaps.geojson.FeatureCollection featureCollection)

        Create a list of symbols on the map.

        Symbols are going to be created only for features with a matching geometry.

        All supported properties are:
        SymbolOptions.PROPERTY\_SYMBOL\_SORT\_KEY - Float
        SymbolOptions.PROPERTY\_ICON\_SIZE - Float
        SymbolOptions.PROPERTY\_ICON\_IMAGE - String
        SymbolOptions.PROPERTY\_ICON\_ROTATE - Float
        SymbolOptions.PROPERTY\_ICON\_OFFSET - Float\[\]
        SymbolOptions.PROPERTY\_ICON\_ANCHOR - String
        SymbolOptions.PROPERTY\_TEXT\_FIELD - String
        SymbolOptions.PROPERTY\_TEXT\_FONT - String\[\]
        SymbolOptions.PROPERTY\_TEXT\_SIZE - Float
        SymbolOptions.PROPERTY\_TEXT\_MAX\_WIDTH - Float
        SymbolOptions.PROPERTY\_TEXT\_LETTER\_SPACING - Float
        SymbolOptions.PROPERTY\_TEXT\_JUSTIFY - String
        SymbolOptions.PROPERTY\_TEXT\_RADIAL\_OFFSET - Float
        SymbolOptions.PROPERTY\_TEXT\_ANCHOR - String
        SymbolOptions.PROPERTY\_TEXT\_ROTATE - Float
        SymbolOptions.PROPERTY\_TEXT\_TRANSFORM - String
        SymbolOptions.PROPERTY\_TEXT\_OFFSET - Float\[\]
        SymbolOptions.PROPERTY\_ICON\_OPACITY - Float
        SymbolOptions.PROPERTY\_ICON\_COLOR - String
        SymbolOptions.PROPERTY\_ICON\_HALO\_COLOR - String
        SymbolOptions.PROPERTY\_ICON\_HALO\_WIDTH - Float
        SymbolOptions.PROPERTY\_ICON\_HALO\_BLUR - Float
        SymbolOptions.PROPERTY\_TEXT\_OPACITY - Float
        SymbolOptions.PROPERTY\_TEXT\_COLOR - String
        SymbolOptions.PROPERTY\_TEXT\_HALO\_COLOR - String
        SymbolOptions.PROPERTY\_TEXT\_HALO\_WIDTH - Float
        SymbolOptions.PROPERTY\_TEXT\_HALO\_BLUR - Float

        Out of spec properties:
        "is-draggable" - Boolean, true if the symbol should be draggable, false otherwise

        **Parameters:**

        `featureCollection` - the featureCollection defining the list of symbols to build

        **Returns:**

        the list of built symbols

    -   ### getSymbolPlacement [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getSymbolPlacement\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getSymbolPlacement()

        Get the SymbolPlacement property

        Label placement relative to its geometry.

        **Returns:**

        property wrapper value around String

    -   ### setSymbolPlacement [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setSymbolPlacement\(java.lang.String\))

        public void setSymbolPlacement([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)

        Set the SymbolPlacement property

        Label placement relative to its geometry.

        **Parameters:**

        `value` - property wrapper value around String

    -   ### getSymbolSpacing [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getSymbolSpacing\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getSymbolSpacing()

        Get the SymbolSpacing property

        Distance between two symbol anchors.

        **Returns:**

        property wrapper value around Float

    -   ### setSymbolSpacing [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setSymbolSpacing\(java.lang.Float\))

        public void setSymbolSpacing([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)

        Set the SymbolSpacing property

        Distance between two symbol anchors.

        **Parameters:**

        `value` - property wrapper value around Float

    -   ### getSymbolAvoidEdges [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getSymbolAvoidEdges\(\))

        public [Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") getSymbolAvoidEdges()

        Get the SymbolAvoidEdges property

        If true, the symbols will not cross tile edges to avoid mutual collisions. Recommended in layers that don't have enough padding in the vector tile to prevent collisions, or if it is a point symbol layer placed after a line symbol layer.

        **Returns:**

        property wrapper value around Boolean

    -   ### setSymbolAvoidEdges [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setSymbolAvoidEdges\(java.lang.Boolean\))

        public void setSymbolAvoidEdges([Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") value)

        Set the SymbolAvoidEdges property

        If true, the symbols will not cross tile edges to avoid mutual collisions. Recommended in layers that don't have enough padding in the vector tile to prevent collisions, or if it is a point symbol layer placed after a line symbol layer.

        **Parameters:**

        `value` - property wrapper value around Boolean

    -   ### getIconAllowOverlap [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getIconAllowOverlap\(\))

        public [Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") getIconAllowOverlap()

        Get the IconAllowOverlap property

        If true, the icon will be visible even if it collides with other previously drawn symbols.

        **Returns:**

        property wrapper value around Boolean

    -   ### setIconAllowOverlap [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setIconAllowOverlap\(java.lang.Boolean\))

        public void setIconAllowOverlap([Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") value)

        Set the IconAllowOverlap property

        If true, the icon will be visible even if it collides with other previously drawn symbols.

        **Parameters:**

        `value` - property wrapper value around Boolean

    -   ### getIconIgnorePlacement [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getIconIgnorePlacement\(\))

        public [Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") getIconIgnorePlacement()

        Get the IconIgnorePlacement property

        If true, other symbols can be visible even if they collide with the icon.

        **Returns:**

        property wrapper value around Boolean

    -   ### setIconIgnorePlacement [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setIconIgnorePlacement\(java.lang.Boolean\))

        public void setIconIgnorePlacement([Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") value)

        Set the IconIgnorePlacement property

        If true, other symbols can be visible even if they collide with the icon.

        **Parameters:**

        `value` - property wrapper value around Boolean

    -   ### getIconOptional [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getIconOptional\(\))

        public [Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") getIconOptional()

        Get the IconOptional property

        If true, text will display without their corresponding icons when the icon collides with other symbols and the text does not.

        **Returns:**

        property wrapper value around Boolean

    -   ### setIconOptional [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setIconOptional\(java.lang.Boolean\))

        public void setIconOptional([Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") value)

        Set the IconOptional property

        If true, text will display without their corresponding icons when the icon collides with other symbols and the text does not.

        **Parameters:**

        `value` - property wrapper value around Boolean

    -   ### getIconRotationAlignment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getIconRotationAlignment\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getIconRotationAlignment()

        Get the IconRotationAlignment property

        In combination with `Property.SYMBOL_PLACEMENT`, determines the rotation behavior of icons.

        **Returns:**

        property wrapper value around String

    -   ### setIconRotationAlignment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setIconRotationAlignment\(java.lang.String\))

        public void setIconRotationAlignment([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)

        Set the IconRotationAlignment property

        In combination with `Property.SYMBOL_PLACEMENT`, determines the rotation behavior of icons.

        **Parameters:**

        `value` - property wrapper value around String

    -   ### getIconTextFit [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getIconTextFit\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getIconTextFit()

        Get the IconTextFit property

        Scales the icon to fit around the associated text.

        **Returns:**

        property wrapper value around String

    -   ### setIconTextFit [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setIconTextFit\(java.lang.String\))

        public void setIconTextFit([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)

        Set the IconTextFit property

        Scales the icon to fit around the associated text.

        **Parameters:**

        `value` - property wrapper value around String

    -   ### getIconTextFitPadding [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getIconTextFitPadding\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")\[\] getIconTextFitPadding()

        Get the IconTextFitPadding property

        Size of the additional area added to dimensions determined by `Property.ICON_TEXT_FIT`, in clockwise order: top, right, bottom, left.

        **Returns:**

        property wrapper value around Float\[\]

    -   ### setIconTextFitPadding [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setIconTextFitPadding\(java.lang.Float[]\))

        public void setIconTextFitPadding([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")\[\] value)

        Set the IconTextFitPadding property

        Size of the additional area added to dimensions determined by `Property.ICON_TEXT_FIT`, in clockwise order: top, right, bottom, left.

        **Parameters:**

        `value` - property wrapper value around Float\[\]

    -   ### getIconPadding [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getIconPadding\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getIconPadding()

        Get the IconPadding property

        Size of the additional area around the icon bounding box used for detecting symbol collisions.

        **Returns:**

        property wrapper value around Float

    -   ### setIconPadding [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setIconPadding\(java.lang.Float\))

        public void setIconPadding([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)

        Set the IconPadding property

        Size of the additional area around the icon bounding box used for detecting symbol collisions.

        **Parameters:**

        `value` - property wrapper value around Float

    -   ### getIconKeepUpright [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getIconKeepUpright\(\))

        public [Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") getIconKeepUpright()

        Get the IconKeepUpright property

        If true, the icon may be flipped to prevent it from being rendered upside-down.

        **Returns:**

        property wrapper value around Boolean

    -   ### setIconKeepUpright [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setIconKeepUpright\(java.lang.Boolean\))

        public void setIconKeepUpright([Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") value)

        Set the IconKeepUpright property

        If true, the icon may be flipped to prevent it from being rendered upside-down.

        **Parameters:**

        `value` - property wrapper value around Boolean

    -   ### getIconPitchAlignment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getIconPitchAlignment\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getIconPitchAlignment()

        Get the IconPitchAlignment property

        Orientation of icon when map is pitched.

        **Returns:**

        property wrapper value around String

    -   ### setIconPitchAlignment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setIconPitchAlignment\(java.lang.String\))

        public void setIconPitchAlignment([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)

        Set the IconPitchAlignment property

        Orientation of icon when map is pitched.

        **Parameters:**

        `value` - property wrapper value around String

    -   ### getTextPitchAlignment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextPitchAlignment\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getTextPitchAlignment()

        Get the TextPitchAlignment property

        Orientation of text when map is pitched.

        **Returns:**

        property wrapper value around String

    -   ### setTextPitchAlignment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setTextPitchAlignment\(java.lang.String\))

        public void setTextPitchAlignment([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)

        Set the TextPitchAlignment property

        Orientation of text when map is pitched.

        **Parameters:**

        `value` - property wrapper value around String

    -   ### getTextRotationAlignment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextRotationAlignment\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getTextRotationAlignment()

        Get the TextRotationAlignment property

        In combination with `Property.SYMBOL_PLACEMENT`, determines the rotation behavior of the individual glyphs forming the text.

        **Returns:**

        property wrapper value around String

    -   ### setTextRotationAlignment [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setTextRotationAlignment\(java.lang.String\))

        public void setTextRotationAlignment([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)

        Set the TextRotationAlignment property

        In combination with `Property.SYMBOL_PLACEMENT`, determines the rotation behavior of the individual glyphs forming the text.

        **Parameters:**

        `value` - property wrapper value around String

    -   ### getTextLineHeight [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextLineHeight\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getTextLineHeight()

        Get the TextLineHeight property

        Text leading value for multi-line text.

        **Returns:**

        property wrapper value around Float

    -   ### setTextLineHeight [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setTextLineHeight\(java.lang.Float\))

        public void setTextLineHeight([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)

        Set the TextLineHeight property

        Text leading value for multi-line text.

        **Parameters:**

        `value` - property wrapper value around Float

    -   ### getTextVariableAnchor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextVariableAnchor\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")\[\] getTextVariableAnchor()

        Get the TextVariableAnchor property

        To increase the chance of placing high-priority labels on the map, you can provide an array of `Property.TEXT_ANCHOR` locations: the render will attempt to place the label at each location, in order, before moving onto the next label. Use \`text-justify: auto\` to choose justification based on anchor position. To apply an offset, use the `PropertyFactory.textRadialOffset(java.lang.Float)` instead of the two-dimensional `PropertyFactory.textOffset(java.lang.Float[])`.

        **Returns:**

        property wrapper value around String\[\]

    -   ### setTextVariableAnchor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setTextVariableAnchor\(java.lang.String[]\))

        public void setTextVariableAnchor([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")\[\] value)

        Set the TextVariableAnchor property

        To increase the chance of placing high-priority labels on the map, you can provide an array of `Property.TEXT_ANCHOR` locations: the render will attempt to place the label at each location, in order, before moving onto the next label. Use \`text-justify: auto\` to choose justification based on anchor position. To apply an offset, use the `PropertyFactory.textRadialOffset(java.lang.Float)` instead of the two-dimensional `PropertyFactory.textOffset(java.lang.Float[])`.

        **Parameters:**

        `value` - property wrapper value around String\[\]

    -   ### getTextMaxAngle [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextMaxAngle\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getTextMaxAngle()

        Get the TextMaxAngle property

        Maximum angle change between adjacent characters.

        **Returns:**

        property wrapper value around Float

    -   ### setTextMaxAngle [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setTextMaxAngle\(java.lang.Float\))

        public void setTextMaxAngle([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)

        Set the TextMaxAngle property

        Maximum angle change between adjacent characters.

        **Parameters:**

        `value` - property wrapper value around Float

    -   ### getTextPadding [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextPadding\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getTextPadding()

        Get the TextPadding property

        Size of the additional area around the text bounding box used for detecting symbol collisions.

        **Returns:**

        property wrapper value around Float

    -   ### setTextPadding [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setTextPadding\(java.lang.Float\))

        public void setTextPadding([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") value)

        Set the TextPadding property

        Size of the additional area around the text bounding box used for detecting symbol collisions.

        **Parameters:**

        `value` - property wrapper value around Float

    -   ### getTextKeepUpright [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextKeepUpright\(\))

        public [Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") getTextKeepUpright()

        Get the TextKeepUpright property

        If true, the text may be flipped vertically to prevent it from being rendered upside-down.

        **Returns:**

        property wrapper value around Boolean

    -   ### setTextKeepUpright [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setTextKeepUpright\(java.lang.Boolean\))

        public void setTextKeepUpright([Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") value)

        Set the TextKeepUpright property

        If true, the text may be flipped vertically to prevent it from being rendered upside-down.

        **Parameters:**

        `value` - property wrapper value around Boolean

    -   ### getTextAllowOverlap [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextAllowOverlap\(\))

        public [Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") getTextAllowOverlap()

        Get the TextAllowOverlap property

        If true, the text will be visible even if it collides with other previously drawn symbols.

        **Returns:**

        property wrapper value around Boolean

    -   ### setTextAllowOverlap [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setTextAllowOverlap\(java.lang.Boolean\))

        public void setTextAllowOverlap([Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") value)

        Set the TextAllowOverlap property

        If true, the text will be visible even if it collides with other previously drawn symbols.

        **Parameters:**

        `value` - property wrapper value around Boolean

    -   ### getTextIgnorePlacement [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextIgnorePlacement\(\))

        public [Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") getTextIgnorePlacement()

        Get the TextIgnorePlacement property

        If true, other symbols can be visible even if they collide with the text.

        **Returns:**

        property wrapper value around Boolean

    -   ### setTextIgnorePlacement [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setTextIgnorePlacement\(java.lang.Boolean\))

        public void setTextIgnorePlacement([Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") value)

        Set the TextIgnorePlacement property

        If true, other symbols can be visible even if they collide with the text.

        **Parameters:**

        `value` - property wrapper value around Boolean

    -   ### getTextOptional [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextOptional\(\))

        public [Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") getTextOptional()

        Get the TextOptional property

        If true, icons will display without their corresponding text when the text collides with other symbols and the icon does not.

        **Returns:**

        property wrapper value around Boolean

    -   ### setTextOptional [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setTextOptional\(java.lang.Boolean\))

        public void setTextOptional([Boolean](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") value)

        Set the TextOptional property

        If true, icons will display without their corresponding text when the text collides with other symbols and the icon does not.

        **Parameters:**

        `value` - property wrapper value around Boolean

    -   ### getIconTranslate [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getIconTranslate\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")\[\] getIconTranslate()

        Get the IconTranslate property

        Distance that the icon's anchor is moved from its original placement. Positive values indicate right and down, while negative values indicate left and up.

        **Returns:**

        property wrapper value around Float\[\]

    -   ### setIconTranslate [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setIconTranslate\(java.lang.Float[]\))

        public void setIconTranslate([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")\[\] value)

        Set the IconTranslate property

        Distance that the icon's anchor is moved from its original placement. Positive values indicate right and down, while negative values indicate left and up.

        **Parameters:**

        `value` - property wrapper value around Float\[\]

    -   ### getIconTranslateAnchor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getIconTranslateAnchor\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getIconTranslateAnchor()

        Get the IconTranslateAnchor property

        Controls the frame of reference for `PropertyFactory.iconTranslate(java.lang.Float[])`.

        **Returns:**

        property wrapper value around String

    -   ### setIconTranslateAnchor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setIconTranslateAnchor\(java.lang.String\))

        public void setIconTranslateAnchor([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)

        Set the IconTranslateAnchor property

        Controls the frame of reference for `PropertyFactory.iconTranslate(java.lang.Float[])`.

        **Parameters:**

        `value` - property wrapper value around String

    -   ### getTextTranslate [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextTranslate\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")\[\] getTextTranslate()

        Get the TextTranslate property

        Distance that the text's anchor is moved from its original placement. Positive values indicate right and down, while negative values indicate left and up.

        **Returns:**

        property wrapper value around Float\[\]

    -   ### setTextTranslate [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setTextTranslate\(java.lang.Float[]\))

        public void setTextTranslate([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")\[\] value)

        Set the TextTranslate property

        Distance that the text's anchor is moved from its original placement. Positive values indicate right and down, while negative values indicate left and up.

        **Parameters:**

        `value` - property wrapper value around Float\[\]

    -   ### getTextTranslateAnchor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextTranslateAnchor\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getTextTranslateAnchor()

        Get the TextTranslateAnchor property

        Controls the frame of reference for `PropertyFactory.textTranslate(java.lang.Float[])`.

        **Returns:**

        property wrapper value around String

    -   ### setTextTranslateAnchor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setTextTranslateAnchor\(java.lang.String\))

        public void setTextTranslateAnchor([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") value)

        Set the TextTranslateAnchor property

        Controls the frame of reference for `PropertyFactory.textTranslate(java.lang.Float[])`.

        **Parameters:**

        `value` - property wrapper value around String

    -   ### setFilter [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setFilter\(com.trimblemaps.mapsdk.style.expressions.Expression\))

        public void setFilter(@NonNull com.trimblemaps.mapsdk.style.expressions.Expression expression)

        Set filter on the managed symbols.

        **Parameters:**

        `expression` - expression

    -   ### getFilter [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getFilter\(\))

        @Nullable public com.trimblemaps.mapsdk.style.expressions.Expression getFilter()

        Get filter of the managed symbols.

        **Returns:**

        expression

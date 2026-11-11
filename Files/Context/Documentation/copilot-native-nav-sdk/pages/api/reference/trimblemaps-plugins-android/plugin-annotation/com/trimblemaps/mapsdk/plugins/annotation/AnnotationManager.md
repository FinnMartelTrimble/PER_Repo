---
title: "Class AnnotationManager<L extends com.trimblemaps.mapsdk.style.layers.Layer,T extends Annotation,S extends Options<T>,D extends OnAnnotationDragListener<T>,U extends OnAnnotationClickListener<T>,V extends OnAnnotationLongClickListener<T>>"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/com/trimblemaps/mapsdk/plugins/annotation/AnnotationManager.html"
fetched_at: "2026-11-03T23:40:13.108Z"
---

Package [com.trimblemaps.mapsdk.plugins.annotation](./package-summary.md)

# Class AnnotationManager<L extends com.trimblemaps.mapsdk.style.layers.Layer,T extends [Annotation](./Annotation.md "class in com.trimblemaps.mapsdk.plugins.annotation"),S extends [Options](./Options.md "class in com.trimblemaps.mapsdk.plugins.annotation")<T>,D extends [OnAnnotationDragListener](./OnAnnotationDragListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")<T>,U extends [OnAnnotationClickListener](./OnAnnotationClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")<T>,V extends [OnAnnotationLongClickListener](./OnAnnotationLongClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")<T>>

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.plugins.annotation.AnnotationManager<L,T,S,D,U,V>

**Type Parameters:**

`T` - type of annotation

`S` - type of options for building the annotation, depends on generic T

`D` - type of annotation drag listener, depends on generic T

`U` - type of annotation click listener, depends on generic T

`V` - type of annotation long click listener, depends on generic T

**Direct Known Subclasses:**

`[CircleManager](./CircleManager.md "class in com.trimblemaps.mapsdk.plugins.annotation")`, `[FillManager](./FillManager.md "class in com.trimblemaps.mapsdk.plugins.annotation")`, `[LineManager](./LineManager.md "class in com.trimblemaps.mapsdk.plugins.annotation")`, `[SymbolManager](./SymbolManager.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

* * *

public abstract class AnnotationManager<L extends com.trimblemaps.mapsdk.style.layers.Layer,T extends [Annotation](./Annotation.md "class in com.trimblemaps.mapsdk.plugins.annotation"),S extends [Options](./Options.md "class in com.trimblemaps.mapsdk.plugins.annotation")<T>,D extends [OnAnnotationDragListener](./OnAnnotationDragListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")<T>,U extends [OnAnnotationClickListener](./OnAnnotationClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")<T>,V extends [OnAnnotationLongClickListener](./OnAnnotationLongClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")<T>> extends [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Generic AnnotationManager, can be used to create annotation specific managers.

-   ## Field Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#field-summary)

    Fields

    Modifier and Type

    Field

    Description

    `protected final androidx.collection.LongSparseArray<[T](./AnnotationManager.md "type parameter in AnnotationManager")>`

    `[annotations](#annotations)`

    `protected [L](./AnnotationManager.md "type parameter in AnnotationManager")`

    `[layer](#layer)`

    `protected final com.trimblemaps.mapsdk.maps.TrimbleMapsMap`

    `[trimbleMapsMap](#trimbleMapsMap)`

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#constructor-summary)

    Constructors

    Modifier

    Constructor

    Description

    `protected`

    `[AnnotationManager](#%3Cinit%3E\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Style,com.trimblemaps.mapsdk.plugins.annotation.CoreElementProvider,com.trimblemaps.mapsdk.plugins.annotation.DraggableAnnotationController,java.lang.String,com.trimblemaps.mapsdk.style.sources.GeoJsonOptions\))(com.trimblemaps.mapsdk.maps.MapView mapView, com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, com.trimblemaps.mapsdk.maps.Style style, com.trimblemaps.mapsdk.plugins.annotation.CoreElementProvider<[L](./AnnotationManager.md "type parameter in AnnotationManager")> coreElementProvider, com.trimblemaps.mapsdk.plugins.annotation.DraggableAnnotationController draggableAnnotationController, [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") belowLayerId, com.trimblemaps.mapsdk.style.sources.GeoJsonOptions geoJsonOptions)`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-summary)

    All MethodsInstance MethodsAbstract MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `void`

    `[addClickListener](#addClickListener\(U\))([U](./AnnotationManager.md "type parameter in AnnotationManager") u)`

    Add a callback to be invoked when a symbol has been clicked.

    `void`

    `[addDragListener](#addDragListener\(D\))([D](./AnnotationManager.md "type parameter in AnnotationManager") d)`

    Add a callback to be invoked when an annotation is dragged.

    `void`

    `[addLongClickListener](#addLongClickListener\(V\))([V](./AnnotationManager.md "type parameter in AnnotationManager") v)`

    Add a callback to be invoked when a symbol has been long clicked.

    `[List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[T](./AnnotationManager.md "type parameter in AnnotationManager")>`

    `[create](#create\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[S](./AnnotationManager.md "type parameter in AnnotationManager")> optionsList)`

    Create a list of annotations on the map.

    `[T](./AnnotationManager.md "type parameter in AnnotationManager")`

    `[create](#create\(S\))([S](./AnnotationManager.md "type parameter in AnnotationManager") options)`

    Create an annotation on the map

    `void`

    `[delete](#delete\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[T](./AnnotationManager.md "type parameter in AnnotationManager")> annotationList)`

    Deletes annotations from the map.

    `void`

    `[delete](#delete\(T\))([T](./AnnotationManager.md "type parameter in AnnotationManager") annotation)`

    Delete an annotation from the map.

    `void`

    `[deleteAll](#deleteAll\(\))()`

    Deletes all annotations from the map.

    `androidx.collection.LongSparseArray<[T](./AnnotationManager.md "type parameter in AnnotationManager")>`

    `[getAnnotations](#getAnnotations\(\))()`

    Get a list of current annotations.

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getLayerId](#getLayerId\(\))()`

    Returns a layer ID that annotations created by this manager are laid out on.

    `void`

    `[onDestroy](#onDestroy\(\))()`

    Cleanup annotation manager, used to clear listeners

    `void`

    `[removeClickListener](#removeClickListener\(U\))([U](./AnnotationManager.md "type parameter in AnnotationManager") u)`

    Remove a previously added callback that was to be invoked when symbol has been clicked.

    `void`

    `[removeDragListener](#removeDragListener\(D\))([D](./AnnotationManager.md "type parameter in AnnotationManager") d)`

    Remove a previously added callback that was to be invoked when an annotation has been dragged.

    `void`

    `[removeLongClickListener](#removeLongClickListener\(V\))([V](./AnnotationManager.md "type parameter in AnnotationManager") v)`

    Remove a previously added callback that was to be invoked when symbol has been long clicked.

    `protected abstract void`

    `[setDataDrivenPropertyIsUsed](#setDataDrivenPropertyIsUsed\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") property)`

    `void`

    `[update](#update\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[T](./AnnotationManager.md "type parameter in AnnotationManager")> annotationList)`

    Update annotations on the map.

    `void`

    `[update](#update\(T\))([T](./AnnotationManager.md "type parameter in AnnotationManager") annotation)`

    Update an annotation on the map.

    `void`

    `[updateSource](#updateSource\(\))()`

    Trigger an update to the underlying source

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#field-detail)

    -   ### trimbleMapsMap [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#trimbleMapsMap)

        protected final com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap

    -   ### annotations [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#annotations)

        protected final androidx.collection.LongSparseArray<[T](./AnnotationManager.md "type parameter in AnnotationManager") extends [Annotation](./Annotation.md "class in com.trimblemaps.mapsdk.plugins.annotation")\> annotations

    -   ### layer [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#layer)

        protected [L](./AnnotationManager.md "type parameter in AnnotationManager") extends com.trimblemaps.mapsdk.style.layers.Layer layer

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#constructor-detail)

    -   ### AnnotationManager [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#\<init\>\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.Style,com.trimblemaps.mapsdk.plugins.annotation.CoreElementProvider,com.trimblemaps.mapsdk.plugins.annotation.DraggableAnnotationController,java.lang.String,com.trimblemaps.mapsdk.style.sources.GeoJsonOptions\))

        @UiThread protected AnnotationManager(com.trimblemaps.mapsdk.maps.MapView mapView, com.trimblemaps.mapsdk.maps.TrimbleMapsMap trimbleMapsMap, com.trimblemaps.mapsdk.maps.Style style, com.trimblemaps.mapsdk.plugins.annotation.CoreElementProvider<[L](./AnnotationManager.md "type parameter in AnnotationManager")\> coreElementProvider, com.trimblemaps.mapsdk.plugins.annotation.DraggableAnnotationController draggableAnnotationController, [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") belowLayerId, com.trimblemaps.mapsdk.style.sources.GeoJsonOptions geoJsonOptions)

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-detail)

    -   ### getLayerId [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLayerId\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getLayerId()

        Returns a layer ID that annotations created by this manager are laid out on. This reference can be used together with `Style.addLayerAbove(Layer, String)` or `Style.addLayerBelow(Layer, String)` to improve other layers positioning in relation to this manager.

        **Returns:**

        underlying layer's ID

    -   ### getAnnotations [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getAnnotations\(\))

        @UiThread public androidx.collection.LongSparseArray<[T](./AnnotationManager.md "type parameter in AnnotationManager")\> getAnnotations()

        Get a list of current annotations.

        **Returns:**

        long sparse array of annotations

    -   ### create [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#create\(com.trimblemaps.mapsdk.plugins.annotation.Options\))

        @UiThread public [T](./AnnotationManager.md "type parameter in AnnotationManager") create([S](./AnnotationManager.md "type parameter in AnnotationManager") options)

        Create an annotation on the map

        **Parameters:**

        `options` - the annotation options defining the annotation to build

        **Returns:**

        the build annotation

    -   ### create [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#create\(java.util.List\))

        @UiThread public [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[T](./AnnotationManager.md "type parameter in AnnotationManager")\> create([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[S](./AnnotationManager.md "type parameter in AnnotationManager")\> optionsList)

        Create a list of annotations on the map.

        **Parameters:**

        `optionsList` - the list of annotation options defining the list of annotations to build

        **Returns:**

        the list of build annotations

    -   ### delete [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#delete\(com.trimblemaps.mapsdk.plugins.annotation.Annotation\))

        @UiThread public void delete([T](./AnnotationManager.md "type parameter in AnnotationManager") annotation)

        Delete an annotation from the map.

        **Parameters:**

        `annotation` - annotation to be deleted

    -   ### delete [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#delete\(java.util.List\))

        @UiThread public void delete([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[T](./AnnotationManager.md "type parameter in AnnotationManager")\> annotationList)

        Deletes annotations from the map.

        **Parameters:**

        `annotationList` - the list of annotations to be deleted

    -   ### deleteAll [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#deleteAll\(\))

        @UiThread public void deleteAll()

        Deletes all annotations from the map.

    -   ### update [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#update\(com.trimblemaps.mapsdk.plugins.annotation.Annotation\))

        @UiThread public void update([T](./AnnotationManager.md "type parameter in AnnotationManager") annotation)

        Update an annotation on the map.

        **Parameters:**

        `annotation` - annotation to be updated

    -   ### update [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#update\(java.util.List\))

        @UiThread public void update([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[T](./AnnotationManager.md "type parameter in AnnotationManager")\> annotationList)

        Update annotations on the map.

        **Parameters:**

        `annotationList` - list of annotation to be updated

    -   ### updateSource [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#updateSource\(\))

        public void updateSource()

        Trigger an update to the underlying source

    -   ### setDataDrivenPropertyIsUsed [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setDataDrivenPropertyIsUsed\(java.lang.String\))

        protected abstract void setDataDrivenPropertyIsUsed(@NonNull [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") property)

    -   ### addDragListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#addDragListener\(com.trimblemaps.mapsdk.plugins.annotation.OnAnnotationDragListener\))

        @UiThread public void addDragListener(@NonNull [D](./AnnotationManager.md "type parameter in AnnotationManager") d)

        Add a callback to be invoked when an annotation is dragged.

        **Parameters:**

        `d` - the callback to be invoked when an annotation is dragged

    -   ### removeDragListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#removeDragListener\(com.trimblemaps.mapsdk.plugins.annotation.OnAnnotationDragListener\))

        @UiThread public void removeDragListener(@NonNull [D](./AnnotationManager.md "type parameter in AnnotationManager") d)

        Remove a previously added callback that was to be invoked when an annotation has been dragged.

        **Parameters:**

        `d` - the callback to be removed

    -   ### addClickListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#addClickListener\(com.trimblemaps.mapsdk.plugins.annotation.OnAnnotationClickListener\))

        @UiThread public void addClickListener(@NonNull [U](./AnnotationManager.md "type parameter in AnnotationManager") u)

        Add a callback to be invoked when a symbol has been clicked.

        **Parameters:**

        `u` - the callback to be invoked when a symbol is clicked

    -   ### removeClickListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#removeClickListener\(com.trimblemaps.mapsdk.plugins.annotation.OnAnnotationClickListener\))

        @UiThread public void removeClickListener(@NonNull [U](./AnnotationManager.md "type parameter in AnnotationManager") u)

        Remove a previously added callback that was to be invoked when symbol has been clicked.

        **Parameters:**

        `u` - the callback to be removed

    -   ### addLongClickListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#addLongClickListener\(com.trimblemaps.mapsdk.plugins.annotation.OnAnnotationLongClickListener\))

        @UiThread public void addLongClickListener(@NonNull [V](./AnnotationManager.md "type parameter in AnnotationManager") v)

        Add a callback to be invoked when a symbol has been long clicked.

        **Parameters:**

        `v` - the callback to be invoked when a symbol is clicked

    -   ### removeLongClickListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#removeLongClickListener\(com.trimblemaps.mapsdk.plugins.annotation.OnAnnotationLongClickListener\))

        @UiThread public void removeLongClickListener(@NonNull [V](./AnnotationManager.md "type parameter in AnnotationManager") v)

        Remove a previously added callback that was to be invoked when symbol has been long clicked.

        **Parameters:**

        `v` - the callback to be removed

    -   ### onDestroy [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#onDestroy\(\))

        @UiThread public void onDestroy()

        Cleanup annotation manager, used to clear listeners

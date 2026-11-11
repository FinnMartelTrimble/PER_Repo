---
title: "Class Annotation<T extends com.trimblemaps.geojson.Geometry>"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/com/trimblemaps/mapsdk/plugins/annotation/Annotation.html"
fetched_at: "2026-11-03T23:40:11.214Z"
---

Package [com.trimblemaps.mapsdk.plugins.annotation](./package-summary.md)

# Class Annotation<T extends com.trimblemaps.geojson.Geometry>

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.plugins.annotation.Annotation<T>

**Direct Known Subclasses:**

`[Circle](./Circle.md "class in com.trimblemaps.mapsdk.plugins.annotation")`, `[Fill](./Fill.md "class in com.trimblemaps.mapsdk.plugins.annotation")`, `[Line](./Line.md "class in com.trimblemaps.mapsdk.plugins.annotation")`, `[Symbol](./Symbol.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

* * *

public abstract class Annotation<T extends com.trimblemaps.geojson.Geometry> extends [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

-   ## Field Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#field-summary)

    Fields

    Modifier and Type

    Field

    Description

    `protected [T](./Annotation.md "type parameter in Annotation")`

    `[geometry](#geometry)`

    `protected com.google.gson.JsonObject`

    `[jsonObject](#jsonObject)`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `boolean`

    `[equals](#equals\(java.lang.Object\))([Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") o)`

    `com.google.gson.JsonElement`

    `[getData](#getData\(\))()`

    Get the arbitrary json object data of the annotation.

    `[T](./Annotation.md "type parameter in Annotation")`

    `[getGeometry](#getGeometry\(\))()`

    Get the geometry of an annotation, type of geometry returned depends on the generic attribute.

    `long`

    `[getId](#getId\(\))()`

    Returns this annotation's internal ID.

    `int`

    `[hashCode](#hashCode\(\))()`

    `boolean`

    `[isDraggable](#isDraggable\(\))()`

    Returns whether this annotation is draggable, meaning it can be dragged across the screen when touched and moved.

    `void`

    `[setData](#setData\(com.google.gson.JsonElement\))(com.google.gson.JsonElement jsonElement)`

    Set the arbitrary json data of the annotation.

    `void`

    `[setDraggable](#setDraggable\(boolean\))(boolean draggable)`

    Set whether this annotation should be draggable, meaning it can be dragged across the screen when touched and moved.

    `void`

    `[setGeometry](#setGeometry\(T\))([T](./Annotation.md "type parameter in Annotation") geometry)`

    Set the geometry of an annotation, geometry type depends on the generic attribute.

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[toString](#toString\(\))()`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#field-detail)

    -   ### jsonObject [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#jsonObject)

        protected com.google.gson.JsonObject jsonObject

    -   ### geometry [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#geometry)

        protected [T](./Annotation.md "type parameter in Annotation") extends com.trimblemaps.geojson.Geometry geometry

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-detail)

    -   ### setGeometry [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setGeometry\(com.trimblemaps.geojson.Geometry\))

        public void setGeometry([T](./Annotation.md "type parameter in Annotation") geometry)

        Set the geometry of an annotation, geometry type depends on the generic attribute.

        **Parameters:**

        `geometry` - an instance of a geometry type

    -   ### getGeometry [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getGeometry\(\))

        public [T](./Annotation.md "type parameter in Annotation") getGeometry()

        Get the geometry of an annotation, type of geometry returned depends on the generic attribute.

        **Returns:**

        the geometry of the annotation

        **Throws:**

        `[IllegalStateException](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/IllegalStateException.html "class or interface in java.lang")` - if geometry hasn't been initialised

    -   ### getId [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getId\(\))

        public long getId()

        Returns this annotation's internal ID.

        **Returns:**

        annotation's internal ID

    -   ### isDraggable [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#isDraggable\(\))

        public boolean isDraggable()

        Returns whether this annotation is draggable, meaning it can be dragged across the screen when touched and moved.

        **Returns:**

        draggable when touched

    -   ### setDraggable [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setDraggable\(boolean\))

        public void setDraggable(boolean draggable)

        Set whether this annotation should be draggable, meaning it can be dragged across the screen when touched and moved.

        **Parameters:**

        `draggable` - should be draggable

    -   ### setData [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#setData\(com.google.gson.JsonElement\))

        public void setData(@Nullable com.google.gson.JsonElement jsonElement)

        Set the arbitrary json data of the annotation.

        **Parameters:**

        `jsonElement` - the arbitrary json object data

    -   ### getData [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getData\(\))

        @Nullable public com.google.gson.JsonElement getData()

        Get the arbitrary json object data of the annotation.

        **Returns:**

        the arbitrary json object data if set, else null

    -   ### equals [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#equals\(java.lang.Object\))

        public boolean equals([Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") o)

        **Overrides:**

        `[equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`

    -   ### hashCode [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#hashCode\(\))

        public int hashCode()

        **Overrides:**

        `[hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`

    -   ### toString [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#toString\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") toString()

        **Overrides:**

        `[toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`

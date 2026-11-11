---
title: "Interface OnAnnotationLongClickListener<T extends Annotation>"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/com/trimblemaps/mapsdk/plugins/annotation/OnAnnotationLongClickListener.html"
fetched_at: "2026-11-03T23:40:18.564Z"
---

Package [com.trimblemaps.mapsdk.plugins.annotation](./package-summary.md)

# Interface OnAnnotationLongClickListener<T extends [Annotation](./Annotation.md "class in com.trimblemaps.mapsdk.plugins.annotation")\>

**Type Parameters:**

`T` - generic parameter extending from Annotation

**All Known Subinterfaces:**

`[OnCircleLongClickListener](./OnCircleLongClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")`, `[OnFillLongClickListener](./OnFillLongClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")`, `[OnLineLongClickListener](./OnLineLongClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")`, `[OnSymbolLongClickListener](./OnSymbolLongClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")`

* * *

public interface OnAnnotationLongClickListener<T extends [Annotation](./Annotation.md "class in com.trimblemaps.mapsdk.plugins.annotation")\>

Generic interface definition of a callback to be invoked when an annotation has been long clicked.

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-summary)

    All MethodsInstance MethodsAbstract Methods

    Modifier and Type

    Method

    Description

    `boolean`

    `[onAnnotationLongClick](#onAnnotationLongClick\(T\))([T](./OnAnnotationLongClickListener.md "type parameter in OnAnnotationLongClickListener") t)`

    Called when an annotation has been long clicked

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-detail)

    -   ### onAnnotationLongClick [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#onAnnotationLongClick\(com.trimblemaps.mapsdk.plugins.annotation.Annotation\))

        boolean onAnnotationLongClick([T](./OnAnnotationLongClickListener.md "type parameter in OnAnnotationLongClickListener") t)

        Called when an annotation has been long clicked

        **Parameters:**

        `t` - the annotation long clicked.

        **Returns:**

        True if this click should be consumed and not passed further to other listeners registered afterwards, false otherwise.

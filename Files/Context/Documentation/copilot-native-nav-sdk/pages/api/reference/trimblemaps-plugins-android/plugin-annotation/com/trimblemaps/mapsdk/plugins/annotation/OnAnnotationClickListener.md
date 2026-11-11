---
title: "Interface OnAnnotationClickListener<T extends Annotation>"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/com/trimblemaps/mapsdk/plugins/annotation/OnAnnotationClickListener.html"
fetched_at: "2026-11-03T23:40:16.590Z"
---

Package [com.trimblemaps.mapsdk.plugins.annotation](./package-summary.md)

# Interface OnAnnotationClickListener<T extends [Annotation](./Annotation.md "class in com.trimblemaps.mapsdk.plugins.annotation")\>

**Type Parameters:**

`T` - generic parameter extending from Annotation

**All Known Subinterfaces:**

`[OnCircleClickListener](./OnCircleClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")`, `[OnFillClickListener](./OnFillClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")`, `[OnLineClickListener](./OnLineClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")`, `[OnSymbolClickListener](./OnSymbolClickListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")`

* * *

public interface OnAnnotationClickListener<T extends [Annotation](./Annotation.md "class in com.trimblemaps.mapsdk.plugins.annotation")\>

Generic interface definition of a callback to be invoked when an annotation has been clicked.

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-summary)

    All MethodsInstance MethodsAbstract Methods

    Modifier and Type

    Method

    Description

    `boolean`

    `[onAnnotationClick](#onAnnotationClick\(T\))([T](./OnAnnotationClickListener.md "type parameter in OnAnnotationClickListener") t)`

    Called when an annotation has been clicked

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-detail)

    -   ### onAnnotationClick [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#onAnnotationClick\(com.trimblemaps.mapsdk.plugins.annotation.Annotation\))

        boolean onAnnotationClick([T](./OnAnnotationClickListener.md "type parameter in OnAnnotationClickListener") t)

        Called when an annotation has been clicked

        **Parameters:**

        `t` - the annotation clicked.

        **Returns:**

        True if this click should be consumed and not passed further to other listeners registered afterwards, false otherwise.

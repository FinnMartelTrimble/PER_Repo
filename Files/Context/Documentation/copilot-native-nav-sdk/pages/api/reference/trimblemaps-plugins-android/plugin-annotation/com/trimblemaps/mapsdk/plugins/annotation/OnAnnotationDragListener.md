---
title: "Interface OnAnnotationDragListener<T extends Annotation>"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/com/trimblemaps/mapsdk/plugins/annotation/OnAnnotationDragListener.html"
fetched_at: "2026-11-03T23:40:16.069Z"
---

Package [com.trimblemaps.mapsdk.plugins.annotation](./package-summary.md)

# Interface OnAnnotationDragListener<T extends [Annotation](./Annotation.md "class in com.trimblemaps.mapsdk.plugins.annotation")\>

**Type Parameters:**

`T` - generic parameter extending from Annotation

**All Known Subinterfaces:**

`[OnCircleDragListener](./OnCircleDragListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")`, `[OnFillDragListener](./OnFillDragListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")`, `[OnLineDragListener](./OnLineDragListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")`, `[OnSymbolDragListener](./OnSymbolDragListener.md "interface in com.trimblemaps.mapsdk.plugins.annotation")`

* * *

public interface OnAnnotationDragListener<T extends [Annotation](./Annotation.md "class in com.trimblemaps.mapsdk.plugins.annotation")\>

Generic interface definition of a callback to be invoked when an annotation is being dragged.

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-summary)

    All MethodsInstance MethodsAbstract Methods

    Modifier and Type

    Method

    Description

    `void`

    `[onAnnotationDrag](#onAnnotationDrag\(T\))([T](./OnAnnotationDragListener.md "type parameter in OnAnnotationDragListener") annotation)`

    Called when an annotation dragging is in progress.

    `void`

    `[onAnnotationDragFinished](#onAnnotationDragFinished\(T\))([T](./OnAnnotationDragListener.md "type parameter in OnAnnotationDragListener") annotation)`

    Called when an annotation dragging has finished.

    `void`

    `[onAnnotationDragStarted](#onAnnotationDragStarted\(T\))([T](./OnAnnotationDragListener.md "type parameter in OnAnnotationDragListener") annotation)`

    Called when an annotation dragging has started.

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-detail)

    -   ### onAnnotationDragStarted [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#onAnnotationDragStarted\(com.trimblemaps.mapsdk.plugins.annotation.Annotation\))

        void onAnnotationDragStarted([T](./OnAnnotationDragListener.md "type parameter in OnAnnotationDragListener") annotation)

        Called when an annotation dragging has started.

        **Parameters:**

        `annotation` - the annotation

    -   ### onAnnotationDrag [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#onAnnotationDrag\(com.trimblemaps.mapsdk.plugins.annotation.Annotation\))

        void onAnnotationDrag([T](./OnAnnotationDragListener.md "type parameter in OnAnnotationDragListener") annotation)

        Called when an annotation dragging is in progress.

        **Parameters:**

        `annotation` - the annotation

    -   ### onAnnotationDragFinished [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#onAnnotationDragFinished\(com.trimblemaps.mapsdk.plugins.annotation.Annotation\))

        void onAnnotationDragFinished([T](./OnAnnotationDragListener.md "type parameter in OnAnnotationDragListener") annotation)

        Called when an annotation dragging has finished.

        **Parameters:**

        `annotation` - the annotation

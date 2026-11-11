---
title: "Annotation Interface Property.TEXT_WRITING_MODE"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/style/layers/Property.TEXT_WRITING_MODE.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:26.358Z"
---
Package [com.trimblemaps.mapsdk.style.layers](../package-summary/index.md)

# Annotation Interface Property.TEXT\_WRITING\_MODE

-   **Enclosing class:** [Property](../Property/index.md)

* * *

[@Retention](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/annotation/Retention.html "class or interface in java.lang.annotation")([SOURCE](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/annotation/RetentionPolicy.html#SOURCE "class or interface in java.lang.annotation")) public static @interface Property.TEXT\_WRITING\_MODE

The property allows control over a symbol's orientation. Note that the property values act as a hint, so that a symbol whose language doesn’t support the provided orientation will be laid out in its natural orientation. Example: English point symbol will be rendered horizontally even if array value contains single 'vertical' enum value. The order of elements in an array define priority order for the placement of an orientation variant.

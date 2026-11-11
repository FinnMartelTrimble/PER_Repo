---
title: "Class SymbolOptions"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/com/trimblemaps/mapsdk/plugins/annotation/SymbolOptions.html"
fetched_at: "2026-11-03T23:40:44.420Z"
---

Package [com.trimblemaps.mapsdk.plugins.annotation](./package-summary.md)

# Class SymbolOptions

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.plugins.annotation.Options](./Options.md "class in com.trimblemaps.mapsdk.plugins.annotation")<[Symbol](./Symbol.md "class in com.trimblemaps.mapsdk.plugins.annotation")\>

com.trimblemaps.mapsdk.plugins.annotation.SymbolOptions

* * *

public class SymbolOptions extends [Options](./Options.md "class in com.trimblemaps.mapsdk.plugins.annotation")<[Symbol](./Symbol.md "class in com.trimblemaps.mapsdk.plugins.annotation")\>

Builder class from which a symbol is created.

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[SymbolOptions](#%3Cinit%3E\(\))()`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `com.google.gson.JsonElement`

    `[getData](#getData\(\))()`

    Get the arbitrary json data of the annotation.

    `boolean`

    `[getDraggable](#getDraggable\(\))()`

    Returns whether this symbol is draggable, meaning it can be dragged across the screen when touched and moved.

    `com.trimblemaps.geojson.Point`

    `[getGeometry](#getGeometry\(\))()`

    Get the geometry of the symbol, which represents the location of the symbol on the map

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getIconAnchor](#getIconAnchor\(\))()`

    Get the current configured icon-anchor for the symbol

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getIconColor](#getIconColor\(\))()`

    Get the current configured icon-color for the symbol

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getIconHaloBlur](#getIconHaloBlur\(\))()`

    Get the current configured icon-halo-blur for the symbol

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getIconHaloColor](#getIconHaloColor\(\))()`

    Get the current configured icon-halo-color for the symbol

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getIconHaloWidth](#getIconHaloWidth\(\))()`

    Get the current configured icon-halo-width for the symbol

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getIconImage](#getIconImage\(\))()`

    Get the current configured icon-image for the symbol

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[]`

    `[getIconOffset](#getIconOffset\(\))()`

    Get the current configured icon-offset for the symbol

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getIconOpacity](#getIconOpacity\(\))()`

    Get the current configured icon-opacity for the symbol

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getIconRotate](#getIconRotate\(\))()`

    Get the current configured icon-rotate for the symbol

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getIconSize](#getIconSize\(\))()`

    Get the current configured icon-size for the symbol

    `com.trimblemaps.mapsdk.geometry.LatLng`

    `[getLatLng](#getLatLng\(\))()`

    Get the LatLng of the symbol, which represents the location of the symbol on the map

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getSymbolSortKey](#getSymbolSortKey\(\))()`

    Get the current configured symbol-sort-key for the symbol

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getTextAnchor](#getTextAnchor\(\))()`

    Get the current configured text-anchor for the symbol

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getTextColor](#getTextColor\(\))()`

    Get the current configured text-color for the symbol

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getTextField](#getTextField\(\))()`

    Get the current configured text-field for the symbol

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[]`

    `[getTextFont](#getTextFont\(\))()`

    Get the current configured text-font for the symbol

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getTextHaloBlur](#getTextHaloBlur\(\))()`

    Get the current configured text-halo-blur for the symbol

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getTextHaloColor](#getTextHaloColor\(\))()`

    Get the current configured text-halo-color for the symbol

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getTextHaloWidth](#getTextHaloWidth\(\))()`

    Get the current configured text-halo-width for the symbol

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getTextJustify](#getTextJustify\(\))()`

    Get the current configured text-justify for the symbol

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getTextLetterSpacing](#getTextLetterSpacing\(\))()`

    Get the current configured text-letter-spacing for the symbol

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getTextMaxWidth](#getTextMaxWidth\(\))()`

    Get the current configured text-max-width for the symbol

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[]`

    `[getTextOffset](#getTextOffset\(\))()`

    Get the current configured text-offset for the symbol

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getTextOpacity](#getTextOpacity\(\))()`

    Get the current configured text-opacity for the symbol

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getTextRadialOffset](#getTextRadialOffset\(\))()`

    Get the current configured text-radial-offset for the symbol

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getTextRotate](#getTextRotate\(\))()`

    Get the current configured text-rotate for the symbol

    `[Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")`

    `[getTextSize](#getTextSize\(\))()`

    Get the current configured text-size for the symbol

    `[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[getTextTransform](#getTextTransform\(\))()`

    Get the current configured text-transform for the symbol

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withData](#withData\(com.google.gson.JsonElement\))(com.google.gson.JsonElement jsonElement)`

    Set the arbitrary json data of the annotation.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withDraggable](#withDraggable\(boolean\))(boolean draggable)`

    Set whether this symbol should be draggable, meaning it can be dragged across the screen when touched and moved.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withGeometry](#withGeometry\(com.trimblemaps.geojson.Point\))(com.trimblemaps.geojson.Point geometry)`

    Set the geometry of the symbol, which represents the location of the symbol on the map

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withIconAnchor](#withIconAnchor\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") iconAnchor)`

    Set icon-anchor to initialise the symbol with.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withIconColor](#withIconColor\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") iconColor)`

    Set icon-color to initialise the symbol with.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withIconHaloBlur](#withIconHaloBlur\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") iconHaloBlur)`

    Set icon-halo-blur to initialise the symbol with.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withIconHaloColor](#withIconHaloColor\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") iconHaloColor)`

    Set icon-halo-color to initialise the symbol with.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withIconHaloWidth](#withIconHaloWidth\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") iconHaloWidth)`

    Set icon-halo-width to initialise the symbol with.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withIconImage](#withIconImage\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") iconImage)`

    Set icon-image to initialise the symbol with.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withIconOffset](#withIconOffset\(java.lang.Float%5B%5D\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[] iconOffset)`

    Set icon-offset to initialise the symbol with.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withIconOpacity](#withIconOpacity\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") iconOpacity)`

    Set icon-opacity to initialise the symbol with.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withIconRotate](#withIconRotate\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") iconRotate)`

    Set icon-rotate to initialise the symbol with.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withIconSize](#withIconSize\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") iconSize)`

    Set icon-size to initialise the symbol with.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withLatLng](#withLatLng\(com.trimblemaps.mapsdk.geometry.LatLng\))(com.trimblemaps.mapsdk.geometry.LatLng latLng)`

    Set the LatLng of the symbol, which represents the location of the symbol on the map

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withSymbolSortKey](#withSymbolSortKey\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") symbolSortKey)`

    Set symbol-sort-key to initialise the symbol with.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withTextAnchor](#withTextAnchor\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") textAnchor)`

    Set text-anchor to initialise the symbol with.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withTextColor](#withTextColor\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") textColor)`

    Set text-color to initialise the symbol with.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withTextField](#withTextField\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") textField)`

    Set text-field to initialise the symbol with.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withTextFont](#withTextFont\(java.lang.String%5B%5D\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[] textFont)`

    Set text-font to initialise the symbol with.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withTextHaloBlur](#withTextHaloBlur\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") textHaloBlur)`

    Set text-halo-blur to initialise the symbol with.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withTextHaloColor](#withTextHaloColor\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") textHaloColor)`

    Set text-halo-color to initialise the symbol with.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withTextHaloWidth](#withTextHaloWidth\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") textHaloWidth)`

    Set text-halo-width to initialise the symbol with.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withTextJustify](#withTextJustify\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") textJustify)`

    Set text-justify to initialise the symbol with.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withTextLetterSpacing](#withTextLetterSpacing\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") textLetterSpacing)`

    Set text-letter-spacing to initialise the symbol with.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withTextMaxWidth](#withTextMaxWidth\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") textMaxWidth)`

    Set text-max-width to initialise the symbol with.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withTextOffset](#withTextOffset\(java.lang.Float%5B%5D\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[] textOffset)`

    Set text-offset to initialise the symbol with.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withTextOpacity](#withTextOpacity\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") textOpacity)`

    Set text-opacity to initialise the symbol with.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withTextRadialOffset](#withTextRadialOffset\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") textRadialOffset)`

    Set text-radial-offset to initialise the symbol with.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withTextRotate](#withTextRotate\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") textRotate)`

    Set text-rotate to initialise the symbol with.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withTextSize](#withTextSize\(java.lang.Float\))([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") textSize)`

    Set text-size to initialise the symbol with.

    `[SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation")`

    `[withTextTransform](#withTextTransform\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") textTransform)`

    Set text-transform to initialise the symbol with.

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#constructor-detail)

    -   ### SymbolOptions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#\<init\>\(\))

        public SymbolOptions()

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#method-detail)

    -   ### withSymbolSortKey [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withSymbolSortKey\(java.lang.Float\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withSymbolSortKey([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") symbolSortKey)

        Set symbol-sort-key to initialise the symbol with.

        Sorts features in ascending order based on this value. Features with a higher sort key will appear above features with a lower sort key when they overlap. Features with a lower sort key will have priority over other features when doing placement.

        **Parameters:**

        `symbolSortKey` - the symbol-sort-key value

        **Returns:**

        this

    -   ### getSymbolSortKey [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getSymbolSortKey\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getSymbolSortKey()

        Get the current configured symbol-sort-key for the symbol

        Sorts features in ascending order based on this value. Features with a higher sort key will appear above features with a lower sort key when they overlap. Features with a lower sort key will have priority over other features when doing placement.

        **Returns:**

        symbolSortKey value

    -   ### withIconSize [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withIconSize\(java.lang.Float\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withIconSize([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") iconSize)

        Set icon-size to initialise the symbol with.

        Scales the original size of the icon by the provided factor. The new pixel size of the image will be the original pixel size multiplied by `PropertyFactory.iconSize(java.lang.Float)`. 1 is the original size; 3 triples the size of the image.

        **Parameters:**

        `iconSize` - the icon-size value

        **Returns:**

        this

    -   ### getIconSize [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getIconSize\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getIconSize()

        Get the current configured icon-size for the symbol

        Scales the original size of the icon by the provided factor. The new pixel size of the image will be the original pixel size multiplied by `PropertyFactory.iconSize(java.lang.Float)`. 1 is the original size; 3 triples the size of the image.

        **Returns:**

        iconSize value

    -   ### withIconImage [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withIconImage\(java.lang.String\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withIconImage([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") iconImage)

        Set icon-image to initialise the symbol with.

        Name of image in sprite to use for drawing an image background.

        **Parameters:**

        `iconImage` - the icon-image value

        **Returns:**

        this

    -   ### getIconImage [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getIconImage\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getIconImage()

        Get the current configured icon-image for the symbol

        Name of image in sprite to use for drawing an image background.

        **Returns:**

        iconImage value

    -   ### withIconRotate [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withIconRotate\(java.lang.Float\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withIconRotate([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") iconRotate)

        Set icon-rotate to initialise the symbol with.

        Rotates the icon clockwise.

        **Parameters:**

        `iconRotate` - the icon-rotate value

        **Returns:**

        this

    -   ### getIconRotate [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getIconRotate\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getIconRotate()

        Get the current configured icon-rotate for the symbol

        Rotates the icon clockwise.

        **Returns:**

        iconRotate value

    -   ### withIconOffset [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withIconOffset\(java.lang.Float[]\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withIconOffset([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")\[\] iconOffset)

        Set icon-offset to initialise the symbol with.

        Offset distance of icon from its anchor. Positive values indicate right and down, while negative values indicate left and up. Each component is multiplied by the value of `PropertyFactory.iconSize(java.lang.Float)` to obtain the final offset in density-independent pixels. When combined with `PropertyFactory.iconRotate(java.lang.Float)` the offset will be as if the rotated direction was up.

        **Parameters:**

        `iconOffset` - the icon-offset value

        **Returns:**

        this

    -   ### getIconOffset [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getIconOffset\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")\[\] getIconOffset()

        Get the current configured icon-offset for the symbol

        Offset distance of icon from its anchor. Positive values indicate right and down, while negative values indicate left and up. Each component is multiplied by the value of `PropertyFactory.iconSize(java.lang.Float)` to obtain the final offset in density-independent pixels. When combined with `PropertyFactory.iconRotate(java.lang.Float)` the offset will be as if the rotated direction was up.

        **Returns:**

        iconOffset value

    -   ### withIconAnchor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withIconAnchor\(java.lang.String\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withIconAnchor([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") iconAnchor)

        Set icon-anchor to initialise the symbol with.

        Part of the icon placed closest to the anchor.

        **Parameters:**

        `iconAnchor` - the icon-anchor value

        **Returns:**

        this

    -   ### getIconAnchor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getIconAnchor\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getIconAnchor()

        Get the current configured icon-anchor for the symbol

        Part of the icon placed closest to the anchor.

        **Returns:**

        iconAnchor value

    -   ### withTextField [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withTextField\(java.lang.String\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withTextField([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") textField)

        Set text-field to initialise the symbol with.

        Value to use for a text label. If a plain \`string\` is provided, it will be treated as a \`formatted\` with default/inherited formatting options.

        **Parameters:**

        `textField` - the text-field value

        **Returns:**

        this

    -   ### getTextField [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextField\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getTextField()

        Get the current configured text-field for the symbol

        Value to use for a text label. If a plain \`string\` is provided, it will be treated as a \`formatted\` with default/inherited formatting options.

        **Returns:**

        textField value

    -   ### withTextFont [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withTextFont\(java.lang.String[]\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withTextFont([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")\[\] textFont)

        Set text-font to initialise the symbol with.

        Font stack to use for displaying text.

        **Parameters:**

        `textFont` - the text-font value

        **Returns:**

        this

    -   ### getTextFont [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextFont\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")\[\] getTextFont()

        Get the current configured text-font for the symbol

        Font stack to use for displaying text.

        **Returns:**

        textFont value

    -   ### withTextSize [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withTextSize\(java.lang.Float\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withTextSize([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") textSize)

        Set text-size to initialise the symbol with.

        Font size.

        **Parameters:**

        `textSize` - the text-size value

        **Returns:**

        this

    -   ### getTextSize [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextSize\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getTextSize()

        Get the current configured text-size for the symbol

        Font size.

        **Returns:**

        textSize value

    -   ### withTextMaxWidth [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withTextMaxWidth\(java.lang.Float\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withTextMaxWidth([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") textMaxWidth)

        Set text-max-width to initialise the symbol with.

        The maximum line width for text wrapping.

        **Parameters:**

        `textMaxWidth` - the text-max-width value

        **Returns:**

        this

    -   ### getTextMaxWidth [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextMaxWidth\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getTextMaxWidth()

        Get the current configured text-max-width for the symbol

        The maximum line width for text wrapping.

        **Returns:**

        textMaxWidth value

    -   ### withTextLetterSpacing [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withTextLetterSpacing\(java.lang.Float\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withTextLetterSpacing([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") textLetterSpacing)

        Set text-letter-spacing to initialise the symbol with.

        Text tracking amount.

        **Parameters:**

        `textLetterSpacing` - the text-letter-spacing value

        **Returns:**

        this

    -   ### getTextLetterSpacing [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextLetterSpacing\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getTextLetterSpacing()

        Get the current configured text-letter-spacing for the symbol

        Text tracking amount.

        **Returns:**

        textLetterSpacing value

    -   ### withTextJustify [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withTextJustify\(java.lang.String\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withTextJustify([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") textJustify)

        Set text-justify to initialise the symbol with.

        Text justification options.

        **Parameters:**

        `textJustify` - the text-justify value

        **Returns:**

        this

    -   ### getTextJustify [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextJustify\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getTextJustify()

        Get the current configured text-justify for the symbol

        Text justification options.

        **Returns:**

        textJustify value

    -   ### withTextRadialOffset [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withTextRadialOffset\(java.lang.Float\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withTextRadialOffset([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") textRadialOffset)

        Set text-radial-offset to initialise the symbol with.

        Radial offset of text, in the direction of the symbol's anchor. Useful in combination with `PropertyFactory.textVariableAnchor(java.lang.String[])`, which doesn't support the two-dimensional `PropertyFactory.textOffset(java.lang.Float[])`.

        **Parameters:**

        `textRadialOffset` - the text-radial-offset value

        **Returns:**

        this

    -   ### getTextRadialOffset [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextRadialOffset\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getTextRadialOffset()

        Get the current configured text-radial-offset for the symbol

        Radial offset of text, in the direction of the symbol's anchor. Useful in combination with `PropertyFactory.textVariableAnchor(java.lang.String[])`, which doesn't support the two-dimensional `PropertyFactory.textOffset(java.lang.Float[])`.

        **Returns:**

        textRadialOffset value

    -   ### withTextAnchor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withTextAnchor\(java.lang.String\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withTextAnchor([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") textAnchor)

        Set text-anchor to initialise the symbol with.

        Part of the text placed closest to the anchor.

        **Parameters:**

        `textAnchor` - the text-anchor value

        **Returns:**

        this

    -   ### getTextAnchor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextAnchor\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getTextAnchor()

        Get the current configured text-anchor for the symbol

        Part of the text placed closest to the anchor.

        **Returns:**

        textAnchor value

    -   ### withTextRotate [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withTextRotate\(java.lang.Float\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withTextRotate([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") textRotate)

        Set text-rotate to initialise the symbol with.

        Rotates the text clockwise.

        **Parameters:**

        `textRotate` - the text-rotate value

        **Returns:**

        this

    -   ### getTextRotate [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextRotate\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getTextRotate()

        Get the current configured text-rotate for the symbol

        Rotates the text clockwise.

        **Returns:**

        textRotate value

    -   ### withTextTransform [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withTextTransform\(java.lang.String\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withTextTransform([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") textTransform)

        Set text-transform to initialise the symbol with.

        Specifies how to capitalize text, similar to the CSS `PropertyFactory.textTransform(java.lang.String)` property.

        **Parameters:**

        `textTransform` - the text-transform value

        **Returns:**

        this

    -   ### getTextTransform [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextTransform\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getTextTransform()

        Get the current configured text-transform for the symbol

        Specifies how to capitalize text, similar to the CSS `PropertyFactory.textTransform(java.lang.String)` property.

        **Returns:**

        textTransform value

    -   ### withTextOffset [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withTextOffset\(java.lang.Float[]\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withTextOffset([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")\[\] textOffset)

        Set text-offset to initialise the symbol with.

        Offset distance of text from its anchor. Positive values indicate right and down, while negative values indicate left and up.

        **Parameters:**

        `textOffset` - the text-offset value

        **Returns:**

        this

    -   ### getTextOffset [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextOffset\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")\[\] getTextOffset()

        Get the current configured text-offset for the symbol

        Offset distance of text from its anchor. Positive values indicate right and down, while negative values indicate left and up.

        **Returns:**

        textOffset value

    -   ### withIconOpacity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withIconOpacity\(java.lang.Float\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withIconOpacity([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") iconOpacity)

        Set icon-opacity to initialise the symbol with.

        The opacity at which the icon will be drawn.

        **Parameters:**

        `iconOpacity` - the icon-opacity value

        **Returns:**

        this

    -   ### getIconOpacity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getIconOpacity\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getIconOpacity()

        Get the current configured icon-opacity for the symbol

        The opacity at which the icon will be drawn.

        **Returns:**

        iconOpacity value

    -   ### withIconColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withIconColor\(java.lang.String\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withIconColor([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") iconColor)

        Set icon-color to initialise the symbol with.

        The color of the icon. This can only be used with sdf icons.

        **Parameters:**

        `iconColor` - the icon-color value

        **Returns:**

        this

    -   ### getIconColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getIconColor\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getIconColor()

        Get the current configured icon-color for the symbol

        The color of the icon. This can only be used with sdf icons.

        **Returns:**

        iconColor value

    -   ### withIconHaloColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withIconHaloColor\(java.lang.String\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withIconHaloColor([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") iconHaloColor)

        Set icon-halo-color to initialise the symbol with.

        The color of the icon's halo. Icon halos can only be used with SDF icons.

        **Parameters:**

        `iconHaloColor` - the icon-halo-color value

        **Returns:**

        this

    -   ### getIconHaloColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getIconHaloColor\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getIconHaloColor()

        Get the current configured icon-halo-color for the symbol

        The color of the icon's halo. Icon halos can only be used with SDF icons.

        **Returns:**

        iconHaloColor value

    -   ### withIconHaloWidth [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withIconHaloWidth\(java.lang.Float\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withIconHaloWidth([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") iconHaloWidth)

        Set icon-halo-width to initialise the symbol with.

        Distance of halo to the icon outline.

        **Parameters:**

        `iconHaloWidth` - the icon-halo-width value

        **Returns:**

        this

    -   ### getIconHaloWidth [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getIconHaloWidth\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getIconHaloWidth()

        Get the current configured icon-halo-width for the symbol

        Distance of halo to the icon outline.

        **Returns:**

        iconHaloWidth value

    -   ### withIconHaloBlur [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withIconHaloBlur\(java.lang.Float\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withIconHaloBlur([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") iconHaloBlur)

        Set icon-halo-blur to initialise the symbol with.

        Fade out the halo towards the outside.

        **Parameters:**

        `iconHaloBlur` - the icon-halo-blur value

        **Returns:**

        this

    -   ### getIconHaloBlur [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getIconHaloBlur\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getIconHaloBlur()

        Get the current configured icon-halo-blur for the symbol

        Fade out the halo towards the outside.

        **Returns:**

        iconHaloBlur value

    -   ### withTextOpacity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withTextOpacity\(java.lang.Float\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withTextOpacity([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") textOpacity)

        Set text-opacity to initialise the symbol with.

        The opacity at which the text will be drawn.

        **Parameters:**

        `textOpacity` - the text-opacity value

        **Returns:**

        this

    -   ### getTextOpacity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextOpacity\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getTextOpacity()

        Get the current configured text-opacity for the symbol

        The opacity at which the text will be drawn.

        **Returns:**

        textOpacity value

    -   ### withTextColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withTextColor\(java.lang.String\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withTextColor([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") textColor)

        Set text-color to initialise the symbol with.

        The color with which the text will be drawn.

        **Parameters:**

        `textColor` - the text-color value

        **Returns:**

        this

    -   ### getTextColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextColor\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getTextColor()

        Get the current configured text-color for the symbol

        The color with which the text will be drawn.

        **Returns:**

        textColor value

    -   ### withTextHaloColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withTextHaloColor\(java.lang.String\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withTextHaloColor([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") textHaloColor)

        Set text-halo-color to initialise the symbol with.

        The color of the text's halo, which helps it stand out from backgrounds.

        **Parameters:**

        `textHaloColor` - the text-halo-color value

        **Returns:**

        this

    -   ### getTextHaloColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextHaloColor\(\))

        public [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") getTextHaloColor()

        Get the current configured text-halo-color for the symbol

        The color of the text's halo, which helps it stand out from backgrounds.

        **Returns:**

        textHaloColor value

    -   ### withTextHaloWidth [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withTextHaloWidth\(java.lang.Float\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withTextHaloWidth([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") textHaloWidth)

        Set text-halo-width to initialise the symbol with.

        Distance of halo to the font outline. Max text halo width is 1/4 of the font-size.

        **Parameters:**

        `textHaloWidth` - the text-halo-width value

        **Returns:**

        this

    -   ### getTextHaloWidth [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextHaloWidth\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getTextHaloWidth()

        Get the current configured text-halo-width for the symbol

        Distance of halo to the font outline. Max text halo width is 1/4 of the font-size.

        **Returns:**

        textHaloWidth value

    -   ### withTextHaloBlur [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withTextHaloBlur\(java.lang.Float\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withTextHaloBlur([Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") textHaloBlur)

        Set text-halo-blur to initialise the symbol with.

        The halo's fadeout distance towards the outside.

        **Parameters:**

        `textHaloBlur` - the text-halo-blur value

        **Returns:**

        this

    -   ### getTextHaloBlur [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getTextHaloBlur\(\))

        public [Float](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Float.html "class or interface in java.lang") getTextHaloBlur()

        Get the current configured text-halo-blur for the symbol

        The halo's fadeout distance towards the outside.

        **Returns:**

        textHaloBlur value

    -   ### withLatLng [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withLatLng\(com.trimblemaps.mapsdk.geometry.LatLng\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withLatLng(com.trimblemaps.mapsdk.geometry.LatLng latLng)

        Set the LatLng of the symbol, which represents the location of the symbol on the map

        **Parameters:**

        `latLng` - the location of the symbol in a longitude and latitude pair

        **Returns:**

        this

    -   ### getLatLng [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getLatLng\(\))

        public com.trimblemaps.mapsdk.geometry.LatLng getLatLng()

        Get the LatLng of the symbol, which represents the location of the symbol on the map

        **Returns:**

        the location of the symbol in a longitude and latitude pair

    -   ### withGeometry [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withGeometry\(com.trimblemaps.geojson.Point\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withGeometry(com.trimblemaps.geojson.Point geometry)

        Set the geometry of the symbol, which represents the location of the symbol on the map

        **Parameters:**

        `geometry` - the location of the symbol

        **Returns:**

        this

    -   ### getGeometry [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getGeometry\(\))

        public com.trimblemaps.geojson.Point getGeometry()

        Get the geometry of the symbol, which represents the location of the symbol on the map

        **Returns:**

        the location of the symbol

    -   ### getDraggable [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getDraggable\(\))

        public boolean getDraggable()

        Returns whether this symbol is draggable, meaning it can be dragged across the screen when touched and moved.

        **Returns:**

        draggable when touched

    -   ### withDraggable [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withDraggable\(boolean\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withDraggable(boolean draggable)

        Set whether this symbol should be draggable, meaning it can be dragged across the screen when touched and moved.

        **Parameters:**

        `draggable` - should be draggable

    -   ### withData [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#withData\(com.google.gson.JsonElement\))

        public [SymbolOptions](./SymbolOptions.md "class in com.trimblemaps.mapsdk.plugins.annotation") withData(@Nullable com.google.gson.JsonElement jsonElement)

        Set the arbitrary json data of the annotation.

        **Parameters:**

        `jsonElement` - the arbitrary json element data

    -   ### getData [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-annotation/link.svg)](#getData\(\))

        @Nullable public com.google.gson.JsonElement getData()

        Get the arbitrary json data of the annotation.

        **Returns:**

        the arbitrary json object data if set, else null

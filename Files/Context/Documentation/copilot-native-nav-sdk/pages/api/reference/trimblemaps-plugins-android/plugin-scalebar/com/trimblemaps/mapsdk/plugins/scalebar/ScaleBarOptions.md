---
title: "Class ScaleBarOptions"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/com/trimblemaps/mapsdk/plugins/scalebar/ScaleBarOptions.html"
fetched_at: "2026-11-03T23:53:03.526Z"
---

Package [com.trimblemaps.mapsdk.plugins.scalebar](./package-summary.md)

# Class ScaleBarOptions

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.plugins.scalebar.ScaleBarOptions

* * *

public class ScaleBarOptions extends [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Builder class from which a scale bar is created.

-   ## Nested Class Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#nested-class-summary)

    Nested Classes

    Modifier and Type

    Class

    Description

    `static class`

    `[ScaleBarOptions.LocaleUnitResolver](./ScaleBarOptions.LocaleUnitResolver.md "class in com.trimblemaps.mapsdk.plugins.scalebar")`

    Helper class to determine the user measuring system.

-   ## Field Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#field-summary)

    Fields

    Modifier and Type

    Field

    Description

    `static final int`

    `[REFRESH_INTERVAL_DEFAULT](#REFRESH_INTERVAL_DEFAULT)`

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[ScaleBarOptions](#%3Cinit%3E\(android.content.Context\))(android.content.Context context)`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `[ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar")`

    `[setBarHeight](#setBarHeight\(float\))(float barHeight)`

    Set the height for blocks in scale bar.

    `[ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar")`

    `[setBarHeight](#setBarHeight\(int\))(int barHeight)`

    Set the height for blocks in scale bar.

    `[ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar")`

    `[setBorderWidth](#setBorderWidth\(float\))(float borderWidth)`

    Set the border width in scale bar.

    `[ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar")`

    `[setBorderWidth](#setBorderWidth\(int\))(int borderWidth)`

    Set the border width in scale bar.

    `[ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar")`

    `[setMarginLeft](#setMarginLeft\(float\))(float marginLeft)`

    Set the left margin between scale bar and mapView.

    `[ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar")`

    `[setMarginLeft](#setMarginLeft\(int\))(int marginLeft)`

    Set the left margin between scale bar and mapView.

    `[ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar")`

    `[setMarginTop](#setMarginTop\(float\))(float marginTop)`

    Set the margin between scale bar and the top of mapView.

    `[ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar")`

    `[setMarginTop](#setMarginTop\(int\))(int marginTop)`

    Set the margin between scale bar and the top of mapView.

    `[ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar")`

    `[setMaxWidthRatio](#setMaxWidthRatio\(float\))(float ratio)`

    Set the ratio of scale bar max width compared with MapView width.

    `[ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar")`

    `[setMetricUnit](#setMetricUnit\(boolean\))(boolean metricUnit)`

    Set whether to use metric unit or not.

    `[ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar")`

    `[setPrimaryColor](#setPrimaryColor\(int\))(int primaryColor)`

    Set the primary color of the scale bar, will be used to draw odd index blocks, default value is android.R.color.black.

    `[ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar")`

    `[setRefreshInterval](#setRefreshInterval\(int\))(int refreshInterval)`

    Set plugin's minimum refresh interval, default value is [`REFRESH_INTERVAL_DEFAULT`](#REFRESH_INTERVAL_DEFAULT).

    `[ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar")`

    `[setSecondaryColor](#setSecondaryColor\(int\))(int secondaryColor)`

    Set the secondary color of the scale bar, will be used to draw even index blocks, default value is android.R.color.white.

    `[ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar")`

    `[setShowTextBorder](#setShowTextBorder\(boolean\))(boolean showTextBorder)`

    Set whether to show the text border.

    `[ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar")`

    `[setTextBarMargin](#setTextBarMargin\(float\))(float textBarMargin)`

    Set the margin between text and blocks inside scale bar.

    `[ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar")`

    `[setTextBarMargin](#setTextBarMargin\(int\))(int textBarMargin)`

    Set the margin between text and blocks inside scale bar.

    `[ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar")`

    `[setTextBorderWidth](#setTextBorderWidth\(float\))(float textBorderWidth)`

    Set the border width for texts in scale bar.

    `[ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar")`

    `[setTextBorderWidth](#setTextBorderWidth\(int\))(int textBorderWidth)`

    Set the border width for texts in scale bar.

    `[ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar")`

    `[setTextColor](#setTextColor\(int\))(int textColor)`

    Set the text color on scale bar, default value is android.R.color.black.

    `[ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar")`

    `[setTextSize](#setTextSize\(float\))(float textSize)`

    Set the text size of scale bar.

    `[ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar")`

    `[setTextSize](#setTextSize\(int\))(int textSize)`

    Set the text size of scale bar.

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#field-detail)

    -   ### REFRESH\_INTERVAL\_DEFAULT [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#REFRESH_INTERVAL_DEFAULT)

        public static final int REFRESH\_INTERVAL\_DEFAULT

        **See Also:**

        -   [Constant Field Values](../../../../../constant-values.md#com.trimblemaps.mapsdk.plugins.scalebar.ScaleBarOptions.REFRESH_INTERVAL_DEFAULT)

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#constructor-detail)

    -   ### ScaleBarOptions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#\<init\>\(android.content.Context\))

        public ScaleBarOptions(@NonNull android.content.Context context)

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#method-detail)

    -   ### setRefreshInterval [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#setRefreshInterval\(int\))

        public [ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar") setRefreshInterval(int refreshInterval)

        Set plugin's minimum refresh interval, default value is [`REFRESH_INTERVAL_DEFAULT`](#REFRESH_INTERVAL_DEFAULT).

        **Parameters:**

        `refreshInterval` - the min refresh interval, in millisecond.

        **Returns:**

        this

    -   ### setTextColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#setTextColor\(int\))

        public [ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar") setTextColor(@ColorRes int textColor)

        Set the text color on scale bar, default value is android.R.color.black.

        **Parameters:**

        `textColor` - the text color on scale bar.

        **Returns:**

        this.

    -   ### setPrimaryColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#setPrimaryColor\(int\))

        public [ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar") setPrimaryColor(@ColorRes int primaryColor)

        Set the primary color of the scale bar, will be used to draw odd index blocks, default value is android.R.color.black.

        **Parameters:**

        `primaryColor` - the primary color of the scale bar.

        **Returns:**

        this.

    -   ### setSecondaryColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#setSecondaryColor\(int\))

        public [ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar") setSecondaryColor(@ColorRes int secondaryColor)

        Set the secondary color of the scale bar, will be used to draw even index blocks, default value is android.R.color.white.

        **Parameters:**

        `secondaryColor` - the secondaryColor color of the scale bar.

        **Returns:**

        this.

    -   ### setMarginTop [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#setMarginTop\(float\))

        public [ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar") setMarginTop(float marginTop)

        Set the margin between scale bar and the top of mapView.

        **Parameters:**

        `marginTop` - the margin between scale bar and the top of mapView, in pixel.

        **Returns:**

        this.

    -   ### setMarginTop [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#setMarginTop\(int\))

        public [ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar") setMarginTop(@DimenRes int marginTop)

        Set the margin between scale bar and the top of mapView.

        **Parameters:**

        `marginTop` - the margin between scale bar and the top of mapView, in dp.

        **Returns:**

        this.

    -   ### setBarHeight [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#setBarHeight\(float\))

        public [ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar") setBarHeight(float barHeight)

        Set the height for blocks in scale bar.

        **Parameters:**

        `barHeight` - the height for blocks in scale bar, in pixel.

        **Returns:**

        this.

    -   ### setBarHeight [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#setBarHeight\(int\))

        public [ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar") setBarHeight(@DimenRes int barHeight)

        Set the height for blocks in scale bar.

        **Parameters:**

        `barHeight` - the height for blocks in scale bar, in dp.

        **Returns:**

        this.

    -   ### setBorderWidth [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#setBorderWidth\(float\))

        public [ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar") setBorderWidth(float borderWidth)

        Set the border width in scale bar.

        **Parameters:**

        `borderWidth` - the border width in scale bar, in pixel.

        **Returns:**

        this.

    -   ### setBorderWidth [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#setBorderWidth\(int\))

        public [ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar") setBorderWidth(@DimenRes int borderWidth)

        Set the border width in scale bar.

        **Parameters:**

        `borderWidth` - the border width in scale bar, in dp.

        **Returns:**

        this.

    -   ### setTextBorderWidth [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#setTextBorderWidth\(int\))

        public [ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar") setTextBorderWidth(@DimenRes int textBorderWidth)

        Set the border width for texts in scale bar.

        **Parameters:**

        `textBorderWidth` - the border width for texts in scale bar, in dp.

        **Returns:**

        this.

    -   ### setTextBorderWidth [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#setTextBorderWidth\(float\))

        public [ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar") setTextBorderWidth(float textBorderWidth)

        Set the border width for texts in scale bar.

        **Parameters:**

        `textBorderWidth` - the border width for texts in scale bar, in pixel.

        **Returns:**

        this.

    -   ### setShowTextBorder [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#setShowTextBorder\(boolean\))

        public [ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar") setShowTextBorder(boolean showTextBorder)

        Set whether to show the text border.

        **Parameters:**

        `showTextBorder` - whether to show the text border or not.

        **Returns:**

        this.

    -   ### setTextSize [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#setTextSize\(float\))

        public [ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar") setTextSize(float textSize)

        Set the text size of scale bar.

        **Parameters:**

        `textSize` - the text size of scale bar, in pixel.

        **Returns:**

        this.

    -   ### setTextSize [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#setTextSize\(int\))

        public [ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar") setTextSize(@DimenRes int textSize)

        Set the text size of scale bar.

        **Parameters:**

        `textSize` - the text size of scale bar, in dp.

        **Returns:**

        this.

    -   ### setMetricUnit [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#setMetricUnit\(boolean\))

        public [ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar") setMetricUnit(boolean metricUnit)

        Set whether to use metric unit or not. The default value is depends on settings of device.

        **Parameters:**

        `metricUnit` - whether to use metric unit or not.

        **Returns:**

        this.

    -   ### setMarginLeft [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#setMarginLeft\(float\))

        public [ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar") setMarginLeft(float marginLeft)

        Set the left margin between scale bar and mapView.

        **Parameters:**

        `marginLeft` - the left margin between scale bar and mapView, in pixel.

        **Returns:**

        this.

    -   ### setMarginLeft [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#setMarginLeft\(int\))

        public [ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar") setMarginLeft(@DimenRes int marginLeft)

        Set the left margin between scale bar and mapView.

        **Parameters:**

        `marginLeft` - the left margin between scale bar and mapView, in dp.

        **Returns:**

        this.

    -   ### setTextBarMargin [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#setTextBarMargin\(float\))

        public [ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar") setTextBarMargin(float textBarMargin)

        Set the margin between text and blocks inside scale bar.

        **Parameters:**

        `textBarMargin` - the margin between text and blocks inside scale bar, in pixel.

        **Returns:**

        this.

    -   ### setTextBarMargin [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#setTextBarMargin\(int\))

        public [ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar") setTextBarMargin(@DimenRes int textBarMargin)

        Set the margin between text and blocks inside scale bar.

        **Parameters:**

        `textBarMargin` - the margin between text and blocks inside scale bar, in dp.

        **Returns:**

        this.

    -   ### setMaxWidthRatio [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#setMaxWidthRatio\(float\))

        public [ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar") setMaxWidthRatio(@FloatRange(from=0.10000000149011612,to=1.0) float ratio)

        Set the ratio of scale bar max width compared with MapView width.

        **Parameters:**

        `ratio` - the ratio scale bar will use, must be in the range from 0.1f to 1.0f.

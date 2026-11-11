---
title: "Class ScaleBarPlugin"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/com/trimblemaps/mapsdk/plugins/scalebar/ScaleBarPlugin.html"
fetched_at: "2026-11-03T23:53:05.609Z"
---

Package [com.trimblemaps.mapsdk.plugins.scalebar](./package-summary.md)

# Class ScaleBarPlugin

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.plugins.scalebar.ScaleBarPlugin

* * *

public class ScaleBarPlugin extends [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Plugin class that shows a scale bar on MapView and changes the scale corresponding to the MapView's scale.

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[ScaleBarPlugin](#%3Cinit%3E\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))(com.trimblemaps.mapsdk.maps.MapView mapView, com.trimblemaps.mapsdk.maps.TrimbleMapsMap map)`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `[ScaleBarWidget](./ScaleBarWidget.md "class in com.trimblemaps.mapsdk.plugins.scalebar")`

    `[create](#create\(com.trimblemaps.mapsdk.plugins.scalebar.ScaleBarOptions\))([ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar") option)`

    Create a scale bar widget on mapView.

    `boolean`

    `[isEnabled](#isEnabled\(\))()`

    Returns true if the scale plugin is currently enabled and visible.

    `void`

    `[setEnabled](#setEnabled\(boolean\))(boolean enabled)`

    Toggles the scale plugin state.

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#constructor-detail)

    -   ### ScaleBarPlugin [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#\<init\>\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))

        public ScaleBarPlugin(@NonNull com.trimblemaps.mapsdk.maps.MapView mapView, @NonNull com.trimblemaps.mapsdk.maps.TrimbleMapsMap map)

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#method-detail)

    -   ### create [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#create\(com.trimblemaps.mapsdk.plugins.scalebar.ScaleBarOptions\))

        public [ScaleBarWidget](./ScaleBarWidget.md "class in com.trimblemaps.mapsdk.plugins.scalebar") create(@NonNull [ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar") option)

        Create a scale bar widget on mapView.

        **Parameters:**

        `option` - The scale bar widget options that used to build scale bar widget.

        **Returns:**

        The created ScaleBarWidget instance.

    -   ### isEnabled [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#isEnabled\(\))

        public boolean isEnabled()

        Returns true if the scale plugin is currently enabled and visible.

        **Returns:**

        true if enabled, false otherwise

    -   ### setEnabled [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#setEnabled\(boolean\))

        @UiThread public void setEnabled(boolean enabled)

        Toggles the scale plugin state.

        If the scale plugin wasn enabled, a `TrimbleMapsMap.OnCameraMoveListener` will be added to the `MapView` to listen to scale change events to update the state of this plugin. If the plugin was disabled the `TrimbleMapsMap.OnCameraMoveListener` will be removed from the map.

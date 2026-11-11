---
title: "Class MarkerView"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-markerview/com/trimblemaps/mapsdk/plugins/markerview/MarkerView.html"
fetched_at: "2026-11-03T23:40:50.747Z"
---

Package [com.trimblemaps.mapsdk.plugins.markerview](./package-summary.md)

# Class MarkerView

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.plugins.markerview.MarkerView

* * *

public class MarkerView extends [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

MarkerView class wraps a latitude-longitude pair with a Android SDK View.

It can be used in conjunction with [`MarkerViewManager`](./MarkerViewManager.md "class in com.trimblemaps.mapsdk.plugins.markerview") to synchronise the Android SDK View on top of map at the latitude-longitude pair.

-   ## Nested Class Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-markerview/link.svg)](#nested-class-summary)

    Nested Classes

    Modifier and Type

    Class

    Description

    `static interface`

    `[MarkerView.OnPositionUpdateListener](./MarkerView.OnPositionUpdateListener.md "interface in com.trimblemaps.mapsdk.plugins.markerview")`

    Callback definition that is invoked when position placement of a MarkerView is calculated.

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-markerview/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[MarkerView](#%3Cinit%3E\(com.trimblemaps.mapsdk.geometry.LatLng,android.view.View\))(com.trimblemaps.mapsdk.geometry.LatLng latLng, android.view.View view)`

    Create a MarkerView

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-markerview/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `void`

    `[setLatLng](#setLatLng\(com.trimblemaps.mapsdk.geometry.LatLng\))(com.trimblemaps.mapsdk.geometry.LatLng latLng)`

    Update the location of the MarkerView on the map.

    `void`

    `[setOnPositionUpdateListener](#setOnPositionUpdateListener\(com.trimblemaps.mapsdk.plugins.markerview.MarkerView.OnPositionUpdateListener\))([MarkerView.OnPositionUpdateListener](./MarkerView.OnPositionUpdateListener.md "interface in com.trimblemaps.mapsdk.plugins.markerview") onPositionUpdateListener)`

    Set a callback to be invoked when position placement is calculated.

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-markerview/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-markerview/link.svg)](#constructor-detail)

    -   ### MarkerView [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-markerview/link.svg)](#\<init\>\(com.trimblemaps.mapsdk.geometry.LatLng,android.view.View\))

        public MarkerView(@NonNull com.trimblemaps.mapsdk.geometry.LatLng latLng, @NonNull android.view.View view)

        Create a MarkerView

        **Parameters:**

        `latLng` - latitude-longitude pair

        `view` - an Android SDK View

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-markerview/link.svg)](#method-detail)

    -   ### setLatLng [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-markerview/link.svg)](#setLatLng\(com.trimblemaps.mapsdk.geometry.LatLng\))

        public void setLatLng(@NonNull com.trimblemaps.mapsdk.geometry.LatLng latLng)

        Update the location of the MarkerView on the map.

        Provided as a latitude-longitude pair.

        **Parameters:**

        `latLng` - latitude-longitude pair

    -   ### setOnPositionUpdateListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-markerview/link.svg)](#setOnPositionUpdateListener\(com.trimblemaps.mapsdk.plugins.markerview.MarkerView.OnPositionUpdateListener\))

        public void setOnPositionUpdateListener([MarkerView.OnPositionUpdateListener](./MarkerView.OnPositionUpdateListener.md "interface in com.trimblemaps.mapsdk.plugins.markerview") onPositionUpdateListener)

        Set a callback to be invoked when position placement is calculated.

        Can be used to offset a MarkerView on screen.

        **Parameters:**

        `onPositionUpdateListener` - callback to be invoked when position placement is calculated

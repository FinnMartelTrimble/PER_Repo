---
title: "Class MarkerViewManager"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-markerview/com/trimblemaps/mapsdk/plugins/markerview/MarkerViewManager.html"
fetched_at: "2026-11-03T23:40:53.037Z"
---

Package [com.trimblemaps.mapsdk.plugins.markerview](./package-summary.md)

# Class MarkerViewManager

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.plugins.markerview.MarkerViewManager

**All Implemented Interfaces:**

`com.trimblemaps.mapsdk.maps.MapView.OnCameraDidChangeListener`

* * *

public class MarkerViewManager extends [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") implements com.trimblemaps.mapsdk.maps.MapView.OnCameraDidChangeListener

Class responsible for synchronising views at a LatLng on top of a Map.

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-markerview/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[MarkerViewManager](#%3Cinit%3E\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))(com.trimblemaps.mapsdk.maps.MapView mapView, com.trimblemaps.mapsdk.maps.TrimbleMapsMap map)`

    Create a MarkerViewManager.

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-markerview/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `void`

    `[addMarker](#addMarker\(com.trimblemaps.mapsdk.plugins.markerview.MarkerView\))([MarkerView](./MarkerView.md "class in com.trimblemaps.mapsdk.plugins.markerview") markerView)`

    Add a MarkerView to the map using MarkerView and LatLng.

    `void`

    `[onCameraDidChange](#onCameraDidChange\(boolean\))(boolean animated)`

    `void`

    `[onDestroy](#onDestroy\(\))()`

    Destroys the MarkerViewManager.

    `void`

    `[removeMarker](#removeMarker\(com.trimblemaps.mapsdk.plugins.markerview.MarkerView\))([MarkerView](./MarkerView.md "class in com.trimblemaps.mapsdk.plugins.markerview") markerView)`

    Remove an existing markerView from the map.

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-markerview/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-markerview/link.svg)](#constructor-detail)

    -   ### MarkerViewManager [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-markerview/link.svg)](#\<init\>\(com.trimblemaps.mapsdk.maps.MapView,com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))

        public MarkerViewManager(com.trimblemaps.mapsdk.maps.MapView mapView, com.trimblemaps.mapsdk.maps.TrimbleMapsMap map)

        Create a MarkerViewManager.

        **Parameters:**

        `mapView` - the MapView used to synchronise views on

        `map` - the TrimbleMapsMap to synchronise views with

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-markerview/link.svg)](#method-detail)

    -   ### onDestroy [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-markerview/link.svg)](#onDestroy\(\))

        @UiThread public void onDestroy()

        Destroys the MarkerViewManager.

        Should be called before MapView#onDestroy

    -   ### addMarker [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-markerview/link.svg)](#addMarker\(com.trimblemaps.mapsdk.plugins.markerview.MarkerView\))

        @UiThread public void addMarker(@NonNull [MarkerView](./MarkerView.md "class in com.trimblemaps.mapsdk.plugins.markerview") markerView)

        Add a MarkerView to the map using MarkerView and LatLng.

        **Parameters:**

        `markerView` - the markerView to synchronise on the map

    -   ### removeMarker [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-markerview/link.svg)](#removeMarker\(com.trimblemaps.mapsdk.plugins.markerview.MarkerView\))

        @UiThread public void removeMarker(@NonNull [MarkerView](./MarkerView.md "class in com.trimblemaps.mapsdk.plugins.markerview") markerView)

        Remove an existing markerView from the map.

        **Parameters:**

        `markerView` - the markerView to be removed from the map

    -   ### onCameraDidChange [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-markerview/link.svg)](#onCameraDidChange\(boolean\))

        public void onCameraDidChange(boolean animated)

        **Specified by:**

        `onCameraDidChange` in interface `com.trimblemaps.mapsdk.maps.MapView.OnCameraDidChangeListener`

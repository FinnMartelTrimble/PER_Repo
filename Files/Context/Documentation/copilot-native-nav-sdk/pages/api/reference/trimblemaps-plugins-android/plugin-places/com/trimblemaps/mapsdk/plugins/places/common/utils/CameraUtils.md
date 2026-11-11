---
title: "Class CameraUtils"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/com/trimblemaps/mapsdk/plugins/places/common/utils/CameraUtils.html"
fetched_at: "2026-11-04T00:02:00.788Z"
---

Package [com.trimblemaps.mapsdk.plugins.places.common.utils](./package-summary.md)

# Class CameraUtils

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.plugins.places.common.utils.CameraUtils

* * *

public class CameraUtils extends [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-summary)

    All MethodsStatic MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `static com.trimblemaps.mapsdk.camera.CameraUpdate`

    `[frameLocationOrPolygon](#frameLocationOrPolygon\(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation,java.util.List\))(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation location, [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Point> polygon)`

    `static com.trimblemaps.mapsdk.camera.CameraUpdate`

    `[framePois](#framePois\(com.trimblemaps.geojson.FeatureCollection,com.trimblemaps.mapsdk.geometry.LatLng,int,int,int,int\))(com.trimblemaps.geojson.FeatureCollection featureCollection, com.trimblemaps.mapsdk.geometry.LatLng currentLocation, int paddingLeft, int paddingTop, int paddingRight, int paddingBottom)`

    Return a CameraUpdate that frames the map around a set of map features, including the current location

    `static double`

    `[getLongestSpan](#getLongestSpan\(double,double\))(double latSpan, double lngSpan)`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-detail)

    -   ### framePois [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#framePois\(com.trimblemaps.geojson.FeatureCollection,com.trimblemaps.mapsdk.geometry.LatLng,int,int,int,int\))

        public static com.trimblemaps.mapsdk.camera.CameraUpdate framePois(com.trimblemaps.geojson.FeatureCollection featureCollection, com.trimblemaps.mapsdk.geometry.LatLng currentLocation, int paddingLeft, int paddingTop, int paddingRight, int paddingBottom)

        Return a CameraUpdate that frames the map around a set of map features, including the current location

        **Parameters:**

        `featureCollection` - features

        `currentLocation` - current location

        `paddingLeft` - additional left padding

        `paddingTop` - additional top padding

        `paddingRight` - additional right padding

        `paddingBottom` - additional bottom padding

        **Returns:**

        camera update

    -   ### getLongestSpan [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#getLongestSpan\(double,double\))

        public static double getLongestSpan(double latSpan, double lngSpan)

    -   ### frameLocationOrPolygon [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#frameLocationOrPolygon\(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation,java.util.List\))

        public static com.trimblemaps.mapsdk.camera.CameraUpdate frameLocationOrPolygon(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation location, [List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<com.trimblemaps.geojson.Point> polygon)

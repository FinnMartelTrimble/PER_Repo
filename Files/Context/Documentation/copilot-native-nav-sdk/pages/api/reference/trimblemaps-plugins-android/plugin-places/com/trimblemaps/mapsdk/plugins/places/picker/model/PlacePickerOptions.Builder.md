---
title: "Class PlacePickerOptions.Builder"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/com/trimblemaps/mapsdk/plugins/places/picker/model/PlacePickerOptions.Builder.html"
fetched_at: "2026-11-04T00:02:36.736Z"
---

Package [com.trimblemaps.mapsdk.plugins.places.picker.model](./package-summary.md)

# Class PlacePickerOptions.Builder

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.plugins.places.picker.model.PlacePickerOptions.Builder

**Enclosing class:**

`[PlacePickerOptions](./PlacePickerOptions.md "class in com.trimblemaps.mapsdk.plugins.places.picker.model")`

* * *

public abstract static class PlacePickerOptions.Builder extends [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[Builder](#%3Cinit%3E\(\))()`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-summary)

    All MethodsInstance MethodsAbstract Methods

    Modifier and Type

    Method

    Description

    `abstract [PlacePickerOptions](./PlacePickerOptions.md "class in com.trimblemaps.mapsdk.plugins.places.picker.model")`

    `[build](#build\(\))()`

    `abstract [PlacePickerOptions.Builder](./PlacePickerOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.picker.model")`

    `[includeDeviceLocationButton](#includeDeviceLocationButton\(boolean\))(boolean includeDeviceLocationButton)`

    Determine whether an Android-system Floating Action Button is included in the PlacePickerActivity UI.

    `abstract [PlacePickerOptions.Builder](./PlacePickerOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.picker.model")`

    `[includeReverseGeocode](#includeReverseGeocode\(boolean\))(boolean includeReverseGeocode)`

    Determine whether to include a bottom sheet in the PlacePickerActivity to display geocoding information associated with coordinates at the center of the map.

    `abstract [PlacePickerOptions.Builder](./PlacePickerOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.picker.model")`

    `[language](#language\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") language)`

    `abstract [PlacePickerOptions.Builder](./PlacePickerOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.picker.model")`

    `[startingBounds](#startingBounds\(com.trimblemaps.mapsdk.geometry.LatLngBounds\))(com.trimblemaps.mapsdk.geometry.LatLngBounds bounds)`

    `abstract [PlacePickerOptions.Builder](./PlacePickerOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.picker.model")`

    `[statingCameraPosition](#statingCameraPosition\(com.trimblemaps.mapsdk.camera.CameraPosition\))(com.trimblemaps.mapsdk.camera.CameraPosition cameraPosition)`

    `abstract [PlacePickerOptions.Builder](./PlacePickerOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.picker.model")`

    `[toolbarColor](#toolbarColor\(java.lang.Integer\))([Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") toolbarColor)`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-detail)

    -   ### Builder [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#\<init\>\(\))

        public Builder()

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-detail)

    -   ### toolbarColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#toolbarColor\(java.lang.Integer\))

        public abstract [PlacePickerOptions.Builder](./PlacePickerOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.picker.model") toolbarColor(@ColorInt [Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") toolbarColor)

    -   ### language [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#language\(java.lang.String\))

        public abstract [PlacePickerOptions.Builder](./PlacePickerOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.picker.model") language([String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") language)

    -   ### startingBounds [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#startingBounds\(com.trimblemaps.mapsdk.geometry.LatLngBounds\))

        public abstract [PlacePickerOptions.Builder](./PlacePickerOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.picker.model") startingBounds(@NonNull com.trimblemaps.mapsdk.geometry.LatLngBounds bounds)

    -   ### statingCameraPosition [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#statingCameraPosition\(com.trimblemaps.mapsdk.camera.CameraPosition\))

        public abstract [PlacePickerOptions.Builder](./PlacePickerOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.picker.model") statingCameraPosition(@NonNull com.trimblemaps.mapsdk.camera.CameraPosition cameraPosition)

    -   ### includeReverseGeocode [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#includeReverseGeocode\(boolean\))

        public abstract [PlacePickerOptions.Builder](./PlacePickerOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.picker.model") includeReverseGeocode(boolean includeReverseGeocode)

        Determine whether to include a bottom sheet in the PlacePickerActivity to display geocoding information associated with coordinates at the center of the map. A new geocoding call is made every time the map is moved when true is passed through includeReverseGeocode().

        **Parameters:**

        `includeReverseGeocode` - whether or not to make a reverse geocoding call to retrieve and display information associated with the picked location's coordinates. Defaults to true.

        **Returns:**

        this builder instance for chaining options together

    -   ### includeDeviceLocationButton [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#includeDeviceLocationButton\(boolean\))

        public abstract [PlacePickerOptions.Builder](./PlacePickerOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.picker.model") includeDeviceLocationButton(boolean includeDeviceLocationButton)

        Determine whether an Android-system Floating Action Button is included in the PlacePickerActivity UI. Clicking on this Floating Action Button will move the map camera to the device's location. False is the default if this method isn't used in building the PlacePickerOptions object.

        **Parameters:**

        `includeDeviceLocationButton` -

        **Returns:**

        this builder instance for chaining options together

    -   ### build [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#build\(\))

        public abstract [PlacePickerOptions](./PlacePickerOptions.md "class in com.trimblemaps.mapsdk.plugins.places.picker.model") build()

---
title: "Class PlacePickerOptions"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/com/trimblemaps/mapsdk/plugins/places/picker/model/PlacePickerOptions.html"
fetched_at: "2026-11-04T00:02:34.253Z"
---

Package [com.trimblemaps.mapsdk.plugins.places.picker.model](./package-summary.md)

# Class PlacePickerOptions

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.plugins.places.picker.model.PlacePickerOptions

**All Implemented Interfaces:**

`android.os.Parcelable`, `[BasePlaceOptions](../../common/model/BasePlaceOptions.md "interface in com.trimblemaps.mapsdk.plugins.places.common.model")`

* * *

public abstract class PlacePickerOptions extends [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") implements [BasePlaceOptions](../../common/model/BasePlaceOptions.md "interface in com.trimblemaps.mapsdk.plugins.places.common.model"), android.os.Parcelable

-   ## Nested Class Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#nested-class-summary)

    Nested Classes

    Modifier and Type

    Class

    Description

    `static class`

    `[PlacePickerOptions.Builder](./PlacePickerOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.picker.model")`

    ## Nested classes/interfaces inherited from interface android.os.Parcelable [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#nested-classes-inherited-from-class-android.os.Parcelable)

    `android.os.Parcelable.ClassLoaderCreator<T>, android.os.Parcelable.Creator<T>`

-   ## Field Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#field-summary)

    ### Fields inherited from interface android.os.Parcelable [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#fields-inherited-from-class-android.os.Parcelable)

    `CONTENTS_FILE_DESCRIPTOR, PARCELABLE_WRITE_RETURN_VALUE`

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[PlacePickerOptions](#%3Cinit%3E\(\))()`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-summary)

    All MethodsStatic MethodsInstance MethodsAbstract MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `static [PlacePickerOptions.Builder](./PlacePickerOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.picker.model")`

    `[builder](#builder\(\))()`

    `abstract boolean`

    `[includeDeviceLocationButton](#includeDeviceLocationButton\(\))()`

    `abstract boolean`

    `[includeReverseGeocode](#includeReverseGeocode\(\))()`

    `abstract [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")`

    `[language](#language\(\))()`

    `abstract com.trimblemaps.mapsdk.geometry.LatLngBounds`

    `[startingBounds](#startingBounds\(\))()`

    `abstract com.trimblemaps.mapsdk.camera.CameraPosition`

    `[statingCameraPosition](#statingCameraPosition\(\))()`

    `abstract [Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang")`

    `[toolbarColor](#toolbarColor\(\))()`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

    ### Methods inherited from interface android.os.Parcelable [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-android.os.Parcelable)

    `describeContents, writeToParcel`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-detail)

    -   ### PlacePickerOptions [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#\<init\>\(\))

        public PlacePickerOptions()

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-detail)

    -   ### language [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#language\(\))

        @Nullable public abstract [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang") language()

        **Specified by:**

        `[language](../../common/model/BasePlaceOptions.md#language\(\))` in interface `[BasePlaceOptions](../../common/model/BasePlaceOptions.md "interface in com.trimblemaps.mapsdk.plugins.places.common.model")`

    -   ### startingBounds [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#startingBounds\(\))

        @Nullable public abstract com.trimblemaps.mapsdk.geometry.LatLngBounds startingBounds()

    -   ### toolbarColor [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#toolbarColor\(\))

        @Nullable public abstract [Integer](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Integer.html "class or interface in java.lang") toolbarColor()

        **Specified by:**

        `[toolbarColor](../../common/model/BasePlaceOptions.md#toolbarColor\(\))` in interface `[BasePlaceOptions](../../common/model/BasePlaceOptions.md "interface in com.trimblemaps.mapsdk.plugins.places.common.model")`

    -   ### statingCameraPosition [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#statingCameraPosition\(\))

        @Nullable public abstract com.trimblemaps.mapsdk.camera.CameraPosition statingCameraPosition()

    -   ### includeReverseGeocode [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#includeReverseGeocode\(\))

        public abstract boolean includeReverseGeocode()

    -   ### includeDeviceLocationButton [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#includeDeviceLocationButton\(\))

        public abstract boolean includeDeviceLocationButton()

    -   ### builder [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#builder\(\))

        public static [PlacePickerOptions.Builder](./PlacePickerOptions.Builder.md "class in com.trimblemaps.mapsdk.plugins.places.picker.model") builder()

---
title: "Class ScaleBarOptions.LocaleUnitResolver"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/com/trimblemaps/mapsdk/plugins/scalebar/ScaleBarOptions.LocaleUnitResolver.html"
fetched_at: "2026-11-03T23:53:04.025Z"
---

Package [com.trimblemaps.mapsdk.plugins.scalebar](./package-summary.md)

# Class ScaleBarOptions.LocaleUnitResolver

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.plugins.scalebar.ScaleBarOptions.LocaleUnitResolver

**Enclosing class:**

`[ScaleBarOptions](./ScaleBarOptions.md "class in com.trimblemaps.mapsdk.plugins.scalebar")`

* * *

@VisibleForTesting public static class ScaleBarOptions.LocaleUnitResolver extends [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Helper class to determine the user measuring system.

Currently supports differentiating between metric vs imperial system.

Depends on [`Locale.getDefault()`](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Locale.html#getDefault\(\) "class or interface in java.util") which returns the locale used at application startup.

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[LocaleUnitResolver](#%3Cinit%3E\(\))()`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#method-summary)

    All MethodsStatic MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `static boolean`

    `[isMetricSystem](#isMetricSystem\(\))()`

    Returns true if the user is in a country using the metric system.

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#constructor-detail)

    -   ### LocaleUnitResolver [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#\<init\>\(\))

        public LocaleUnitResolver()

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#method-detail)

    -   ### isMetricSystem [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-scalebar/link.svg)](#isMetricSystem\(\))

        public static boolean isMetricSystem()

        Returns true if the user is in a country using the metric system.

        **Returns:**

        true if user country is using metric, false if imperial

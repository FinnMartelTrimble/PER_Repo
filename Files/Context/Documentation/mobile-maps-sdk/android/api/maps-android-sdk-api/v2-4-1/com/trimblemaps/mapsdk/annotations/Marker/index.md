---
title: "Class Marker"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/annotations/Marker.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:43:58.471Z"
---
Package [com.trimblemaps.mapsdk.annotations](../package-summary/index.md)

# Class Marker

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.annotations.Annotation](../Annotation/index.md)

com.trimblemaps.mapsdk.annotations.Marker

-   **All Implemented Interfaces:** `[Comparable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Comparable.html "class or interface in java.lang")<[Annotation](../Annotation/index.md)>`

* * *

[@Deprecated](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Deprecated.html "class or interface in java.lang") public class Marker extends [Annotation](../Annotation/index.md)

Deprecated.

Use TrimbleMaps Annotation Plugin instead

Marker is an annotation that shows an icon image at a geographical location. The default marker uses a provided icon. This icon can be customized using [`IconFactory`](../IconFactory/index.md) to generate an [`Icon`](../Icon/index.md) using a provided image. Markers are added to the map by first giving a `LatLng` and using [`TrimbleMapsMap.addMarker(MarkerOptions)`](../../maps/TrimbleMapsMap/index.md#addMarker\(com.trimblemaps.mapsdk.annotations.BaseMarkerOptions\)). The marker icon will be centered at this position so it is common to add padding to the icon image before usage.

Markers are designed to be interactive. They receive click events by default, and are often used with event listeners to bring up info windows. An [`InfoWindow`](../InfoWindow/index.md) is displayed by default when either a title or snippet is provided.

-   ## Field Summary

    ### Fields inherited from class com.trimblemaps.mapsdk.annotations.[Annotation](../Annotation/index.md)

    `[mapView](../Annotation/index.md#mapView), [trimbleMapsMap](../Annotation/index.md#trimbleMapsMap)`

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[Marker](./index.md#%3Cinit%3E\(com.trimblemaps.mapsdk.annotations.BaseMarkerOptions\))([BaseMarkerOptions](../BaseMarkerOptions/index.md) baseMarkerOptions)` |
    Deprecated.

    Creates a instance of [`Marker`](./index.md) using the builder of Marker.

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `[Icon](../Icon/index.md)` | `[getIcon](./index.md#getIcon\(\))()` |
    Deprecated.

    Gets the [`Icon`](../Icon/index.md) currently used for the marker.

     |
    | `[InfoWindow](../InfoWindow/index.md)` | `[getInfoWindow](./index.md#getInfoWindow\(\))()` |

    Deprecated.

    Gets the [`InfoWindow`](../InfoWindow/index.md) the marker is using.

     |
    | `com.trimblemaps.mapsdk.geometry.LatLng` | `[getPosition](./index.md#getPosition\(\))()` |

    Deprecated.

    Returns the position of the marker.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getSnippet](./index.md#getSnippet\(\))()` |

    Deprecated.

    Gets the snippet of the marker.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getTitle](./index.md#getTitle\(\))()` |

    Deprecated.

    Gets the snippet of the marker.

     |
    | `void` | `[hideInfoWindow](./index.md#hideInfoWindow\(\))()` |

    Deprecated.

    Do not use this method, used internally by the SDK.

     |
    | `boolean` | `[isInfoWindowShown](./index.md#isInfoWindowShown\(\))()` |

    Deprecated.

    Do not use this method, used internally by the SDK.

     |
    | `void` | `[setIcon](./index.md#setIcon\(com.trimblemaps.mapsdk.annotations.Icon\))([Icon](../Icon/index.md) icon)` |

    Deprecated.

    Sets the icon of the marker.

     |
    | `void` | `[setPosition](./index.md#setPosition\(com.trimblemaps.mapsdk.geometry.LatLng\))(com.trimblemaps.mapsdk.geometry.LatLng position)` |

    Deprecated.

    Sets the location of the marker.

     |
    | `void` | `[setRightOffsetPixels](./index.md#setRightOffsetPixels\(int\))(int rightOffsetPixels)` |

    Deprecated.

    Do not use this method, used internally by the SDK.

     |
    | `void` | `[setSnippet](./index.md#setSnippet\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") snippet)` |

    Deprecated.

    Sets the snippet of the marker.

     |
    | `void` | `[setTitle](./index.md#setTitle\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") title)` |

    Deprecated.

    Sets the title of the marker.

     |
    | `void` | `[setTopOffsetPixels](./index.md#setTopOffsetPixels\(int\))(int topOffsetPixels)` |

    Deprecated.

    Do not use this method, used internally by the SDK.

     |
    | `[InfoWindow](../InfoWindow/index.md)` | `[showInfoWindow](./index.md#showInfoWindow\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap,com.trimblemaps.mapsdk.maps.MapView\))([TrimbleMapsMap](../../maps/TrimbleMapsMap/index.md) trimbleMapsMap, [MapView](../../maps/MapView/index.md) mapView)` |

    Deprecated.

    Do not use this method, used internally by the SDK.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[toString](./index.md#toString\(\))()` |

    Deprecated.

    Returns a String with the marker position.

     |

    ### Methods inherited from class com.trimblemaps.mapsdk.annotations.[Annotation](../Annotation/index.md)

    `[compareTo](../Annotation/index.md#compareTo\(com.trimblemaps.mapsdk.annotations.Annotation\)), [equals](../Annotation/index.md#equals\(java.lang.Object\)), [getId](../Annotation/index.md#getId\(\)), [getMapView](../Annotation/index.md#getMapView\(\)), [getTrimbleMapsMap](../Annotation/index.md#getTrimbleMapsMap\(\)), [hashCode](../Annotation/index.md#hashCode\(\)), [remove](../Annotation/index.md#remove\(\)), [setId](../Annotation/index.md#setId\(long\)), [setMapView](../Annotation/index.md#setMapView\(com.trimblemaps.mapsdk.maps.MapView\)), [setTrimbleMapsMap](../Annotation/index.md#setTrimbleMapsMap\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### Marker

        ```
        public Marker(BaseMarkerOptions baseMarkerOptions)
        ```

        Deprecated.

        Creates a instance of [`Marker`](./index.md) using the builder of Marker.

        -   **Parameters:** `baseMarkerOptions` - The builder used to construct the Marker.

-   ## Method Details

    -   ### getPosition

        ```
        public com.trimblemaps.mapsdk.geometry.LatLng getPosition()
        ```

        Deprecated.

        Returns the position of the marker.

        -   **Returns:** A `LatLng` object specifying the marker's current position.

    -   ### getSnippet

        ```
        public String getSnippet()
        ```

        Deprecated.

        Gets the snippet of the marker.

        -   **Returns:** A string containing the marker's snippet.

    -   ### getTitle

        ```
        public String getTitle()
        ```

        Deprecated.

        Gets the snippet of the marker.

        -   **Returns:** A string containing the marker's snippet.

    -   ### hideInfoWindow

        ```
        public void hideInfoWindow()
        ```

        Deprecated.

        Do not use this method, used internally by the SDK.

    -   ### isInfoWindowShown

        ```
        public boolean isInfoWindowShown()
        ```

        Deprecated.

        Do not use this method, used internally by the SDK.

        -   **Returns:** true if the infoWindow is shown

    -   ### setPosition

        ```
        public void setPosition(com.trimblemaps.mapsdk.geometry.LatLng position)
        ```

        Deprecated.

        Sets the location of the marker.

        -   **Parameters:** `position` - A `LatLng` defining the marker position.

    -   ### setSnippet

        ```
        public void setSnippet(String snippet)
        ```

        Deprecated.

        Sets the snippet of the marker.

        -   **Parameters:** `snippet` - A String used in the marker info window. If `null`, the snippet is cleared.

    -   ### setIcon

        ```
        public void setIcon(@Nullable Icon icon)
        ```

        Deprecated.

        Sets the icon of the marker.

        -   **Parameters:** `icon` - The [`Icon`](../Icon/index.md) to be used as Marker image

    -   ### getIcon

        ```
        @Nullable public Icon getIcon()
        ```

        Deprecated.

        Gets the [`Icon`](../Icon/index.md) currently used for the marker. If no Icon was set for the marker, the default icon will be returned.

        -   **Returns:** The [`Icon`](../Icon/index.md) the marker is using.

    -   ### setTitle

        ```
        public void setTitle(String title)
        ```

        Deprecated.

        Sets the title of the marker.

        -   **Parameters:** `title` - A String used in the marker info window. If `null`, the title is cleared.

    -   ### getInfoWindow

        ```
        @Nullable public InfoWindow getInfoWindow()
        ```

        Deprecated.

        Gets the [`InfoWindow`](../InfoWindow/index.md) the marker is using. If the marker hasn't had an info window defined, this will return `null`.

        -   **Returns:** The info window the marker is using.

    -   ### showInfoWindow

        ```
        @Nullable public InfoWindow showInfoWindow(@NonNull TrimbleMapsMap trimbleMapsMap, @NonNull MapView mapView)
        ```

        Deprecated.

        Do not use this method, used internally by the SDK. Use [`TrimbleMapsMap.selectMarker(Marker)`](../../maps/TrimbleMapsMap/index.md#selectMarker\(com.trimblemaps.mapsdk.annotations.Marker\)) if you want to programmatically display the markers info window.

        -   **Parameters:** `trimbleMapsMap` - The hosting TrimbleMapsMap.
        -   **Returns:** The info window that was shown.

    -   ### setTopOffsetPixels

        ```
        public void setTopOffsetPixels(int topOffsetPixels)
        ```

        Deprecated.

        Do not use this method, used internally by the SDK.

        -   **Parameters:** `topOffsetPixels` - the top offset pixels.

    -   ### setRightOffsetPixels

        ```
        public void setRightOffsetPixels(int rightOffsetPixels)
        ```

        Deprecated.

        Do not use this method, used internally by the SDK.

        -   **Parameters:** `rightOffsetPixels` - the right offset pixels.

    -   ### toString

        ```
        public String toString()
        ```

        Deprecated.

        Returns a String with the marker position.

        -   **Overrides:** `[toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`
        -   **Returns:** A String with the marker position.

---
title: "Class Projection"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/maps/Projection.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:59.420Z"
---
Package [com.trimblemaps.mapsdk.maps](../package-summary/index.md)

# Class Projection

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.maps.Projection

* * *

public class Projection extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

A projection is used to translate between on screen location and geographic coordinates on the surface of the Earth. Screen location is in screen pixels (not display pixels) with respect to the top left corner of the map (and not necessarily of the whole screen).

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `double` | `[calculateZoom](./index.md#calculateZoom\(float\))(float minScale)` |
    Calculates a zoom level based on minimum scale and current scale from MapView

     |
    | `com.trimblemaps.mapsdk.geometry.LatLng` | `[fromScreenLocation](./index.md#fromScreenLocation\(android.graphics.PointF\))(android.graphics.PointF point)` |

    Returns the geographic location that corresponds to a screen location.

     |
    | `void` | `[fromScreenLocations](./index.md#fromScreenLocations\(double%5B%5D,double%5B%5D\))(double[] input, double[] output)` |

    Returns the geographic locations that corresponds to screen locations.

     |
    | `com.trimblemaps.mapsdk.geometry.LatLng` | `[getLatLngForProjectedMeters](./index.md#getLatLngForProjectedMeters\(com.trimblemaps.mapsdk.geometry.ProjectedMeters\))(com.trimblemaps.mapsdk.geometry.ProjectedMeters projectedMeters)` |

    Returns the LatLng for a spherical Mercator projected meters.

     |
    | `double` | `[getMetersPerPixelAtLatitude](./index.md#getMetersPerPixelAtLatitude\(double\))(double latitude)` |

    Returns the distance spanned by one pixel at the specified latitude and current zoom level.

     |
    | `com.trimblemaps.mapsdk.geometry.ProjectedMeters` | `[getProjectedMetersForLatLng](./index.md#getProjectedMetersForLatLng\(com.trimblemaps.mapsdk.geometry.LatLng\))(com.trimblemaps.mapsdk.geometry.LatLng latLng)` |

    Returns the spherical Mercator projected meters for a LatLng.

     |
    | `void` | `[getVisibleCoordinateBounds](./index.md#getVisibleCoordinateBounds\(double%5B%5D\))(double[] bounds)` |

    Gets a projection of the viewing frustum for converting between screen coordinates and geo-latitude/longitude coordinate bounds.

     |
    | `com.trimblemaps.mapsdk.geometry.VisibleRegion` | `[getVisibleRegion](./index.md#getVisibleRegion\(\))()` |

    Gets a projection of the viewing frustum for converting between screen coordinates and geo-latitude/longitude coordinates.

     |
    | `com.trimblemaps.mapsdk.geometry.VisibleRegion` | `[getVisibleRegion](./index.md#getVisibleRegion\(boolean\))(boolean ignorePadding)` |

    Gets a projection of the viewing frustum for converting between screen coordinates and geo-latitude/longitude coordinates.

     |
    | `void` | `[invalidateContentPadding](./index.md#invalidateContentPadding\(\))()` |

    Deprecated.

    unused

     |
    | `android.graphics.PointF` | `[toScreenLocation](./index.md#toScreenLocation\(com.trimblemaps.mapsdk.geometry.LatLng\))(com.trimblemaps.mapsdk.geometry.LatLng location)` |

    Returns a screen location that corresponds to a geographical coordinate (LatLng).

     |
    | `void` | `[toScreenLocations](./index.md#toScreenLocations\(double%5B%5D,double%5B%5D\))(double[] input, double[] output)` |

    Returns a screen locations that corresponds to a geographical coordinates.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details

    -   ### invalidateContentPadding

        ```
        @Deprecated public void invalidateContentPadding()
        ```

        Deprecated.

        unused

    -   ### getProjectedMetersForLatLng

        ```
        @NonNull public com.trimblemaps.mapsdk.geometry.ProjectedMeters getProjectedMetersForLatLng(@NonNull com.trimblemaps.mapsdk.geometry.LatLng latLng)
        ```

        Returns the spherical Mercator projected meters for a LatLng.

    -   ### getLatLngForProjectedMeters

        ```
        @NonNull public com.trimblemaps.mapsdk.geometry.LatLng getLatLngForProjectedMeters(@NonNull com.trimblemaps.mapsdk.geometry.ProjectedMeters projectedMeters)
        ```

        Returns the LatLng for a spherical Mercator projected meters.

    -   ### getMetersPerPixelAtLatitude

        ```
        public double getMetersPerPixelAtLatitude(@FloatRange(from=-90.0,to=90.0) double latitude)
        ```

        Returns the distance spanned by one pixel at the specified latitude and current zoom level.

        The distance between pixels decreases as the latitude approaches the poles. This relationship parallels the relationship between longitudinal coordinates at different latitudes.

        -   **Parameters:** `latitude` - The latitude for which to return the value.
        -   **Returns:** The distance measured in meters.

    -   ### fromScreenLocation

        ```
        @NonNull public com.trimblemaps.mapsdk.geometry.LatLng fromScreenLocation(@NonNull android.graphics.PointF point)
        ```

        Returns the geographic location that corresponds to a screen location. The screen location is specified in screen pixels (not display pixels) relative to the top left of the map (not the top left of the whole screen).

        -   **Parameters:** `point` - A Point on the screen in screen pixels.
        -   **Returns:** The LatLng corresponding to the point on the screen, or null if the ray through the given screen point does not intersect the ground plane.

    -   ### fromScreenLocations

        ```
        public void fromScreenLocations(@NonNull double[] input, @NonNull double[] output)
        ```

        Returns the geographic locations that corresponds to screen locations. The screen locations are specified in screen pixels (not display pixels) relative to the top left of the map (not the top left of the whole screen).

        -   **Parameters:** `input` - an array of input values representing screen coordinates

    -   ### getVisibleRegion

        ```
        @NonNull public com.trimblemaps.mapsdk.geometry.VisibleRegion getVisibleRegion()
        ```

        Gets a projection of the viewing frustum for converting between screen coordinates and geo-latitude/longitude coordinates.

        This method ignores the content padding.

        -   **Returns:** The projection of the viewing frustum in its current state.

    -   ### getVisibleRegion

        ```
        @NonNull public com.trimblemaps.mapsdk.geometry.VisibleRegion getVisibleRegion(boolean ignorePadding)
        ```

        Gets a projection of the viewing frustum for converting between screen coordinates and geo-latitude/longitude coordinates.

        -   **Parameters:** `ignorePadding` - True if the padding should be ignored, false if the returned region should be reduced by the padding.
        -   **Returns:** The projection of the viewing frustum in its current state.

    -   ### getVisibleCoordinateBounds

        ```
        public void getVisibleCoordinateBounds(@NonNull double[] bounds)
        ```

        Gets a projection of the viewing frustum for converting between screen coordinates and geo-latitude/longitude coordinate bounds.

        This method ignores the content padding.

        -   **Parameters:** `bounds` - an array of 4 output values representing bounds(in the order of latNorth, lonEast, latSouth, lonWest).

    -   ### toScreenLocation

        ```
        @NonNull public android.graphics.PointF toScreenLocation(@NonNull com.trimblemaps.mapsdk.geometry.LatLng location)
        ```

        Returns a screen location that corresponds to a geographical coordinate (LatLng). The screen location is in screen pixels (not display pixels) relative to the top left of the map (not of the whole screen).

        -   **Parameters:** `location` - A LatLng on the map to convert to a screen location.
        -   **Returns:** A Point representing the screen location in screen pixels.

    -   ### toScreenLocations

        ```
        public void toScreenLocations(@NonNull double[] input, @NonNull double[] output)
        ```

        Returns a screen locations that corresponds to a geographical coordinates. The screen locations are in screen pixels (not display pixels) relative to the top left of the map (not of the whole screen).

        -   **Parameters:** `input` - an array of input values representing geographic locations

    -   ### calculateZoom

        ```
        public double calculateZoom(float minScale)
        ```

        Calculates a zoom level based on minimum scale and current scale from MapView

        -   **Parameters:** `minScale` - The minimum scale to calculate the zoom level.
        -   **Returns:** zoom level that fits the MapView.

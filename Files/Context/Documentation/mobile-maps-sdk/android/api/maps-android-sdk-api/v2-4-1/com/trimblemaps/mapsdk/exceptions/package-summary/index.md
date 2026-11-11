---
title: "Package com.trimblemaps.mapsdk.exceptions"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/exceptions/package-summary.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:43:34.835Z"
---
# Package com.trimblemaps.mapsdk.exceptions

* * *

package com.trimblemaps.mapsdk.exceptions

Contains the TrimbleMaps Maps Android Exception API classes.

-   Related Packages

    | Package | Description |
    | --- | --- |
    | [com.trimblemaps.mapsdk](../../package-summary/index.md) |
    Contains the TrimbleMaps Maps Android API classes.

     |

-   Exceptions

    | Class | Description |
    | --- | --- |
    | [CalledFromWorkerThreadException](../CalledFromWorkerThreadException/index.md) |   |
    | [ConversionException](../ConversionException/index.md) |
    A ConversionException is thrown when a conversion failed to execute.

     |
    | [IconBitmapChangedException](../IconBitmapChangedException/index.md) |

    An IconBitmapChangedException is thrown by MapView when a Marker is added that has an Icon with a Bitmap that has been modified since the creation of the Icon.

     |
    | [InvalidLatLngBoundsException](../InvalidLatLngBoundsException/index.md) |

    An InvalidLatLngBoundsException is thrown by LatLngBounds when there aren't enough LatLng to create a bounds.

     |
    | [InvalidMarkerPositionException](../InvalidMarkerPositionException/index.md) |

    A InvalidMarkerPositionException is thrown when a Marker object is created with an invalid LatLng position.

     |
    | [TooManyIconsException](../TooManyIconsException/index.md) |

    A TooManyIconsException is thrown by IconFactory when it cannot create a Icon because there are already too many icons created.

     |
    | [TrimbleMapsConfigurationException](../TrimbleMapsConfigurationException/index.md) |

    A MapboxConfigurationException is thrown by TrimbleMapsMap when the SDK hasn't been properly initialised.

     |

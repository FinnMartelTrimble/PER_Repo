---
title: "Package com.trimblemaps.mapsdk.location"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/location/package-summary.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:43:36.671Z"
---
# Package com.trimblemaps.mapsdk.location

* * *

package com.trimblemaps.mapsdk.location

Contains the TrimbleMaps Location layer component.

-   Related Packages

    | Package | Description |
    | --- | --- |
    | [com.trimblemaps.mapsdk](../../package-summary/index.md) |
    Contains the TrimbleMaps Maps Android API classes.

     |
    | [com.trimblemaps.mapsdk.location.modes](../modes/package-summary/index.md) |

    Contains the TrimbleMaps Location layer component camera and render modes.

     |
    | [com.trimblemaps.mapsdk.location.permissions](../permissions/package-summary/index.md) |   |

-   | Class | Description |
    | --- | --- |
    | [CompassEngine](../CompassEngine/index.md) |
    Interface defining the source of compass heading data that is consumed by the [`LocationComponent`](../LocationComponent/index.md) when in compass related [`RenderMode`](../modes/RenderMode/index.md) or [`CameraMode`](../modes/CameraMode/index.md)s.

     |
    | [CompassListener](../CompassListener/index.md) |

    Callbacks related to the compass

     |
    | [LocationComponent](../LocationComponent/index.md) |

    The Location Component provides location awareness to your mobile application.

     |
    | [LocationComponentActivationOptions](../LocationComponentActivationOptions/index.md) |

    A class which holds the various options for activating the Maps SDK's [`LocationComponent`](../LocationComponent/index.md) to eventually show the device location on the map.

     |
    | [LocationComponentActivationOptions.Builder](../LocationComponentActivationOptions.Builder/index.md) |

    Builder class for constructing a new instance of [`LocationComponentActivationOptions`](../LocationComponentActivationOptions/index.md).

     |
    | [LocationComponentConstants](../LocationComponentConstants/index.md) |

    Contains all the constants being used for the [`LocationComponent`](../LocationComponent/index.md).

     |
    | [LocationComponentOptions](../LocationComponentOptions/index.md) |

    This class exposes options for the Location Component.

     |
    | [LocationComponentOptions.Builder](../LocationComponentOptions.Builder/index.md) |

    Builder class for constructing a new instance of [`LocationComponentOptions`](../LocationComponentOptions/index.md).

     |
    | [LocationUpdate](../LocationUpdate/index.md) |

    A class that contains the location update configuration.

     |
    | [LocationUpdate.Builder](../LocationUpdate.Builder/index.md) |   |
    | [OnCameraTrackingChangedListener](../OnCameraTrackingChangedListener/index.md) |

    Listener that gets invoked when camera tracking state changes.

     |
    | [OnIndicatorPositionChangedListener](../OnIndicatorPositionChangedListener/index.md) |

    Listener that gets invoked when indicator position changes.

     |
    | [OnLocationCameraTransitionListener](../OnLocationCameraTransitionListener/index.md) |

    Callback for [`CameraMode`](../modes/CameraMode/index.md) transition state.

     |
    | [OnLocationClickListener](../OnLocationClickListener/index.md) |

    The Location Component exposes an API for listening to when the user clicks on the location layer icon visible on the map.

     |
    | [OnLocationLongClickListener](../OnLocationLongClickListener/index.md) |

    The Location Component exposes an API for listening to when the user long clicks on the location layer icon visible on the map.

     |
    | [OnLocationStaleListener](../OnLocationStaleListener/index.md) |

    Listener that can be added as a callback when the last location update is considered stale.

     |
    | [OnRenderModeChangedListener](../OnRenderModeChangedListener/index.md) |

    Listener that gets invoked when layer render mode changes.

     |
    | [PulsingLocationCircleAnimator](../PulsingLocationCircleAnimator/index.md) |

    Manages the logic of the interpolated animation which is applied to the LocationComponent's pulsing circle

     |
    | [TrimbleMapsAnimator](../TrimbleMapsAnimator/index.md)<K> |

    Abstract class for all of the location component animators.

     |
    | [Utils](../Utils/index.md) |   |

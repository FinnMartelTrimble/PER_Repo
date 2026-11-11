---
title: "Package com.trimblemaps.navigation.ui.camera"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/camera/package-summary.html"
fetched_at: "2026-11-03T23:39:22.332Z"
---

# Package com.trimblemaps.navigation.ui.camera

See: [Description](#overview_description)

-   **Class Summary**

    | Class | Description |
    | --- | --- |
    | [CustomDynamicCamera](./CustomDynamicCamera.md) |  |
    | [DynamicCamera](./DynamicCamera.md) | Extension that recalculates the camera position on each progress update. |
    | [NavigationCamera](./NavigationCamera.md) | Updates the map camera while navigating. |
    | [NavigationCameraUpdate](./NavigationCameraUpdate.md) | Used with [update](./NavigationCamera.md#update\(com.trimblemaps.navigation.ui.camera.NavigationCameraUpdate\)). |
    | [Camera](./Camera.md) | This class handles calculating camera's zoom and tilt properties while routing. |
    | [RouteInformation](./RouteInformation.md) | This class holds all information related to a route and a user's progress along the route. |
    | [SimpleCamera](./SimpleCamera.md) | The default camera used by TrimbleMapsNavigation. |

-   **Annotation Summary**

    | Annotation | Description |
    | --- | --- |
    | [TrackingMode](./NavigationCamera.TrackingMode.md) |  |

-   **Interface Summary**

    | Interface | Description |
    | --- | --- |
    | [OnTrackingModeChangedListener](./OnTrackingModeChangedListener.md) | Use this listener to observe changes in the [NavigationCamera](./NavigationCamera.md) tracking mode. |
    | [OnTrackingModeTransitionListener](./OnTrackingModeTransitionListener.md) | Listener that gets invoked when the navigation camera finishes a transition to a new tracking mode. |

-   **Enum Summary**

    | Enum | Description |
    | --- | --- |
    | [CameraUpdateMode](./CameraUpdateMode.md) | This class is passed to [NavigationCameraUpdate](./NavigationCameraUpdate.md) to determine the update's behavior when passed to [NavigationCamera](./NavigationCamera.md). |

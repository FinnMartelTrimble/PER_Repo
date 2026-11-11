---
title: "View 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/internal/NavigationContract.View.html"
fetched_at: "2026-11-03T23:58:00.459Z"
---

Package [com.trimblemaps.navigation.ui.internal](./package-summary.md)

## Interface NavigationContract.View

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface NavigationContract.View

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `abstract void` | `[setSummaryBehaviorState](./NavigationContract.View.md#setSummaryBehaviorState\(int\))(int state)` |  |
        | `abstract void` | `[setSummaryBehaviorHideable](./NavigationContract.View.md#setSummaryBehaviorHideable\(boolean\))(boolean isHideable)` |  |
        | `abstract boolean` | `[isSummaryBottomSheetHidden](./NavigationContract.View.md#isSummaryBottomSheetHidden\(\))()` |  |
        | `abstract boolean` | `[isAnyBottomSheetShowing](./NavigationContract.View.md#isAnyBottomSheetShowing\(\))()` |  |
        | `abstract void` | `[setWayNameActive](./NavigationContract.View.md#setWayNameActive\(boolean\))(boolean isActive)` |  |
        | `abstract void` | `[setWayNameVisibility](./NavigationContract.View.md#setWayNameVisibility\(boolean\))(boolean isVisible)` |  |
        | `abstract [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[retrieveWayNameText](./NavigationContract.View.md#retrieveWayNameText\(\))()` |  |
        | `abstract void` | `[updateWayNameView](./NavigationContract.View.md#updateWayNameView\(java.lang.String\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [String](https://developer.android.com/reference/kotlin/java/lang/String.html) wayName)` |  |
        | `abstract void` | `[resetCameraPosition](./NavigationContract.View.md#resetCameraPosition\(\))()` |  |
        | `abstract void` | `[showRecenterBtn](./NavigationContract.View.md#showRecenterBtn\(\))()` |  |
        | `abstract void` | `[hideRecenterBtn](./NavigationContract.View.md#hideRecenterBtn\(\))()` |  |
        | `abstract void` | `[drawRoutes](./NavigationContract.View.md#drawRoutes\(java.util.List\))([List](https://developer.android.com/reference/kotlin/java/util/List.html)<DirectionsRoute> directionsRoutes)` |  |
        | `abstract void` | `[addMarker](./NavigationContract.View.md#addMarker\(com.trimblemaps.geojson.Point\))(Point point)` |  |
        | `abstract void` | `[takeScreenshot](./NavigationContract.View.md#takeScreenshot\(\))()` |  |
        | `abstract void` | `[startCamera](./NavigationContract.View.md#startCamera\(com.trimblemaps.api.directions.v1.models.DirectionsRoute\))(DirectionsRoute directionsRoute)` |  |
        | `abstract void` | `[resumeCamera](./NavigationContract.View.md#resumeCamera\(android.location.Location\))([Location](https://developer.android.com/reference/kotlin/android/location/Location.html) location)` |  |
        | `abstract boolean` | `[isRecenterButtonVisible](./NavigationContract.View.md#isRecenterButtonVisible\(\))()` |  |
        | `abstract void` | `[showCancelNavigationBtn](./NavigationContract.View.md#showCancelNavigationBtn\(\))()` |  |
        | `abstract void` | `[hideCancelNavigationBtn](./NavigationContract.View.md#hideCancelNavigationBtn\(\))()` |  |
        | `abstract void` | `[showSearchButton](./NavigationContract.View.md#showSearchButton\(\))()` |  |
        | `abstract void` | `[hideSearchButton](./NavigationContract.View.md#hideSearchButton\(\))()` |  |
        | `abstract void` | `[onMultiStopCancelNavigation](./NavigationContract.View.md#onMultiStopCancelNavigation\(\))()` |  |
        | `abstract void` | `[showTripPreviewButton](./NavigationContract.View.md#showTripPreviewButton\(\))()` |  |
        | `abstract void` | `[hideTripPreviewButton](./NavigationContract.View.md#hideTripPreviewButton\(\))()` |  |
        | `abstract void` | `[showButtons](./NavigationContract.View.md#showButtons\(\))()` |  |
        | `abstract void` | `[hideButtons](./NavigationContract.View.md#hideButtons\(\))()` |  |
        | `abstract void` | `[show2d3dBtn](./NavigationContract.View.md#show2d3dBtn\(\))()` |  |
        | `abstract void` | `[hide2d3dBtn](./NavigationContract.View.md#hide2d3dBtn\(\))()` |  |
        | `abstract void` | `[showSoundButton](./NavigationContract.View.md#showSoundButton\(\))()` |  |
        | `abstract void` | `[hideSoundButton](./NavigationContract.View.md#hideSoundButton\(\))()` |  |
        | `abstract void` | `[onRecenterClick](./NavigationContract.View.md#onRecenterClick\(\))()` |  |
        | `abstract void` | `[stopNavigation](./NavigationContract.View.md#stopNavigation\(\))()` |  |
        | `abstract boolean` | `[isCancelNavigationButtonVisible](./NavigationContract.View.md#isCancelNavigationButtonVisible\(\))()` |  |
        | `abstract boolean` | `[updateCameraRouteGeometryOverview](./NavigationContract.View.md#updateCameraRouteGeometryOverview\(\))()` |  |
        | `abstract void` | `[onFeedbackFlowStatusChanged](./NavigationContract.View.md#onFeedbackFlowStatusChanged\(int\))(int status)` |  |
        | `abstract void` | `[onFinalDestinationArrival](./NavigationContract.View.md#onFinalDestinationArrival\(boolean,boolean\))(boolean enableDetailedFeedbackFlowAfterTbt, boolean enableArrivalExperienceFeedback)` |  |
        | `abstract void` | `[onGuidanceViewChange](./NavigationContract.View.md#onGuidanceViewChange\(int,int,int,int\))(int left, int top, int width, int height)` |  |
        | `abstract boolean` | `[isLandscape](./NavigationContract.View.md#isLandscape\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### setSummaryBehaviorState

            ```
             abstract void setSummaryBehaviorState(int state)
            ```

        -   #### setSummaryBehaviorHideable

            ```
             abstract void setSummaryBehaviorHideable(boolean isHideable)
            ```

        -   #### isSummaryBottomSheetHidden

            ```
             abstract boolean isSummaryBottomSheetHidden()
            ```

        -   #### isAnyBottomSheetShowing

            ```
             abstract boolean isAnyBottomSheetShowing()
            ```

        -   #### setWayNameActive

            ```
             abstract void setWayNameActive(boolean isActive)
            ```

        -   #### setWayNameVisibility

            ```
             abstract void setWayNameVisibility(boolean isVisible)
            ```

        -   #### retrieveWayNameText

            ```
             abstract String retrieveWayNameText()
            ```

        -   #### updateWayNameView

            ```
             abstract void updateWayNameView(@NonNull() String wayName)
            ```

        -   #### resetCameraPosition

            ```
             abstract void resetCameraPosition()
            ```

        -   #### showRecenterBtn

            ```
             abstract void showRecenterBtn()
            ```

        -   #### hideRecenterBtn

            ```
             abstract void hideRecenterBtn()
            ```

        -   #### drawRoutes

            ```
             abstract void drawRoutes(List<DirectionsRoute> directionsRoutes)
            ```

        -   #### addMarker

            ```
             abstract void addMarker(Point point)
            ```

        -   #### takeScreenshot

            ```
             abstract void takeScreenshot()
            ```

        -   #### startCamera

            ```
             abstract void startCamera(DirectionsRoute directionsRoute)
            ```

        -   #### resumeCamera

            ```
             abstract void resumeCamera(Location location)
            ```

        -   #### isRecenterButtonVisible

            ```
             abstract boolean isRecenterButtonVisible()
            ```

        -   #### showCancelNavigationBtn

            ```
             abstract void showCancelNavigationBtn()
            ```

        -   #### hideCancelNavigationBtn

            ```
             abstract void hideCancelNavigationBtn()
            ```

        -   #### showSearchButton

            ```
             abstract void showSearchButton()
            ```

        -   #### hideSearchButton

            ```
             abstract void hideSearchButton()
            ```

        -   #### onMultiStopCancelNavigation

            ```
             abstract void onMultiStopCancelNavigation()
            ```

        -   #### showTripPreviewButton

            ```
             abstract void showTripPreviewButton()
            ```

        -   #### hideTripPreviewButton

            ```
             abstract void hideTripPreviewButton()
            ```

        -   #### showButtons

            ```
             abstract void showButtons()
            ```

        -   #### hideButtons

            ```
             abstract void hideButtons()
            ```

        -   #### show2d3dBtn

            ```
             abstract void show2d3dBtn()
            ```

        -   #### hide2d3dBtn

            ```
             abstract void hide2d3dBtn()
            ```

        -   #### showSoundButton

            ```
             abstract void showSoundButton()
            ```

        -   #### hideSoundButton

            ```
             abstract void hideSoundButton()
            ```

        -   #### onRecenterClick

            ```
             abstract void onRecenterClick()
            ```

        -   #### stopNavigation

            ```
             abstract void stopNavigation()
            ```

        -   #### isCancelNavigationButtonVisible

            ```
             abstract boolean isCancelNavigationButtonVisible()
            ```

        -   #### updateCameraRouteGeometryOverview

            ```
             abstract boolean updateCameraRouteGeometryOverview()
            ```

        -   #### onFeedbackFlowStatusChanged

            ```
             abstract void onFeedbackFlowStatusChanged(int status)
            ```

        -   #### onFinalDestinationArrival

            ```
             abstract void onFinalDestinationArrival(boolean enableDetailedFeedbackFlowAfterTbt, boolean enableArrivalExperienceFeedback)
            ```

        -   #### onGuidanceViewChange

            ```
             abstract void onGuidanceViewChange(int left, int top, int width, int height)
            ```

        -   #### isLandscape

            ```
             abstract boolean isLandscape()
            ```

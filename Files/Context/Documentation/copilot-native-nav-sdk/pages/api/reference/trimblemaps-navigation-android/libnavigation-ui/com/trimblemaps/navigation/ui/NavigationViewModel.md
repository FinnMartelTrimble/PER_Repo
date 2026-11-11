---
title: "NavigationViewModel 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/NavigationViewModel.html"
fetched_at: "2026-11-03T23:57:55.383Z"
---

Package [com.trimblemaps.navigation.ui](./package-summary.md)

## Class NavigationViewModel

-   **All Implemented Interfaces:**

    * * *

    ```
    public class NavigationViewModel
    extends AndroidViewModel

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public class` | `[NavigationViewModel.RouteRefreshInfo](./NavigationViewModel.RouteRefreshInfo.md)` |  |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public RoutesRequestCallback` | `[routesRequestCallback](./NavigationViewModel.md#routesRequestCallback)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[NavigationViewModel](#NavigationViewModel\(android.app.Application\))([Application](https://developer.android.com/reference/kotlin/android/app/Application.html) application)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `RoutesRequestCallback` | `[getRoutesRequestCallback](./NavigationViewModel.md#getRoutesRequestCallback\(\))()` |  |
        | `void` | `[setRoutesRequestCallback](./NavigationViewModel.md#setRoutesRequestCallback\(com.trimblemaps.navigation.core.directions.session.RoutesRequestCallback\))(RoutesRequestCallback routesRequestCallback)` |  |
        | `void` | `[onDestroy](./NavigationViewModel.md#onDestroy\(boolean\))(boolean isChangingConfigurations)` |  |
        | `void` | `[continueToNextLeg](./NavigationViewModel.md#continueToNextLeg\(\))()` |  |
        | `void` | `[updateFeedback](./NavigationViewModel.md#updateFeedback\(com.trimblemaps.navigation.ui.feedback.FeedbackItem\))([FeedbackItem](./feedback/FeedbackItem.md) feedbackItem)` | Used to update an existing [FeedbackItem](./feedback/FeedbackItem.md) with a feedback type and description. |
        | `void` | `[stopNavigation](./NavigationViewModel.md#stopNavigation\(\))()` |  |
        | `void` | `[cancelNavigation](./NavigationViewModel.md#cancelNavigation\(\))()` |  |
        | `[LiveData](https://developer.android.com/reference/kotlin/androidx/lifecycle/LiveData.html)<RouteProgress>` | `[retrieveRouteProgress](./NavigationViewModel.md#retrieveRouteProgress\(\))()` |  |
        | `[LiveData](https://developer.android.com/reference/kotlin/androidx/lifecycle/LiveData.html)<MapMatcherResult>` | `[retrieveMapMatcherResult](./NavigationViewModel.md#retrieveMapMatcherResult\(\))()` |  |
        | `[LiveData](https://developer.android.com/reference/kotlin/androidx/lifecycle/LiveData.html)<BannerInstructions>` | `[retrieveBannerInstructions](./NavigationViewModel.md#retrieveBannerInstructions\(\))()` |  |
        | `[LiveData](https://developer.android.com/reference/kotlin/androidx/lifecycle/LiveData.html)<[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)>` | `[retrieveIsOffRoute](./NavigationViewModel.md#retrieveIsOffRoute\(\))()` |  |
        | `[LiveData](https://developer.android.com/reference/kotlin/androidx/lifecycle/LiveData.html)<[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)>` | `[retrieveOnStopArrival](./NavigationViewModel.md#retrieveOnStopArrival\(\))()` |  |
        | `[LiveData](https://developer.android.com/reference/kotlin/androidx/lifecycle/LiveData.html)<[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)>` | `[retrieveOnFinalDestinationArrival](./NavigationViewModel.md#retrieveOnFinalDestinationArrival\(\))()` |  |
        | `[LiveData](https://developer.android.com/reference/kotlin/androidx/lifecycle/LiveData.html)<[NavigationViewModel.RouteRefreshInfo](./NavigationViewModel.RouteRefreshInfo.md)>` | `[retrieveOnRouteRefresh](./NavigationViewModel.md#retrieveOnRouteRefresh\(\))()` |  |
        | `[LiveData](https://developer.android.com/reference/kotlin/androidx/lifecycle/LiveData.html)<[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)>` | `[retrieveRestrictedAhead](./NavigationViewModel.md#retrieveRestrictedAhead\(\))()` |  |
        | `void` | `[setRestrictedAhead](./NavigationViewModel.md#setRestrictedAhead\(boolean\))(boolean value)` |  |
        | `[LiveData](https://developer.android.com/reference/kotlin/androidx/lifecycle/LiveData.html)<[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)>` | `[retrieveRestrictedStart](./NavigationViewModel.md#retrieveRestrictedStart\(\))()` |  |
        | `void` | `[setRestrictedStart](./NavigationViewModel.md#setRestrictedStart\(boolean\))(boolean value)` |  |
        | `[LiveData](https://developer.android.com/reference/kotlin/androidx/lifecycle/LiveData.html)<[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)>` | `[retrieveRestrictedDest](./NavigationViewModel.md#retrieveRestrictedDest\(\))()` |  |
        | `void` | `[setRestrictedDest](./NavigationViewModel.md#setRestrictedDest\(boolean\))(boolean value)` |  |
        | `[LiveData](https://developer.android.com/reference/kotlin/androidx/lifecycle/LiveData.html)<[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)>` | `[retrieveInTunnel](./NavigationViewModel.md#retrieveInTunnel\(\))()` |  |
        | `void` | `[setMuted](./NavigationViewModel.md#setMuted\(boolean\))(boolean isMuted)` |  |
        | `void` | `[setIsRunning](./NavigationViewModel.md#setIsRunning\(boolean\))(boolean isRunning)` |  |
        | `void` | `[setSettingsTheme](./NavigationViewModel.md#setSettingsTheme\(int\))(int settingsTheme)` |  |

        -   ### Methods inherited from class androidx.lifecycle.AndroidViewModel

            `getApplication`
        -   ### Methods inherited from class androidx.lifecycle.ViewModel

            `addCloseable`
        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### NavigationViewModel

            ```
            NavigationViewModel(Application application)
            ```

    -   ### Method Detail

        -   #### getRoutesRequestCallback

            ```
             RoutesRequestCallback getRoutesRequestCallback()
            ```

        -   #### setRoutesRequestCallback

            ```
             void setRoutesRequestCallback(RoutesRequestCallback routesRequestCallback)
            ```

        -   #### onDestroy

            ```
             void onDestroy(boolean isChangingConfigurations)
            ```

        -   #### continueToNextLeg

            ```
             void continueToNextLeg()
            ```

        -   #### updateFeedback

            ```
             void updateFeedback(FeedbackItem feedbackItem)
            ```

            Used to update an existing [FeedbackItem](./feedback/FeedbackItem.md) with a feedback type and description.

            **Parameters:**

            `feedbackItem` - item to be updated

        -   #### stopNavigation

            ```
             void stopNavigation()
            ```

        -   #### cancelNavigation

            ```
             void cancelNavigation()
            ```

        -   #### retrieveRouteProgress

            ```
            @NonNull() LiveData<RouteProgress> retrieveRouteProgress()
            ```

        -   #### retrieveMapMatcherResult

            ```
            @NonNull() LiveData<MapMatcherResult> retrieveMapMatcherResult()
            ```

        -   #### retrieveBannerInstructions

            ```
            @NonNull() LiveData<BannerInstructions> retrieveBannerInstructions()
            ```

        -   #### retrieveIsOffRoute

            ```
            @NonNull() LiveData<Boolean> retrieveIsOffRoute()
            ```

        -   #### retrieveOnStopArrival

            ```
            @NonNull() LiveData<Boolean> retrieveOnStopArrival()
            ```

        -   #### retrieveOnFinalDestinationArrival

            ```
            @NonNull() LiveData<Boolean> retrieveOnFinalDestinationArrival()
            ```

        -   #### retrieveOnRouteRefresh

            ```
            @NonNull() LiveData<NavigationViewModel.RouteRefreshInfo> retrieveOnRouteRefresh()
            ```

        -   #### retrieveRestrictedAhead

            ```
            @NonNull() LiveData<Boolean> retrieveRestrictedAhead()
            ```

        -   #### setRestrictedAhead

            ```
             void setRestrictedAhead(boolean value)
            ```

        -   #### retrieveRestrictedStart

            ```
            @NonNull() LiveData<Boolean> retrieveRestrictedStart()
            ```

        -   #### setRestrictedStart

            ```
             void setRestrictedStart(boolean value)
            ```

        -   #### retrieveRestrictedDest

            ```
            @NonNull() LiveData<Boolean> retrieveRestrictedDest()
            ```

        -   #### setRestrictedDest

            ```
             void setRestrictedDest(boolean value)
            ```

        -   #### retrieveInTunnel

            ```
            @NonNull() LiveData<Boolean> retrieveInTunnel()
            ```

        -   #### setMuted

            ```
             void setMuted(boolean isMuted)
            ```

        -   #### setIsRunning

            ```
             void setIsRunning(boolean isRunning)
            ```

        -   #### setSettingsTheme

            ```
             void setSettingsTheme(int settingsTheme)
            ```

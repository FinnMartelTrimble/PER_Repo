---
title: "NavigationViewOptions 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/NavigationViewOptions.html"
fetched_at: "2026-11-03T23:58:23.363Z"
---

Package [com.trimblemaps.navigation.ui](./package-summary.md)

## Class NavigationViewOptions

-   **All Implemented Interfaces:**

    * * *

    ```
    public abstract class NavigationViewOptions

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public abstract class` | `[NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` |  |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[NavigationViewOptions](#NavigationViewOptions\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `abstract boolean` | `[tripPreviewEnabled](./NavigationViewOptions.md#tripPreviewEnabled\(\))()` |  |
        | `abstract TrimbleMapsTrip` | `[trip](./NavigationViewOptions.md#trip\(\))()` |  |
        | `abstract [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[lightThemeResId](./NavigationViewOptions.md#lightThemeResId\(\))()` |  |
        | `abstract [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[darkThemeResId](./NavigationViewOptions.md#darkThemeResId\(\))()` |  |
        | `abstract boolean` | `[shouldSimulateRoute](./NavigationViewOptions.md#shouldSimulateRoute\(\))()` |  |
        | `abstract [Double](https://developer.android.com/reference/kotlin/java/lang/Double.html)` | `[simulationSpeed](./NavigationViewOptions.md#simulationSpeed\(\))()` |  |
        | `abstract [List](https://developer.android.com/reference/kotlin/java/util/List.html)<ReplayEventBase>` | `[replayEvents](./NavigationViewOptions.md#replayEvents\(\))()` |  |
        | `abstract boolean` | `[waynameChipEnabled](./NavigationViewOptions.md#waynameChipEnabled\(\))()` |  |
        | `abstract [Camera](./camera/Camera.md)` | `[camera](./NavigationViewOptions.md#camera\(\))()` |  |
        | `abstract [PuckDrawableSupplier](./puck/PuckDrawableSupplier.md)` | `[puckDrawableSupplier](./NavigationViewOptions.md#puckDrawableSupplier\(\))()` |  |
        | `abstract boolean` | `[muteVoiceGuidance](./NavigationViewOptions.md#muteVoiceGuidance\(\))()` |  |
        | `abstract boolean` | `[isFallbackAlwaysEnabled](./NavigationViewOptions.md#isFallbackAlwaysEnabled\(\))()` |  |
        | `abstract NavigationOptions` | `[navigationOptions](./NavigationViewOptions.md#navigationOptions\(\))()` |  |
        | `abstract [FeedbackListener](./listeners/FeedbackListener.md)` | `[feedbackListener](./NavigationViewOptions.md#feedbackListener\(\))()` |  |
        | `abstract [NavigationListener](./listeners/NavigationListener.md)` | `[navigationListener](./NavigationViewOptions.md#navigationListener\(\))()` |  |
        | `abstract RouteProgressObserver` | `[routeProgressObserver](./NavigationViewOptions.md#routeProgressObserver\(\))()` |  |
        | `abstract LocationObserver` | `[locationObserver](./NavigationViewOptions.md#locationObserver\(\))()` |  |
        | `abstract BottomSheetBehavior.BottomSheetCallback` | `[bottomSheetCallback](./NavigationViewOptions.md#bottomSheetCallback\(\))()` |  |
        | `abstract [InstructionListListener](./listeners/InstructionListListener.md)` | `[instructionListListener](./NavigationViewOptions.md#instructionListListener\(\))()` |  |
        | `abstract [SpeechAnnouncementListener](./listeners/SpeechAnnouncementListener.md)` | `[speechAnnouncementListener](./NavigationViewOptions.md#speechAnnouncementListener\(\))()` |  |
        | `abstract [BannerInstructionsListener](./listeners/BannerInstructionsListener.md)` | `[bannerInstructionsListener](./NavigationViewOptions.md#bannerInstructionsListener\(\))()` |  |
        | `abstract [SpeechPlayer](./voice/SpeechPlayer.md)` | `[speechPlayer](./NavigationViewOptions.md#speechPlayer\(\))()` |  |
        | `abstract boolean` | `[shouldBeep](./NavigationViewOptions.md#shouldBeep\(\))()` |  |
        | `abstract boolean` | `[drawOnboardMapData](./NavigationViewOptions.md#drawOnboardMapData\(\))()` |  |
        | `abstract boolean` | `[downloadOnboardMapData](./NavigationViewOptions.md#downloadOnboardMapData\(\))()` |  |
        | `abstract boolean` | `[downloadOnboardMapDataOnCellular](./NavigationViewOptions.md#downloadOnboardMapDataOnCellular\(\))()` |  |
        | `abstract LocationEngine` | `[locationEngine](./NavigationViewOptions.md#locationEngine\(\))()` |  |
        | `abstract ArrivalObserver` | `[arrivalObserver](./NavigationViewOptions.md#arrivalObserver\(\))()` |  |
        | `abstract FasterRouteObserver` | `[fasterRouteObserver](./NavigationViewOptions.md#fasterRouteObserver\(\))()` |  |
        | `abstract [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[roundingIncrement](./NavigationViewOptions.md#roundingIncrement\(\))()` |  |
        | `abstract boolean` | `[enableVanishingRouteLine](./NavigationViewOptions.md#enableVanishingRouteLine\(\))()` |  |
        | `abstract [NavigationFeedbackOptions](./feedback/NavigationFeedbackOptions.md)` | `[navigationFeedbackOptions](./NavigationViewOptions.md#navigationFeedbackOptions\(\))()` |  |
        | `static [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[builder](./NavigationViewOptions.md#builder\(android.content.Context\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context)` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### NavigationViewOptions

            ```
            NavigationViewOptions()
            ```

    -   ### Method Detail

        -   #### tripPreviewEnabled

            ```
             abstract boolean tripPreviewEnabled()
            ```

        -   #### trip

            ```
            @NonNull() abstract TrimbleMapsTrip trip()
            ```

        -   #### lightThemeResId

            ```
            @Nullable() abstract Integer lightThemeResId()
            ```

        -   #### darkThemeResId

            ```
            @Nullable() abstract Integer darkThemeResId()
            ```

        -   #### shouldSimulateRoute

            ```
             abstract boolean shouldSimulateRoute()
            ```

        -   #### simulationSpeed

            ```
            @Nullable() abstract Double simulationSpeed()
            ```

        -   #### replayEvents

            ```
            @Nullable() abstract List<ReplayEventBase> replayEvents()
            ```

        -   #### waynameChipEnabled

            ```
             abstract boolean waynameChipEnabled()
            ```

        -   #### camera

            ```
            @Nullable() abstract Camera camera()
            ```

        -   #### puckDrawableSupplier

            ```
            @Nullable() abstract PuckDrawableSupplier puckDrawableSupplier()
            ```

        -   #### muteVoiceGuidance

            ```
             abstract boolean muteVoiceGuidance()
            ```

        -   #### isFallbackAlwaysEnabled

            ```
             abstract boolean isFallbackAlwaysEnabled()
            ```

        -   #### navigationOptions

            ```
             abstract NavigationOptions navigationOptions()
            ```

        -   #### feedbackListener

            ```
            @Nullable() abstract FeedbackListener feedbackListener()
            ```

        -   #### navigationListener

            ```
            @Nullable() abstract NavigationListener navigationListener()
            ```

        -   #### routeProgressObserver

            ```
            @Nullable() abstract RouteProgressObserver routeProgressObserver()
            ```

        -   #### locationObserver

            ```
            @Nullable() abstract LocationObserver locationObserver()
            ```

        -   #### bottomSheetCallback

            ```
            @Nullable() abstract BottomSheetBehavior.BottomSheetCallback bottomSheetCallback()
            ```

        -   #### instructionListListener

            ```
            @Nullable() abstract InstructionListListener instructionListListener()
            ```

        -   #### speechAnnouncementListener

            ```
            @Nullable() abstract SpeechAnnouncementListener speechAnnouncementListener()
            ```

        -   #### bannerInstructionsListener

            ```
            @Nullable() abstract BannerInstructionsListener bannerInstructionsListener()
            ```

        -   #### speechPlayer

            ```
            @Nullable() abstract SpeechPlayer speechPlayer()
            ```

        -   #### shouldBeep

            ```
             abstract boolean shouldBeep()
            ```

        -   #### drawOnboardMapData

            ```
             abstract boolean drawOnboardMapData()
            ```

        -   #### downloadOnboardMapData

            ```
             abstract boolean downloadOnboardMapData()
            ```

        -   #### downloadOnboardMapDataOnCellular

            ```
             abstract boolean downloadOnboardMapDataOnCellular()
            ```

        -   #### locationEngine

            ```
            @Nullable() abstract LocationEngine locationEngine()
            ```

        -   #### arrivalObserver

            ```
            @Nullable() abstract ArrivalObserver arrivalObserver()
            ```

        -   #### fasterRouteObserver

            ```
            @Nullable() abstract FasterRouteObserver fasterRouteObserver()
            ```

        -   #### roundingIncrement

            ```
             abstract Integer roundingIncrement()
            ```

        -   #### enableVanishingRouteLine

            ```
             abstract boolean enableVanishingRouteLine()
            ```

        -   #### navigationFeedbackOptions

            ```
             abstract NavigationFeedbackOptions navigationFeedbackOptions()
            ```

        -   #### builder

            ```
             static NavigationViewOptions.Builder builder(@NonNull() Context context)
            ```

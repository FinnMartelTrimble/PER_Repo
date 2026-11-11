---
title: "Builder 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/NavigationViewOptions.Builder.html"
fetched_at: "2026-11-03T23:58:24.503Z"
---

Package [com.trimblemaps.navigation.ui](./package-summary.md)

## Class NavigationViewOptions.Builder

-   **All Implemented Interfaces:**

    * * *

    ```
    public abstract class NavigationViewOptions.Builder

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
        | `[NavigationViewOptions.Builder](#NavigationViewOptions.Builder\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[tripPreviewEnabled](./NavigationViewOptions.Builder.md#tripPreviewEnabled\(boolean\))(boolean tripPreviewEnabled)` | Is Trip Preview enabled (default is true) |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[trip](./NavigationViewOptions.Builder.md#trip\(com.trimblemaps.navigation.core.TrimbleMapsTrip\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() TrimbleMapsTrip trip)` |  |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[lightThemeResId](./NavigationViewOptions.Builder.md#lightThemeResId\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) lightThemeResId)` |  |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[darkThemeResId](./NavigationViewOptions.Builder.md#darkThemeResId\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) darkThemeResId)` |  |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[shouldSimulateRoute](./NavigationViewOptions.Builder.md#shouldSimulateRoute\(boolean\))(boolean shouldSimulateRoute)` | Enable/disable location simulation |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[simulationSpeed](./NavigationViewOptions.Builder.md#simulationSpeed\(java.lang.Double\))([Double](https://developer.android.com/reference/kotlin/java/lang/Double.html) simulationSpeed)` | Set simulation speed (default is 1. |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[replayEvents](./NavigationViewOptions.Builder.md#replayEvents\(java.util.List\))([List](https://developer.android.com/reference/kotlin/java/util/List.html)<ReplayEventBase> replayEvents)` |  |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[waynameChipEnabled](./NavigationViewOptions.Builder.md#waynameChipEnabled\(boolean\))(boolean waynameChipEnabled)` |  |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[navigationOptions](./NavigationViewOptions.Builder.md#navigationOptions\(com.trimblemaps.navigation.base.options.NavigationOptions\))(NavigationOptions navigationOptions)` |  |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[feedbackListener](./NavigationViewOptions.Builder.md#feedbackListener\(com.trimblemaps.navigation.ui.listeners.FeedbackListener\))([FeedbackListener](./listeners/FeedbackListener.md) feedbackListener)` |  |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[navigationListener](./NavigationViewOptions.Builder.md#navigationListener\(com.trimblemaps.navigation.ui.listeners.NavigationListener\))([NavigationListener](./listeners/NavigationListener.md) navigationListener)` |  |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[routeProgressObserver](./NavigationViewOptions.Builder.md#routeProgressObserver\(com.trimblemaps.navigation.core.trip.session.RouteProgressObserver\))(RouteProgressObserver routeProgressObserver)` |  |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[locationObserver](./NavigationViewOptions.Builder.md#locationObserver\(com.trimblemaps.navigation.core.trip.session.LocationObserver\))(LocationObserver locationObserver)` |  |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[bottomSheetCallback](./NavigationViewOptions.Builder.md#bottomSheetCallback\(com.google.android.material.bottomsheet.BottomSheetBehavior.BottomSheetCallback\))(BottomSheetBehavior.BottomSheetCallback bottomSheetCallback)` |  |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[instructionListListener](./NavigationViewOptions.Builder.md#instructionListListener\(com.trimblemaps.navigation.ui.listeners.InstructionListListener\))([InstructionListListener](./listeners/InstructionListListener.md) instructionListListener)` |  |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[speechAnnouncementListener](./NavigationViewOptions.Builder.md#speechAnnouncementListener\(com.trimblemaps.navigation.ui.listeners.SpeechAnnouncementListener\))([SpeechAnnouncementListener](./listeners/SpeechAnnouncementListener.md) speechAnnouncementListener)` |  |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[bannerInstructionsListener](./NavigationViewOptions.Builder.md#bannerInstructionsListener\(com.trimblemaps.navigation.ui.listeners.BannerInstructionsListener\))([BannerInstructionsListener](./listeners/BannerInstructionsListener.md) bannerInstructionsListener)` |  |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[speechPlayer](./NavigationViewOptions.Builder.md#speechPlayer\(com.trimblemaps.navigation.ui.voice.SpeechPlayer\))([SpeechPlayer](./voice/SpeechPlayer.md) speechPlayer)` |  |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[shouldBeep](./NavigationViewOptions.Builder.md#shouldBeep\(boolean\))(boolean shouldBeep)` |  |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[drawOnboardMapData](./NavigationViewOptions.Builder.md#drawOnboardMapData\(boolean\))(boolean drawMapData)` |  |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[downloadOnboardMapData](./NavigationViewOptions.Builder.md#downloadOnboardMapData\(boolean\))(boolean downloadMapData)` |  |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[downloadOnboardMapDataOnCellular](./NavigationViewOptions.Builder.md#downloadOnboardMapDataOnCellular\(boolean\))(boolean downloadOnboardMapDataOnCellular)` |  |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[locationEngine](./NavigationViewOptions.Builder.md#locationEngine\(com.trimblemaps.android.core.location.LocationEngine\))(LocationEngine locationEngine)` |  |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[fasterRouteObserver](./NavigationViewOptions.Builder.md#fasterRouteObserver\(com.trimblemaps.navigation.core.fasterroute.FasterRouteObserver\))(FasterRouteObserver fasterRouteObserver)` |  |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[enableVanishingRouteLine](./NavigationViewOptions.Builder.md#enableVanishingRouteLine\(boolean\))(boolean enableVanishingRouteLine)` | Set true to enable vanishing route line feature and false to disable |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[arrivalObserver](./NavigationViewOptions.Builder.md#arrivalObserver\(com.trimblemaps.navigation.core.arrival.ArrivalObserver\))(ArrivalObserver arrivalObserver)` | Add an ArrivalObserver to monitor the progress of arrival, include stop arrival and route arrival. |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[roundingIncrement](./NavigationViewOptions.Builder.md#roundingIncrement\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) roundingIncrement)` | Defines the increment displayed on the instruction view |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[camera](./NavigationViewOptions.Builder.md#camera\(com.trimblemaps.navigation.ui.camera.Camera\))([Camera](./camera/Camera.md) camera)` | Add Navigation Camera |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[puckDrawableSupplier](./NavigationViewOptions.Builder.md#puckDrawableSupplier\(com.trimblemaps.navigation.ui.puck.PuckDrawableSupplier\))([PuckDrawableSupplier](./puck/PuckDrawableSupplier.md) puckDrawableSupplier)` | Add a puck drawable supplier to customize the look of the puck when navigating. |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[muteVoiceGuidance](./NavigationViewOptions.Builder.md#muteVoiceGuidance\(boolean\))(boolean muteVoiceGuidance)` | Set true to mute the voice guidance when the Navigation starts |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[isFallbackAlwaysEnabled](./NavigationViewOptions.Builder.md#isFallbackAlwaysEnabled\(boolean\))(boolean isFallbackAlwaysEnabled)` | Set false to not fallback to TTS for voice guidance when the connection is slow. |
        | `abstract [NavigationViewOptions.Builder](./NavigationViewOptions.Builder.md)` | `[navigationFeedbackOptions](./NavigationViewOptions.Builder.md#navigationFeedbackOptions\(com.trimblemaps.navigation.ui.feedback.NavigationFeedbackOptions\))([NavigationFeedbackOptions](./feedback/NavigationFeedbackOptions.md) navigationFeedbackOptions)` | Set various feedback options to customize the feedback experience during and after turn-by-turn navigation. |
        | `abstract [NavigationViewOptions](./NavigationViewOptions.md)` | `[build](./NavigationViewOptions.Builder.md#build\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### NavigationViewOptions.Builder

            ```
            NavigationViewOptions.Builder()
            ```

    -   ### Method Detail

        -   #### tripPreviewEnabled

            ```
             abstract NavigationViewOptions.Builder tripPreviewEnabled(boolean tripPreviewEnabled)
            ```

            Is Trip Preview enabled (default is true)

            **Parameters:**

            `tripPreviewEnabled` - true shows Trip Preview, false goes directly to Navigation

        -   #### trip

            ```
             abstract NavigationViewOptions.Builder trip(@NonNull() TrimbleMapsTrip trip)
            ```

        -   #### lightThemeResId

            ```
             abstract NavigationViewOptions.Builder lightThemeResId(Integer lightThemeResId)
            ```

        -   #### darkThemeResId

            ```
             abstract NavigationViewOptions.Builder darkThemeResId(Integer darkThemeResId)
            ```

        -   #### shouldSimulateRoute

            ```
             abstract NavigationViewOptions.Builder shouldSimulateRoute(boolean shouldSimulateRoute)
            ```

            Enable/disable location simulation

            **Parameters:**

            `shouldSimulateRoute` - true to enable simulation, otherwise false

        -   #### simulationSpeed

            ```
             abstract NavigationViewOptions.Builder simulationSpeed(Double simulationSpeed)
            ```

            Set simulation speed (default is 1.0, larger value goes faster, smaller value goes slower)

            **Parameters:**

            `simulationSpeed` - speed multiplier

        -   #### replayEvents

            ```
             abstract NavigationViewOptions.Builder replayEvents(List<ReplayEventBase> replayEvents)
            ```

        -   #### waynameChipEnabled

            ```
             abstract NavigationViewOptions.Builder waynameChipEnabled(boolean waynameChipEnabled)
            ```

        -   #### navigationOptions

            ```
             abstract NavigationViewOptions.Builder navigationOptions(NavigationOptions navigationOptions)
            ```

        -   #### feedbackListener

            ```
             abstract NavigationViewOptions.Builder feedbackListener(FeedbackListener feedbackListener)
            ```

        -   #### navigationListener

            ```
             abstract NavigationViewOptions.Builder navigationListener(NavigationListener navigationListener)
            ```

        -   #### routeProgressObserver

            ```
             abstract NavigationViewOptions.Builder routeProgressObserver(RouteProgressObserver routeProgressObserver)
            ```

        -   #### locationObserver

            ```
             abstract NavigationViewOptions.Builder locationObserver(LocationObserver locationObserver)
            ```

        -   #### bottomSheetCallback

            ```
             abstract NavigationViewOptions.Builder bottomSheetCallback(BottomSheetBehavior.BottomSheetCallback bottomSheetCallback)
            ```

        -   #### instructionListListener

            ```
             abstract NavigationViewOptions.Builder instructionListListener(InstructionListListener instructionListListener)
            ```

        -   #### speechAnnouncementListener

            ```
             abstract NavigationViewOptions.Builder speechAnnouncementListener(SpeechAnnouncementListener speechAnnouncementListener)
            ```

        -   #### bannerInstructionsListener

            ```
             abstract NavigationViewOptions.Builder bannerInstructionsListener(BannerInstructionsListener bannerInstructionsListener)
            ```

        -   #### speechPlayer

            ```
             abstract NavigationViewOptions.Builder speechPlayer(SpeechPlayer speechPlayer)
            ```

        -   #### shouldBeep

            ```
             abstract NavigationViewOptions.Builder shouldBeep(boolean shouldBeep)
            ```

        -   #### drawOnboardMapData

            ```
             abstract NavigationViewOptions.Builder drawOnboardMapData(boolean drawMapData)
            ```

        -   #### downloadOnboardMapData

            ```
             abstract NavigationViewOptions.Builder downloadOnboardMapData(boolean downloadMapData)
            ```

        -   #### downloadOnboardMapDataOnCellular

            ```
             abstract NavigationViewOptions.Builder downloadOnboardMapDataOnCellular(boolean downloadOnboardMapDataOnCellular)
            ```

        -   #### locationEngine

            ```
             abstract NavigationViewOptions.Builder locationEngine(LocationEngine locationEngine)
            ```

        -   #### fasterRouteObserver

            ```
             abstract NavigationViewOptions.Builder fasterRouteObserver(FasterRouteObserver fasterRouteObserver)
            ```

        -   #### enableVanishingRouteLine

            ```
             abstract NavigationViewOptions.Builder enableVanishingRouteLine(boolean enableVanishingRouteLine)
            ```

            Set true to enable vanishing route line feature and false to disable

            **Parameters:**

            `enableVanishingRouteLine` - true or false

        -   #### arrivalObserver

            ```
             abstract NavigationViewOptions.Builder arrivalObserver(ArrivalObserver arrivalObserver)
            ```

            Add an ArrivalObserver to monitor the progress of arrival, include stop arrival and route arrival.

            **Parameters:**

            `arrivalObserver` - the observer instance to receive arrival callbacks

        -   #### roundingIncrement

            ```
             abstract NavigationViewOptions.Builder roundingIncrement(Integer roundingIncrement)
            ```

            Defines the increment displayed on the instruction view

            **Parameters:**

            `roundingIncrement` - displayed on the instruction view

        -   #### camera

            ```
             abstract NavigationViewOptions.Builder camera(Camera camera)
            ```

            Add Navigation Camera

            **Parameters:**

            `camera` - [Camera](./camera/Camera.md)

        -   #### puckDrawableSupplier

            ```
             abstract NavigationViewOptions.Builder puckDrawableSupplier(PuckDrawableSupplier puckDrawableSupplier)
            ```

            Add a puck drawable supplier to customize the look of the puck when navigating.

            **Parameters:**

            `puckDrawableSupplier` - the supplier for returning the appropriate drawable resource

        -   #### muteVoiceGuidance

            ```
             abstract NavigationViewOptions.Builder muteVoiceGuidance(boolean muteVoiceGuidance)
            ```

            Set true to mute the voice guidance when the Navigation starts

            **Parameters:**

            `muteVoiceGuidance` - true or false

        -   #### isFallbackAlwaysEnabled

            ```
             abstract NavigationViewOptions.Builder isFallbackAlwaysEnabled(boolean isFallbackAlwaysEnabled)
            ```

            Set false to not fallback to TTS for voice guidance when the connection is slow. The default setting is true.

            **Parameters:**

            `isFallbackAlwaysEnabled` - true or false

        -   #### navigationFeedbackOptions

            ```
             abstract NavigationViewOptions.Builder navigationFeedbackOptions(NavigationFeedbackOptions navigationFeedbackOptions)
            ```

            Set various feedback options to customize the feedback experience during and after turn-by-turn navigation.

        -   #### build

            ```
            @NonNull() abstract NavigationViewOptions build()
            ```

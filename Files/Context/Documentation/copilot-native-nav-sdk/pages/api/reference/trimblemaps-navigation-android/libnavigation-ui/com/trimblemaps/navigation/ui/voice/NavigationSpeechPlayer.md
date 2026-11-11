---
title: "NavigationSpeechPlayer 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/voice/NavigationSpeechPlayer.html"
fetched_at: "2026-11-03T23:59:12.936Z"
---

Package [com.trimblemaps.navigation.ui.voice](./package-summary.md)

## Class NavigationSpeechPlayer

-   **All Implemented Interfaces:**

    `com.trimblemaps.navigation.ui.voice.SpeechPlayer`

    * * *

    ```
    public class NavigationSpeechPlayer
     implements SpeechPlayer

    ```

    Used to play VoiceInstructionss.

    Takes a [SpeechPlayerProvider](./SpeechPlayerProvider.md) which will provide either a TrimbleMapsSpeechPlayer or AndroidSpeechPlayer based on the given language - if it is supported by our Voice API.

    TrimbleMapsSpeechPlayer requires Internet connectivity. In cases where a connection is not available, the provider will fall back to the AndroidSpeechPlayer.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public boolean` | `[isMuted](./NavigationSpeechPlayer.md#isMuted\(\))` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[NavigationSpeechPlayer](#NavigationSpeechPlayer\(com.trimblemaps.navigation.ui.voice.SpeechPlayerProvider\))([SpeechPlayerProvider](./SpeechPlayerProvider.md) speechPlayerProvider)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `boolean` | `[isMuted](./NavigationSpeechPlayer.md#isMuted\(\))()` | Returns the current muted state of the player. |
        | `void` | `[setMuted](./NavigationSpeechPlayer.md#setMuted\(boolean\))(boolean isMuted)` | Mutes or un-mutes the [SpeechPlayer](./SpeechPlayer.md). |
        | `void` | `[play](./NavigationSpeechPlayer.md#play\(com.trimblemaps.api.directions.v1.models.VoiceInstructions\))(VoiceInstructions voiceInstructions)` | Plays the given VoiceInstructions. |
        | `void` | `[onOffRoute](./NavigationSpeechPlayer.md#onOffRoute\(\))()` | Optional method to implement in an OffRouteObserver. |
        | `void` | `[onDestroy](./NavigationSpeechPlayer.md#onDestroy\(\))()` | Required method to implement in [onDestroy](https://developer.android.com/reference/kotlin/androidx/fragment/app/FragmentActivity.html#ondestroy) or [onDestroy](../internal/feedback/FeedbackDetailsFragment.md#onDestroy\(\)). |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### NavigationSpeechPlayer

            ```
            NavigationSpeechPlayer(SpeechPlayerProvider speechPlayerProvider)
            ```

    -   ### Method Detail

        -   #### isMuted

            ```
             boolean isMuted()
            ```

            Returns the current muted state of the player.

        -   #### setMuted

            ```
             void setMuted(boolean isMuted)
            ```

            Mutes or un-mutes the [SpeechPlayer](./SpeechPlayer.md).

            If an announcement is playing at the time this method is called, the announcement will be stopped immediately.

            **Parameters:**

            `isMuted` - true to mute, false to un-mute

        -   #### play

            ```
             void play(VoiceInstructions voiceInstructions)
            ```

            Plays the given VoiceInstructions.

            **Parameters:**

            `voiceInstructions` - with SSML and normal announcement text

        -   #### onOffRoute

            ```
             void onOffRoute()
            ```

            Optional method to implement in an OffRouteObserver.

            During an off-route scenario, you can use this method to cancel existing announcements without completely muting the player.

        -   #### onDestroy

            ```
             void onDestroy()
            ```

            Required method to implement in [onDestroy](https://developer.android.com/reference/kotlin/androidx/fragment/app/FragmentActivity.html#ondestroy) or [onDestroy](../internal/feedback/FeedbackDetailsFragment.md#onDestroy\(\)).

            Ensures the player is properly shutdown and finishes any running announcements.

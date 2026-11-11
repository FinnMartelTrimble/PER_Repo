---
title: "SpeechPlayer 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/voice/SpeechPlayer.html"
fetched_at: "2026-11-03T23:59:14.361Z"
---

Package [com.trimblemaps.navigation.ui.voice](./package-summary.md)

## Interface SpeechPlayer

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface SpeechPlayer

    ```

    Defines a contract for speech players used in [NavigationView](../NavigationView.md).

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
        | `abstract void` | `[play](./SpeechPlayer.md#play\(com.trimblemaps.api.directions.v1.models.VoiceInstructions\))(VoiceInstructions speechAnnouncement)` | Will play the given string speechAnnouncement. |
        | `abstract boolean` | `[isMuted](./SpeechPlayer.md#isMuted\(\))()` |  |
        | `abstract void` | `[setMuted](./SpeechPlayer.md#setMuted\(boolean\))(boolean isMuted)` | Will determine if voice announcements will be played or not. |
        | `abstract void` | `[onOffRoute](./SpeechPlayer.md#onOffRoute\(\))()` | Used in off-route scenarios to stop current announcement (if playing) and voice a rerouting cue. |
        | `abstract void` | `[onDestroy](./SpeechPlayer.md#onDestroy\(\))()` | Used to stop and release the media (if needed). |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### play

            ```
             abstract void play(VoiceInstructions speechAnnouncement)
            ```

            Will play the given string speechAnnouncement. If a voice speechAnnouncement is already playing or other speechAnnouncement are already queued, the given speechAnnouncement will be queued to play after.

            **Parameters:**

            `speechAnnouncement` - with voice speechAnnouncement data.

        -   #### isMuted

            ```
             abstract boolean isMuted()
            ```

        -   #### setMuted

            ```
             abstract void setMuted(boolean isMuted)
            ```

            Will determine if voice announcements will be played or not.

            If called while an announcement is currently playing, the announcement should end immediately and any announcements queued should be cleared.

            **Parameters:**

            `isMuted` - true if should be muted, false if should not

        -   #### onOffRoute

            ```
             abstract void onOffRoute()
            ```

            Used in off-route scenarios to stop current announcement (if playing) and voice a rerouting cue.

        -   #### onDestroy

            ```
             abstract void onDestroy()
            ```

            Used to stop and release the media (if needed).

---
title: "SpeechAnnouncementListener 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/listeners/SpeechAnnouncementListener.html"
fetched_at: "2026-11-03T23:59:04.882Z"
---

Package [com.trimblemaps.navigation.ui.listeners](./package-summary.md)

## Interface SpeechAnnouncementListener

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface SpeechAnnouncementListener

    ```

    This listener will be triggered when a voice announcement is about to be voiced.

    The listener gives you the option to override any values and pass as the return value, which will be the value used for the voice announcement.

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
        | `abstract VoiceInstructions` | `[willVoice](./SpeechAnnouncementListener.md#willVoice\(com.trimblemaps.api.directions.v1.models.VoiceInstructions\))(VoiceInstructions announcement)` | Listener tied to voice announcements that are about to be voiced. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### willVoice

            ```
            @NonNull() abstract VoiceInstructions willVoice(VoiceInstructions announcement)
            ```

            Listener tied to voice announcements that are about to be voiced.

            To prevent the given announcement from being announced, you can return null and it will be ignored.

            If the `SpeechAnnouncement#ssmlAnnouncement` is malformed, the [SpeechPlayer](../voice/SpeechPlayer.md) will fall back to what is included in the `SpeechAnnouncement#announcement` with [android.speech.tts.TextToSpeech](https://developer.android.com/reference/kotlin/android/speech/tts/TextToSpeech.html).

            **Parameters:**

            `announcement` - about to be announced

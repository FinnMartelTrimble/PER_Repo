---
title: "VoiceInstruction"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/VoiceInstruction.html"
fetched_at: "2026-11-04T00:01:30.823Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class VoiceInstruction

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class VoiceInstruction
     implements Serializable

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[ssmlAnnouncement](./VoiceInstruction.md#ssmlAnnouncement)` |  |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[announcement](./VoiceInstruction.md#announcement)` |  |
        | `public final float` | `[remainingStepDistance](./VoiceInstruction.md#remainingStepDistance)` |  |
        | `public final int` | `[index](./VoiceInstruction.md#index)` |  |
        | `public final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[restricted](./VoiceInstruction.md#restricted)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[VoiceInstruction](#VoiceInstruction\(java.lang.String,java.lang.String,float,int,java.lang.Boolean\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) ssmlAnnouncement, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) announcement, float remainingStepDistance, int index, [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) restricted)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getSsmlAnnouncement](./VoiceInstruction.md#getSsmlAnnouncement\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getAnnouncement](./VoiceInstruction.md#getAnnouncement\(\))()` |  |
        | `float` | `[getRemainingStepDistance](./VoiceInstruction.md#getRemainingStepDistance\(\))()` |  |
        | `int` | `[getIndex](./VoiceInstruction.md#getIndex\(\))()` |  |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[getRestricted](./VoiceInstruction.md#getRestricted\(\))()` |  |
        | `boolean` | `[equals](./VoiceInstruction.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./VoiceInstruction.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./VoiceInstruction.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### VoiceInstruction

            ```
            VoiceInstruction(String ssmlAnnouncement, String announcement, float remainingStepDistance, int index, Boolean restricted)
            ```

    -   ### Method Detail

        -   #### getSsmlAnnouncement

            ```
            @NonNull() String getSsmlAnnouncement()
            ```

        -   #### getAnnouncement

            ```
            @NonNull() String getAnnouncement()
            ```

        -   #### getRemainingStepDistance

            ```
             float getRemainingStepDistance()
            ```

        -   #### getIndex

            ```
             int getIndex()
            ```

        -   #### getRestricted

            ```
            @Nullable() Boolean getRestricted()
            ```

        -   #### equals

            ```
             boolean equals(Object object)
            ```

        -   #### hashCode

            ```
             int hashCode()
            ```

        -   #### toString

            ```
             String toString()
            ```

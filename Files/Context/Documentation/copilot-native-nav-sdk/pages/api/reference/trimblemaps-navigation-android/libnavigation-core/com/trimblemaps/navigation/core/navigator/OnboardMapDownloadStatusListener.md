---
title: "OnboardMapDownloadStatusListener 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/navigator/OnboardMapDownloadStatusListener.html"
fetched_at: "2026-11-03T23:53:49.406Z"
---

Package [com.trimblemaps.navigation.core.navigator](./package-summary.md)

## Interface OnboardMapDownloadStatusListener

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface OnboardMapDownloadStatusListener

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
        | `abstract void` | `[onNewMapDownloadStatus](./OnboardMapDownloadStatusListener.md#onNewMapDownloadStatus\(com.trimblemaps.navigation.core.navigator.OnboardMapDownloadStatusType,java.lang.String\))([OnboardMapDownloadStatusType](./OnboardMapDownloadStatusType.md) status, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) message)` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### onNewMapDownloadStatus

            ```
             abstract void onNewMapDownloadStatus(OnboardMapDownloadStatusType status, String message)
            ```

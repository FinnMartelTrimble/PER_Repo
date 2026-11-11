---
title: "NativeLibraryLoader 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/NativeLibraryLoader.html"
fetched_at: "2026-11-03T23:53:29.203Z"
---

Package [com.trimblemaps.navigation.core](./package-summary.md)

## Class NativeLibraryLoader

-   **All Implemented Interfaces:**

    * * *

    ```
    public class NativeLibraryLoader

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
        | `[NativeLibraryLoader](#NativeLibraryLoader\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `static void` | `[addMapDataListener](./NativeLibraryLoader.md#addMapDataListener\(com.trimblemaps.navigation.core.navigator.OnboardMapDataListener\))([OnboardMapDataListener](./navigator/OnboardMapDataListener.md) listener)` |  |
        | `static void` | `[addMapDataStatusListener](./NativeLibraryLoader.md#addMapDataStatusListener\(com.trimblemaps.navigation.core.navigator.OnboardMapDownloadStatusListener\))([OnboardMapDownloadStatusListener](./navigator/OnboardMapDownloadStatusListener.md) listener)` |  |
        | `static void` | `[removeMapDataStatusListener](./NativeLibraryLoader.md#removeMapDataStatusListener\(com.trimblemaps.navigation.core.navigator.OnboardMapDownloadStatusListener\))([OnboardMapDownloadStatusListener](./navigator/OnboardMapDownloadStatusListener.md) listener)` |  |
        | `static void` | `[log](./NativeLibraryLoader.md#log\(java.lang.String,java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) fileName, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) message)` |  |
        | `static void` | `[setNetworkConnectivity](./NativeLibraryLoader.md#setNetworkConnectivity\(boolean,int\))(boolean isConnected, int type)` |  |
        | `static void` | `[stopMapDownloads](./NativeLibraryLoader.md#stopMapDownloads\(\))()` |  |
        | `static void` | `[load](./NativeLibraryLoader.md#load\(com.trimblemaps.navigation.base.options.NavigationOptions\))(NavigationOptions navigationOptions)` |  |
        | `static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getStorageDir](./NativeLibraryLoader.md#getStorageDir\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### NativeLibraryLoader

            ```
            NativeLibraryLoader()
            ```

    -   ### Method Detail

        -   #### addMapDataListener

            ```
             static void addMapDataListener(OnboardMapDataListener listener)
            ```

        -   #### addMapDataStatusListener

            ```
             static void addMapDataStatusListener(OnboardMapDownloadStatusListener listener)
            ```

        -   #### removeMapDataStatusListener

            ```
             static void removeMapDataStatusListener(OnboardMapDownloadStatusListener listener)
            ```

        -   #### log

            ```
             static void log(String fileName, String message)
            ```

        -   #### setNetworkConnectivity

            ```
             static void setNetworkConnectivity(boolean isConnected, int type)
            ```

        -   #### stopMapDownloads

            ```
             static void stopMapDownloads()
            ```

        -   #### load

            ```
             static void load(NavigationOptions navigationOptions)
            ```

        -   #### getStorageDir

            ```
             static String getStorageDir()
            ```

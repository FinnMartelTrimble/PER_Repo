---
title: "Class ConnectivityReceiver"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/net/ConnectivityReceiver.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:46.488Z"
---
Package [com.trimblemaps.mapsdk.net](../package-summary/index.md)

# Class ConnectivityReceiver

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

android.content.BroadcastReceiver

com.trimblemaps.mapsdk.net.ConnectivityReceiver

* * *

public class ConnectivityReceiver extends android.content.BroadcastReceiver

Interface definition for a callback to be invoked when connectivity changes. Not public api.

-   ## Nested Class Summary

    ## Nested classes/interfaces inherited from class android.content.BroadcastReceiver

    `android.content.BroadcastReceiver.PendingResult`

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[activate](./index.md#activate\(\))()` |
    Activates the connectivity receiver.

     |
    | `void` | `[addListener](./index.md#addListener\(com.trimblemaps.mapsdk.net.ConnectivityListener\))([ConnectivityListener](../ConnectivityListener/index.md) listener)` |

    Add a listener to be notified

     |
    | `void` | `[addOnlineDataRequestedWhenOfflineListener](./index.md#addOnlineDataRequestedWhenOfflineListener\(com.trimblemaps.mapsdk.net.OnlineDataRequestedWhenOfflineListener\))([OnlineDataRequestedWhenOfflineListener](../OnlineDataRequestedWhenOfflineListener/index.md) listener)` |   |
    | `void` | `[deactivate](./index.md#deactivate\(\))()` |

    Deactivates the connectivity receiver.

     |
    | `[Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")` | `[getConnectivityOverride](./index.md#getConnectivityOverride\(\))()` |   |
    | `[List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getWifiBlackList](./index.md#getWifiBlackList\(\))()` |

    Get wifi ssid blacklist

     |
    | `[List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getWifiWhiteList](./index.md#getWifiWhiteList\(\))()` |

    Get wifi ssid whitelist

     |
    | `static [ConnectivityReceiver](./index.md)` | `[instance](./index.md#instance\(android.content.Context\))(android.content.Context context)` |

    Get a single instance of ConnectivityReceiver.

     |
    | `boolean` | `[isCapabilitiesMonitoringAvailable](./index.md#isCapabilitiesMonitoringAvailable\(\))()` |   |
    | `boolean` | `[isConnected](./index.md#isConnected\(\))()` |

    Get current connectivity state

     |
    | `boolean` | `[isWifiOnly](./index.md#isWifiOnly\(\))()` |

    Get wifi only setting

     |
    | `void` | `[onReceive](./index.md#onReceive\(android.content.Context,android.content.Intent\))(android.content.Context context, android.content.Intent intent)` |  |
    | `void` | `[removeListener](./index.md#removeListener\(com.trimblemaps.mapsdk.net.ConnectivityListener\))([ConnectivityListener](../ConnectivityListener/index.md) listener)` |

    Remove a listener

     |
    | `void` | `[removeOnlineDataRequestedWhenOfflineListener](./index.md#removeOnlineDataRequestedWhenOfflineListener\(com.trimblemaps.mapsdk.net.OnlineDataRequestedWhenOfflineListener\))([OnlineDataRequestedWhenOfflineListener](../OnlineDataRequestedWhenOfflineListener/index.md) listener)` |   |
    | `void` | `[setConnected](./index.md#setConnected\(java.lang.Boolean\))([Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") connected)` |

    Overwrites system connectivity state.

     |
    | `void` | `[setShouldPromptForOnline](./index.md#setShouldPromptForOnline\(boolean\))(boolean shouldPromptForOnline)` |

    Sets whether or not to trigger the OnlineDataRequestedWhileOfflineCallback when setConnected() is set to false but the map would need more data to render the onscreen map

     |
    | `void` | `[setWifiBlackList](./index.md#setWifiBlackList\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")> blackList)` |

    Sets WiFi SSID black list

     |
    | `void` | `[setWifiOnly](./index.md#setWifiOnly\(boolean\))(boolean wifiOnly)` |

    Sets whether or not map data should only we downloaded on wifi

     |
    | `void` | `[setWifiWhiteList](./index.md#setWifiWhiteList\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/List.html "class or interface in java.util")<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")> whiteList)` |

    Sets WiFi SSID white list

     |
    | `boolean` | `[shouldPromptForOnline](./index.md#shouldPromptForOnline\(\))()` |   |

    ### Methods inherited from class android.content.BroadcastReceiver

    `abortBroadcast, clearAbortBroadcast, getAbortBroadcast, getDebugUnregister, getResultCode, getResultData, getResultExtras, getSentFromPackage, getSentFromUid, goAsync, isInitialStickyBroadcast, isOrderedBroadcast, peekService, setDebugUnregister, setOrderedHint, setResult, setResultCode, setResultData, setResultExtras`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details

    -   ### instance

        ```
        public static ConnectivityReceiver instance(@NonNull android.content.Context context)
        ```

        Get a single instance of ConnectivityReceiver.

        -   **Parameters:** `context` - the context to extract the application context from
        -   **Returns:** single instance of ConnectivityReceiver

    -   ### activate

        ```
        @UiThread public void activate()
        ```

        Activates the connectivity receiver.

        if the underlying connectivity receiver isn't active, register the connectivity receiver.

    -   ### deactivate

        ```
        @UiThread public void deactivate()
        ```

        Deactivates the connectivity receiver.

        if no other components are listening, unregister the underlying connectivity receiver.

    -   ### onReceive

        ```
        public void onReceive(@NonNull android.content.Context context, android.content.Intent intent)
        ```

        -   **Specified by:** `onReceive` in class `android.content.BroadcastReceiver`

    -   ### setConnected

        ```
        public void setConnected(Boolean connected)
        ```

        Overwrites system connectivity state. To set, use [`TrimbleMaps.setConnected(Boolean)`](../../TrimbleMaps/index.md#setConnected\(java.lang.Boolean\)).

        -   **Parameters:** `connected` - flag to determine the connectivity state, true for connected, false for disconnected, and null for ConnectivityManager to determine.

    -   ### setWifiOnly

        ```
        public void setWifiOnly(boolean wifiOnly)
        ```

        Sets whether or not map data should only we downloaded on wifi

        -   **Parameters:** `wifiOnly` - whether or not map data should only we downloaded on wifi

    -   ### setShouldPromptForOnline

        ```
        public void setShouldPromptForOnline(boolean shouldPromptForOnline)
        ```

        Sets whether or not to trigger the OnlineDataRequestedWhileOfflineCallback when setConnected() is set to false but the map would need more data to render the onscreen map

        -   **Parameters:** `shouldPromptForOnline` - whether or not to prompt if offline and missing tiles

    -   ### setWifiWhiteList

        ```
        public void setWifiWhiteList(@Nullable List<String> whiteList)
        ```

        Sets WiFi SSID white list

        -   **Parameters:** `whiteList` - A list of SSIDs that will be allowed when on WiFi

    -   ### setWifiBlackList

        ```
        public void setWifiBlackList(@Nullable List<String> blackList)
        ```

        Sets WiFi SSID black list

        -   **Parameters:** `blackList` - A list of SSIDs that will not be allowed when on WiFi

    -   ### addListener

        ```
        public void addListener(@NonNull ConnectivityListener listener)
        ```

        Add a listener to be notified

        -   **Parameters:** `listener` - the listener to add

    -   ### addOnlineDataRequestedWhenOfflineListener

        ```
        public void addOnlineDataRequestedWhenOfflineListener(@NonNull OnlineDataRequestedWhenOfflineListener listener)
        ```

    -   ### removeListener

        ```
        public void removeListener(@NonNull ConnectivityListener listener)
        ```

        Remove a listener

        -   **Parameters:** `listener` - the listener to remove

    -   ### removeOnlineDataRequestedWhenOfflineListener

        ```
        public void removeOnlineDataRequestedWhenOfflineListener(@NonNull OnlineDataRequestedWhenOfflineListener listener)
        ```

    -   ### isConnected

        ```
        public boolean isConnected()
        ```

        Get current connectivity state

        -   **Returns:** true if connected

    -   ### isWifiOnly

        ```
        public boolean isWifiOnly()
        ```

        Get wifi only setting

        -   **Returns:** true if connected

    -   ### shouldPromptForOnline

        ```
        public boolean shouldPromptForOnline()
        ```

    -   ### getConnectivityOverride

        ```
        public Boolean getConnectivityOverride()
        ```

    -   ### getWifiWhiteList

        ```
        public List<String> getWifiWhiteList()
        ```

        Get wifi ssid whitelist

        -   **Returns:** wifi whitelist

    -   ### getWifiBlackList

        ```
        public List<String> getWifiBlackList()
        ```

        Get wifi ssid blacklist

        -   **Returns:** wifi blacklist

    -   ### isCapabilitiesMonitoringAvailable

        ```
        public boolean isCapabilitiesMonitoringAvailable()
        ```

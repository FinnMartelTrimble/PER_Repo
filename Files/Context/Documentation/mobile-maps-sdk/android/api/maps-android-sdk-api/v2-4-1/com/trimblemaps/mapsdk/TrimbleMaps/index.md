---
title: "Class TrimbleMaps"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/TrimbleMaps.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:45:51.865Z"
---
Package [com.trimblemaps.mapsdk](../package-summary/index.md)

# Class TrimbleMaps

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.TrimbleMaps

* * *

@UiThread public final class TrimbleMaps extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

The entry point to initialize the TrimbleMaps Android SDK.

Obtain a reference by calling . Usually this class is configured in Application#onCreate() and is responsible for the active API key, application context, and connectivity state.

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `static android.content.Context` | `[getApplicationContext](./index.md#getApplicationContext\(\))()` |
    Application context

     |
    | `static [TrimbleMaps](./index.md)` | `[getInstance](./index.md#getInstance\(android.content.Context\))(android.content.Context context)` |

    Get an instance of TrimbleMaps.

     |
    | `static [TrimbleMaps](./index.md)` | `[getInstance](./index.md#getInstance\(android.content.Context,com.trimblemaps.account.models.TrimbleMapsAccount,com.trimblemaps.mapsdk.WellKnownTileServer\))(android.content.Context context, com.trimblemaps.account.models.TrimbleMapsAccount account, [WellKnownTileServer](../WellKnownTileServer/index.md) tileServer)` |

    Get an instance of TrimbleMaps.

     |
    | `static [ModuleProvider](../ModuleProvider/index.md)` | `[getModuleProvider](./index.md#getModuleProvider\(\))()` |

    Get the module provider

     |
    | `static [DefaultStyle](../util/DefaultStyle/index.md)` | `[getPredefinedStyle](./index.md#getPredefinedStyle\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") name)` |

    Get predefined style by name

     |
    | `static [DefaultStyle](../util/DefaultStyle/index.md)[]` | `[getPredefinedStyles](./index.md#getPredefinedStyles\(\))()` |

    Get all pre-defined styles

     |
    | `static [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getRegion](./index.md#getRegion\(\))()` |   |
    | `static [TileServerOptions](../util/TileServerOptions/index.md)` | `[getTileServerOptions](./index.md#getTileServerOptions\(\))()` |

    Get tile server configuration.

     |
    | `static boolean` | `[hasInstance](./index.md#hasInstance\(\))()` |

    Internal use.

     |
    | `static [Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")` | `[isConnected](./index.md#isConnected\(\))()` |

    Determines whether we have an internet connection available.

     |
    | `static void` | `[setConnected](./index.md#setConnected\(java.lang.Boolean\))([Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") connected)` |

    Manually sets the connectivity state of the app.

     |
    | `static void` | `[setModuleProvider](./index.md#setModuleProvider\(com.trimblemaps.mapsdk.ModuleProvider\))([ModuleProvider](../ModuleProvider/index.md) provider)` |

    Set the module provider.

     |
    | `static void` | `[throwIfApiKeyInvalid](./index.md#throwIfApiKeyInvalid\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") apiKey)` |

    Throws exception when access token is invalid

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details

    -   ### getInstance

        ```
        @UiThread @NonNull public static TrimbleMaps getInstance(@NonNull android.content.Context context)
        ```

        Get an instance of TrimbleMaps.

        This class manages the API key, application context, and connectivity state.

        -   **Parameters:** `context` - Android context which holds or is an application context
        -   **Returns:** the single instance of TrimbleMaps

    -   ### getInstance

        ```
        @UiThread @NonNull public static TrimbleMaps getInstance(@NonNull android.content.Context context, @NonNull com.trimblemaps.account.models.TrimbleMapsAccount account, WellKnownTileServer tileServer)
        ```

        Get an instance of TrimbleMaps.

        This class manages the account, application context, and connectivity state.

        -   **Parameters:** `context` - Android context which holds or is an application context
        -   **Returns:** the single instance of TrimbleMaps

    -   ### getTileServerOptions

        ```
        @Nullable public static TileServerOptions getTileServerOptions()
        ```

        Get tile server configuration.

    -   ### getPredefinedStyles

        ```
        @Nullable public static DefaultStyle[] getPredefinedStyles()
        ```

        Get all pre-defined styles

        -   **Returns:** Array of predefined styles

    -   ### getPredefinedStyle

        ```
        @Nullable public static DefaultStyle getPredefinedStyle(String name)
        ```

        Get predefined style by name

        -   **Returns:** Predefined style if found

    -   ### getRegion

        ```
        @Nullable public static String getRegion()
        ```

    -   ### getApplicationContext

        ```
        @NonNull public static android.content.Context getApplicationContext()
        ```

        Application context

        -   **Returns:** the application context

    -   ### setConnected

        ```
        public static void setConnected(Boolean connected)
        ```

        Manually sets the connectivity state of the app. This is useful for apps which control their own connectivity state and want to bypass any checks to the ConnectivityManager.

        -   **Parameters:** `connected` - flag to determine the connectivity state, true for connected, false for disconnected, and null for ConnectivityManager to determine.

    -   ### isConnected

        ```
        public static Boolean isConnected()
        ```

        Determines whether we have an internet connection available. Please do not rely on this method in your apps. This method is used internally by the SDK.

        -   **Returns:** true if there is an internet connection, false otherwise

    -   ### getModuleProvider

        ```
        @NonNull public static ModuleProvider getModuleProvider()
        ```

        Get the module provider

        -   **Returns:** moduleProvider

    -   ### setModuleProvider

        ```
        public static void setModuleProvider(ModuleProvider provider)
        ```

        Set the module provider. Call this as soon as possible.

        -   **Parameters:** `provider` - The ModuleProvider instance to set

    -   ### throwIfApiKeyInvalid

        ```
        public static void throwIfApiKeyInvalid(@Nullable String apiKey)
        ```

        Throws exception when access token is invalid

    -   ### hasInstance

        ```
        public static boolean hasInstance()
        ```

        Internal use. Check if the `INSTANCE` is present.

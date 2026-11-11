---
title: "ContextEx"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/internal/extensions/ContextEx.html"
fetched_at: "2026-11-03T23:55:55.773Z"
---

Package [com.trimblemaps.navigation.base.internal.extensions](./package-summary.md)

## Class ContextEx

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class ContextEx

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
        | `final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[inferDeviceLanguage](./ContextEx.md#inferDeviceLanguage\(android.content.Context\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) $self)` | Returns the device language to default to if no locale was specified |
        | `final static [Locale](https://developer.android.com/reference/kotlin/java/util/Locale.html)` | `[inferDeviceLocale](./ContextEx.md#inferDeviceLocale\(android.content.Context\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) $self)` | Returns the device locale for which to use as a default if no language is specified |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### inferDeviceLanguage

            ```
             final static String inferDeviceLanguage(Context $self)
            ```

            Returns the device language to default to if no locale was specified

        -   #### inferDeviceLocale

            ```
             final static Locale inferDeviceLocale(Context $self)
            ```

            Returns the device locale for which to use as a default if no language is specified

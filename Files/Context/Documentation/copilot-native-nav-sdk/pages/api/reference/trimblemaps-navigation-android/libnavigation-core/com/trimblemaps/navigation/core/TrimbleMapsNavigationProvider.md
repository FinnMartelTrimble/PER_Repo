---
title: "TrimbleMapsNavigationProvider 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/TrimbleMapsNavigationProvider.html"
fetched_at: "2026-11-03T23:53:41.779Z"
---

Package [com.trimblemaps.navigation.core](./package-summary.md)

## Object TrimbleMapsNavigationProvider

-   **All Implemented Interfaces:**

    * * *

    ```
    @UiThread()
    public class TrimbleMapsNavigationProvider

    ```

    Singleton responsible for ensuring there is only one TrimbleMapsNavigation instance.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final static [TrimbleMapsNavigationProvider](./TrimbleMapsNavigationProvider.md)` | `[INSTANCE](./TrimbleMapsNavigationProvider.md#INSTANCE)` |  |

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
        | `final static [TrimbleMapsNavigation](./TrimbleMapsNavigation.md)` | `[create](./TrimbleMapsNavigationProvider.md#create\(com.trimblemaps.navigation.base.options.NavigationOptions\))(NavigationOptions navigationOptions)` | Create TrimbleMapsNavigation with provided options. |
        | `final static [TrimbleMapsNavigation](./TrimbleMapsNavigation.md)` | `[retrieve](./TrimbleMapsNavigationProvider.md#retrieve\(\))()` | Retrieve TrimbleMapsNavigation instance. |
        | `final static [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[destroy](./TrimbleMapsNavigationProvider.md#destroy\(\))()` | Destroy TrimbleMapsNavigation when your process/activity exits. |
        | `final static [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isCreated](./TrimbleMapsNavigationProvider.md#isCreated\(\))()` | Check if TrimbleMapsNavigation is created. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### create

            ```
             final static TrimbleMapsNavigation create(NavigationOptions navigationOptions)
            ```

            Create TrimbleMapsNavigation with provided options. Should be called before [retrieve](./TrimbleMapsNavigationProvider.md#retrieve\(\))

        -   #### retrieve

            ```
             final static TrimbleMapsNavigation retrieve()
            ```

            Retrieve TrimbleMapsNavigation instance. Should be called after [create](./TrimbleMapsNavigationProvider.md#create\(com.trimblemaps.navigation.base.options.NavigationOptions\)).

        -   #### destroy

            ```
             final static Unit destroy()
            ```

            Destroy TrimbleMapsNavigation when your process/activity exits.

        -   #### isCreated

            ```
             final static Boolean isCreated()
            ```

            Check if TrimbleMapsNavigation is created.

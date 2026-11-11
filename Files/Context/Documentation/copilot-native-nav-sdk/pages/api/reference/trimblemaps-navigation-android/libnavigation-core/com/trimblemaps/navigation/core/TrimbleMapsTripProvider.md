---
title: "TrimbleMapsTripProvider 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/TrimbleMapsTripProvider.html"
fetched_at: "2026-11-03T23:53:27.207Z"
---

Package [com.trimblemaps.navigation.core](./package-summary.md)

## Object TrimbleMapsTripProvider

-   **All Implemented Interfaces:**

    * * *

    ```
    @UiThread()
    public class TrimbleMapsTripProvider

    ```

    Singleton responsible for ensuring there is only one active TrimbleMapsTrip instance.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final static [TrimbleMapsTripProvider](./TrimbleMapsTripProvider.md)` | `[INSTANCE](./TrimbleMapsTripProvider.md#INSTANCE)` |  |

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
        | `final static [TrimbleMapsTrip](./TrimbleMapsTrip.md)` | `[create](./TrimbleMapsTripProvider.md#create\(\))()` | Create TrimbleMapsTrip with provided options. |
        | `final static [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[activate](./TrimbleMapsTripProvider.md#activate\(com.trimblemaps.navigation.core.TrimbleMapsTrip\))([TrimbleMapsTrip](./TrimbleMapsTrip.md) trip)` |  |
        | `final static [TrimbleMapsTrip](./TrimbleMapsTrip.md)` | `[retrieve](./TrimbleMapsTripProvider.md#retrieve\(\))()` | Retrieve TrimbleMapsTrip instance. |
        | `final static [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[destroy](./TrimbleMapsTripProvider.md#destroy\(\))()` | Destroy TrimbleMapsTrip when your process/activity exits. |
        | `final static [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[isActive](./TrimbleMapsTripProvider.md#isActive\(\))()` | Check if TrimbleMapsTrip is active. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### create

            ```
             final static TrimbleMapsTrip create()
            ```

            Create TrimbleMapsTrip with provided options. Should be called before [retrieve](./TrimbleMapsTripProvider.md#retrieve\(\))

        -   #### activate

            ```
             final static Unit activate(TrimbleMapsTrip trip)
            ```

        -   #### retrieve

            ```
             final static TrimbleMapsTrip retrieve()
            ```

            Retrieve TrimbleMapsTrip instance. Should be called after [create](./TrimbleMapsTripProvider.md#create\(\)).

        -   #### destroy

            ```
             final static Unit destroy()
            ```

            Destroy TrimbleMapsTrip when your process/activity exits.

        -   #### isActive

            ```
             final static Boolean isActive()
            ```

            Check if TrimbleMapsTrip is active.

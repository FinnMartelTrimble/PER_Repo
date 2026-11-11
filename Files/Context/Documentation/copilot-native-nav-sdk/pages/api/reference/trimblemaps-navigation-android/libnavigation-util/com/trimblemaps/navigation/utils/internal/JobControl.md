---
title: "JobControl"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-util/com/trimblemaps/navigation/utils/internal/JobControl.html"
fetched_at: "2026-11-04T00:00:09.171Z"
---

Package [com.trimblemaps.navigation.utils.internal](./package-summary.md)

## Class JobControl

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class JobControl

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final Job` | `[job](./JobControl.md#job)` |  |
        | `private final CoroutineScope` | `[scope](./JobControl.md#scope)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[JobControl](#JobControl\(kotlinx.coroutines.Job,kotlinx.coroutines.CoroutineScope\))(Job job, CoroutineScope scope)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final Job` | `[getJob](./JobControl.md#getJob\(\))()` |  |
        | `final CoroutineScope` | `[getScope](./JobControl.md#getScope\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### JobControl

            ```
            JobControl(Job job, CoroutineScope scope)
            ```

    -   ### Method Detail

        -   #### getJob

            ```
             final Job getJob()
            ```

        -   #### getScope

            ```
             final CoroutineScope getScope()
            ```

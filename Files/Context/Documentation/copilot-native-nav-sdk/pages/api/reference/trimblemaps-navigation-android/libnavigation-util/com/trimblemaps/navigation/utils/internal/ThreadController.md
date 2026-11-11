---
title: "ThreadController"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-util/com/trimblemaps/navigation/utils/internal/ThreadController.html"
fetched_at: "2026-11-04T00:00:11.281Z"
---

Package [com.trimblemaps.navigation.utils.internal](./package-summary.md)

## Object ThreadController

-   **All Implemented Interfaces:**

    * * *

    ```
    public class ThreadController

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final CoroutineDispatcher` | `[IODispatcher](./ThreadController.md#IODispatcher)` |  |
        | `public final static [ThreadController](./ThreadController.md)` | `[INSTANCE](./ThreadController.md#INSTANCE)` |  |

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
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[init](./ThreadController.md#init\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[cancelAllNonUICoroutines](./ThreadController.md#cancelAllNonUICoroutines\(\))()` | This method cancels all coroutines that are children of io and navigator jobs. |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[cancelAllUICoroutines](./ThreadController.md#cancelAllUICoroutines\(\))()` | This method cancels all coroutines that are children of this job. |
        | `final [JobControl](./JobControl.md)` | `[getIOScopeAndRootJob](./ThreadController.md#getIOScopeAndRootJob\(\))()` | This method creates a Job object that is a child of the ioRootJob. |
        | `final [JobControl](./JobControl.md)` | `[getMainScopeAndRootJob](./ThreadController.md#getMainScopeAndRootJob\(\))()` | Same as [getIOScopeAndRootJob](./ThreadController.md#getIOScopeAndRootJob\(\)), but using the MainThread dispatcher. |
        | `final CoroutineDispatcher` | `[getIODispatcher](./ThreadController.md#getIODispatcher\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### init

            ```
             final Unit init()
            ```

        -   #### cancelAllNonUICoroutines

            ```
             final Unit cancelAllNonUICoroutines()
            ```

            This method cancels all coroutines that are children of io and navigator jobs. The call affects all coroutines that where started via ThreadController.ioScope.launch() and ThreadController.navigatorScope.launch(). It is basically a kill switch for all non-UI scoped coroutines.

        -   #### cancelAllUICoroutines

            ```
             final Unit cancelAllUICoroutines()
            ```

            This method cancels all coroutines that are children of this job. The call affects all coroutines that where started via ThreadController.mainScope.launch(). It is basically a kill switch for all UI scoped coroutines.

        -   #### getIOScopeAndRootJob

            ```
             final JobControl getIOScopeAndRootJob()
            ```

            This method creates a Job object that is a child of the ioRootJob. Using this job a CoroutineScope is created. The return object is the [JobControl](./JobControl.md) data class. This data class contains both the new Job object and the CoroutineScope that uses the Job object. This construct allows the caller to cancel all coroutines created from the returned CoroutineScope. Example: val jobController:JobController = ThreadController.getIOScopeAndRootJob() val job\_1 = jobController.ioScope.launch{ doSomethingUsefull\_1()} val job\_2 = jobController.ioScope.launch{ doSomethingUsefull\_2()} val job\_3 = jobController.ioScope.launch{ doSomethingUsefull\_3()} val job\_4 = jobController.ioScope.launch{ doSomethingUsefull\_4()}

            The code launches four coroutines. Each one becomes a parent of ThreadController.job To cancel all coroutines: jobController.job.cancel() To cancel a specific coroutine: job\_1.cancel(), etc.

        -   #### getMainScopeAndRootJob

            ```
             final JobControl getMainScopeAndRootJob()
            ```

            Same as [getIOScopeAndRootJob](./ThreadController.md#getIOScopeAndRootJob\(\)), but using the MainThread dispatcher.

        -   #### getIODispatcher

            ```
             final CoroutineDispatcher getIODispatcher()
            ```

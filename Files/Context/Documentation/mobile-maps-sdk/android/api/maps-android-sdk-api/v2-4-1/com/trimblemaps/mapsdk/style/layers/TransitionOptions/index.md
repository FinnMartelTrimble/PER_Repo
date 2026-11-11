---
title: "Class TransitionOptions"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/style/layers/TransitionOptions.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:30.666Z"
---
Package [com.trimblemaps.mapsdk.style.layers](../package-summary/index.md)

# Class TransitionOptions

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.style.layers.TransitionOptions

* * *

public class TransitionOptions extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Resembles transition property from the style specification.

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[TransitionOptions](./index.md#%3Cinit%3E\(long,long\))(long duration, long delay)` |
    Create a transition property based on duration and a delay.

     |
    | `[TransitionOptions](./index.md#%3Cinit%3E\(long,long,boolean\))(long duration, long delay, boolean enablePlacementTransitions)` |

    Create a transition property.

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `boolean` | `[equals](./index.md#equals\(java.lang.Object\))([Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") o)` |   |
    | `static [TransitionOptions](./index.md)` | `[fromTransitionOptions](./index.md#fromTransitionOptions\(long,long\))(long duration, long delay)` |
    Deprecated.

    use `fromTransitionOptions(long, long, boolean)` instead

     |
    | `long` | `[getDelay](./index.md#getDelay\(\))()` |

    Get the transition delay.

     |
    | `long` | `[getDuration](./index.md#getDuration\(\))()` |

    Get the transition duration.

     |
    | `int` | `[hashCode](./index.md#hashCode\(\))()` |   |
    | `boolean` | `[isEnablePlacementTransitions](./index.md#isEnablePlacementTransitions\(\))()` |

    Get the flag that describes whether the fade in/out symbol placement transition should be enabled.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[toString](./index.md#toString\(\))()` |   |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### TransitionOptions

        ```
        public TransitionOptions(long duration, long delay)
        ```

        Create a transition property based on duration and a delay.

        -   **Parameters:** `duration` - the duration of the transition

    -   ### TransitionOptions

        ```
        public TransitionOptions(long duration, long delay, boolean enablePlacementTransitions)
        ```

        Create a transition property.

        -   **Parameters:** `duration` - the duration of the transition

-   ## Method Details

    -   ### fromTransitionOptions

        ```
        @Deprecated public static TransitionOptions fromTransitionOptions(long duration, long delay)
        ```

        Deprecated.

        use `fromTransitionOptions(long, long, boolean)` instead

        Create a transition property based on duration and a delay.

        -   **Parameters:** `duration` - the duration of the transition
        -   **Returns:** a new transition property object

    -   ### getDuration

        ```
        public long getDuration()
        ```

        Get the transition duration.

        -   **Returns:** the transition duration

    -   ### getDelay

        ```
        public long getDelay()
        ```

        Get the transition delay.

        -   **Returns:** the transition delay

    -   ### isEnablePlacementTransitions

        ```
        public boolean isEnablePlacementTransitions()
        ```

        Get the flag that describes whether the fade in/out symbol placement transition should be enabled.

        -   **Returns:** true if the fade in/out symbol placement transition should be enabled, false otherwise

    -   ### equals

        ```
        public boolean equals(Object o)
        ```

        -   **Overrides:** `[equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`

    -   ### hashCode

        ```
        public int hashCode()
        ```

        -   **Overrides:** `[hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`

    -   ### toString

        ```
        public String toString()
        ```

        -   **Overrides:** `[toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang")` in class `[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")`

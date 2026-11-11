---
title: "Class AnimatorUtils"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/utils/AnimatorUtils.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:39.856Z"
---
Package [com.trimblemaps.mapsdk.utils](../package-summary/index.md)

# Class AnimatorUtils

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.utils.AnimatorUtils

* * *

public class AnimatorUtils extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Animator utility class.

-   ## Nested Class Summary

    Nested Classes

    | Modifier and Type | Class | Description |
    | --- | --- | --- |
    | `static interface`  | `[AnimatorUtils.OnAnimationEndListener](../AnimatorUtils.OnAnimationEndListener/index.md)` |
    An interface definition that is invoked when an animation ends.

     |

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[AnimatorUtils](./index.md#%3Cinit%3E\(\))()` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `static void` | `[alpha](./index.md#alpha\(android.view.View,float\))(android.view.View convertView, float alpha)` |
    Animate a view alpha property to a value.

     |
    | `static void` | `[alpha](./index.md#alpha\(android.view.View,float,com.trimblemaps.mapsdk.utils.AnimatorUtils.OnAnimationEndListener\))(android.view.View convertView, float alpha, [AnimatorUtils.OnAnimationEndListener](../AnimatorUtils.OnAnimationEndListener/index.md) listener)` |

    Animate a view alpha property to a value.

     |
    | `static void` | `[animate](./index.md#animate\(android.view.View,int\))(android.view.View view, int animatorRes)` |

    Animate a view from an animator resource.

     |
    | `static void` | `[animate](./index.md#animate\(android.view.View,int,int\))(android.view.View view, int animatorRes, int duration)` |

    Animate a view from an animator resource.

     |
    | `static void` | `[animate](./index.md#animate\(android.view.View,int,int,com.trimblemaps.mapsdk.utils.AnimatorUtils.OnAnimationEndListener\))(android.view.View view, int animatorRes, int duration, [AnimatorUtils.OnAnimationEndListener](../AnimatorUtils.OnAnimationEndListener/index.md) listener)` |

    Animate a view from an animator resource.

     |
    | `static void` | `[animate](./index.md#animate\(android.view.View,int,com.trimblemaps.mapsdk.utils.AnimatorUtils.OnAnimationEndListener\))(android.view.View view, int animatorRes, [AnimatorUtils.OnAnimationEndListener](../AnimatorUtils.OnAnimationEndListener/index.md) listener)` |

    Animate a view from an animator resource.

     |
    | `static void` | `[rotate](./index.md#rotate\(android.view.View,float\))(android.view.View view, float rotation)` |

    Animate a view rotation property to a value.

     |
    | `static void` | `[rotateBy](./index.md#rotateBy\(android.view.View,float\))(android.view.View view, float rotationBy)` |

    Animate a view rotation property by a value.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### AnimatorUtils

        ```
        public AnimatorUtils()
        ```

-   ## Method Details

    -   ### animate

        ```
        public static void animate(@NonNull android.view.View view, @AnimatorRes int animatorRes, @Nullable AnimatorUtils.OnAnimationEndListener listener)
        ```

        Animate a view from an animator resource.

        -   **Parameters:** `view` - the view to be animated

    -   ### animate

        ```
        public static void animate(@Nullable android.view.View view, @AnimatorRes int animatorRes, int duration, @Nullable AnimatorUtils.OnAnimationEndListener listener)
        ```

        Animate a view from an animator resource.

        -   **Parameters:** `view` - the view to be animated

    -   ### animate

        ```
        public static void animate(@NonNull android.view.View view, @AnimatorRes int animatorRes)
        ```

        Animate a view from an animator resource.

        -   **Parameters:** `view` - the view to be animated

    -   ### animate

        ```
        public static void animate(@NonNull android.view.View view, @AnimatorRes int animatorRes, int duration)
        ```

        Animate a view from an animator resource.

        -   **Parameters:** `view` - the view to be animated

    -   ### rotate

        ```
        public static void rotate(@NonNull android.view.View view, float rotation)
        ```

        Animate a view rotation property to a value.

        -   **Parameters:** `view` - the view to be rotated

    -   ### rotateBy

        ```
        public static void rotateBy(@NonNull android.view.View view, float rotationBy)
        ```

        Animate a view rotation property by a value.

        -   **Parameters:** `view` - the view to be rotated

    -   ### alpha

        ```
        public static void alpha(@NonNull android.view.View convertView, float alpha, @Nullable AnimatorUtils.OnAnimationEndListener listener)
        ```

        Animate a view alpha property to a value.

        -   **Parameters:** `convertView` - the view to be animated

    -   ### alpha

        ```
        public static void alpha(@NonNull android.view.View convertView, float alpha)
        ```

        Animate a view alpha property to a value.

        -   **Parameters:** `convertView` - the view to be animated

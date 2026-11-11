---
title: "Class TrimbleMapsAnimator<K>"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/location/TrimbleMapsAnimator.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:34.678Z"
---
Package [com.trimblemaps.mapsdk.location](../package-summary/index.md)

# Class TrimbleMapsAnimator<K>

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

android.animation.Animator

android.animation.ValueAnimator

com.trimblemaps.mapsdk.location.TrimbleMapsAnimator<K>

-   **Type Parameters:** `K` - Data type that will be animated.

-   **All Implemented Interfaces:** `android.animation.ValueAnimator.AnimatorUpdateListener`, `[Cloneable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Cloneable.html "class or interface in java.lang")`

-   **Direct Known Subclasses:** `[PulsingLocationCircleAnimator](../PulsingLocationCircleAnimator/index.md)`

* * *

public abstract class TrimbleMapsAnimator<K> extends android.animation.ValueAnimator implements android.animation.ValueAnimator.AnimatorUpdateListener

Abstract class for all of the location component animators.

-   ## Nested Class Summary

    ## Nested classes/interfaces inherited from class android.animation.ValueAnimator

    `android.animation.ValueAnimator.AnimatorUpdateListener, android.animation.ValueAnimator.DurationScaleChangeListener`

    ## Nested classes/interfaces inherited from class android.animation.Animator

    `android.animation.Animator.AnimatorPauseListener`

-   ## Field Summary

    ### Fields inherited from class android.animation.ValueAnimator

    `INFINITE, RESTART, REVERSE`

    ### Fields inherited from class android.animation.Animator

    `DURATION_INFINITE`

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[TrimbleMapsAnimator](./index.md#%3Cinit%3E\(com.trimblemaps.mapsdk.location.TrimbleMapsAnimator.AnimationsValueChangeListener,K,K,double,long\))(com.trimblemaps.mapsdk.location.TrimbleMapsAnimator.AnimationsValueChangeListener<[K](./index.md)> updateListener, [K](./index.md) target, [K](./index.md) animatedValue, double minUpdateInterval, long timeElapsed)` |   |
    | `[TrimbleMapsAnimator](./index.md#%3Cinit%3E\(K%5B%5D,com.trimblemaps.mapsdk.location.TrimbleMapsAnimator.AnimationsValueChangeListener,int\))([K](./index.md)[] values, com.trimblemaps.mapsdk.location.TrimbleMapsAnimator.AnimationsValueChangeListener<[K](./index.md)> updateListener, int maxAnimationFps)` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[makeInvalid](./index.md#makeInvalid\(\))()` |   |
    | `void` | `[onAnimationUpdate](./index.md#onAnimationUpdate\(android.animation.ValueAnimator\))(android.animation.ValueAnimator animation)` |   |

    ### Methods inherited from class android.animation.ValueAnimator

    `addUpdateListener, areAnimatorsEnabled, cancel, clone, end, getAnimatedFraction, getAnimatedValue, getAnimatedValue, getCurrentPlayTime, getDuration, getDurationScale, getFrameDelay, getInterpolator, getRepeatCount, getRepeatMode, getStartDelay, getTotalDuration, getValues, isRunning, isStarted, ofArgb, ofFloat, ofInt, ofObject, ofPropertyValuesHolder, pause, registerDurationScaleChangeListener, removeAllUpdateListeners, removeUpdateListener, resume, reverse, setCurrentFraction, setCurrentPlayTime, setDuration, setEvaluator, setFloatValues, setFrameDelay, setInterpolator, setIntValues, setObjectValues, setRepeatCount, setRepeatMode, setStartDelay, setValues, start, toString, unregisterDurationScaleChangeListener`

    ### Methods inherited from class android.animation.Animator

    `addListener, addPauseListener, getListeners, isPaused, removeAllListeners, removeListener, removePauseListener, setTarget, setupEndValues, setupStartValues`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### TrimbleMapsAnimator

        ```
        public TrimbleMapsAnimator(@NonNull @Size(min=2L) K[] values, @NonNull com.trimblemaps.mapsdk.location.TrimbleMapsAnimator.AnimationsValueChangeListener<K> updateListener, int maxAnimationFps)
        ```

    -   ### TrimbleMapsAnimator

        ```
        public TrimbleMapsAnimator(com.trimblemaps.mapsdk.location.TrimbleMapsAnimator.AnimationsValueChangeListener<K> updateListener, K target, K animatedValue, double minUpdateInterval, long timeElapsed)
        ```

-   ## Method Details

    -   ### onAnimationUpdate

        ```
        public void onAnimationUpdate(android.animation.ValueAnimator animation)
        ```

        -   **Specified by:** `onAnimationUpdate` in interface `android.animation.ValueAnimator.AnimatorUpdateListener`

    -   ### makeInvalid

        ```
        public void makeInvalid()
        ```

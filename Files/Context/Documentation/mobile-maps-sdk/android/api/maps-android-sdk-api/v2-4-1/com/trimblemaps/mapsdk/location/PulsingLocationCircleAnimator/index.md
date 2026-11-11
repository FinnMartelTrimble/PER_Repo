---
title: "Class PulsingLocationCircleAnimator"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/location/PulsingLocationCircleAnimator.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:34.316Z"
---
Package [com.trimblemaps.mapsdk.location](../package-summary/index.md)

# Class PulsingLocationCircleAnimator

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

android.animation.Animator

android.animation.ValueAnimator

[com.trimblemaps.mapsdk.location.TrimbleMapsAnimator](../TrimbleMapsAnimator/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")\>

com.trimblemaps.mapsdk.location.PulsingLocationCircleAnimator

-   **All Implemented Interfaces:** `android.animation.ValueAnimator.AnimatorUpdateListener`, `[Cloneable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Cloneable.html "class or interface in java.lang")`

* * *

public class PulsingLocationCircleAnimator extends [TrimbleMapsAnimator](../TrimbleMapsAnimator/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")\>

Manages the logic of the interpolated animation which is applied to the LocationComponent's pulsing circle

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
    | `[PulsingLocationCircleAnimator](./index.md#%3Cinit%3E\(com.trimblemaps.mapsdk.location.TrimbleMapsAnimator.AnimationsValueChangeListener,int,float\))(com.trimblemaps.mapsdk.location.TrimbleMapsAnimator.AnimationsValueChangeListener updateListener, int maxAnimationFps, float circleMaxRadius)` |   |

-   ## Method Summary

    ### Methods inherited from class com.trimblemaps.mapsdk.location.[TrimbleMapsAnimator](../TrimbleMapsAnimator/index.md)

    `[makeInvalid](../TrimbleMapsAnimator/index.md#makeInvalid\(\)), [onAnimationUpdate](../TrimbleMapsAnimator/index.md#onAnimationUpdate\(android.animation.ValueAnimator\))`

    ### Methods inherited from class android.animation.ValueAnimator

    `addUpdateListener, areAnimatorsEnabled, cancel, clone, end, getAnimatedFraction, getAnimatedValue, getAnimatedValue, getCurrentPlayTime, getDuration, getDurationScale, getFrameDelay, getInterpolator, getRepeatCount, getRepeatMode, getStartDelay, getTotalDuration, getValues, isRunning, isStarted, ofArgb, ofFloat, ofInt, ofObject, ofPropertyValuesHolder, pause, registerDurationScaleChangeListener, removeAllUpdateListeners, removeUpdateListener, resume, reverse, setCurrentFraction, setCurrentPlayTime, setDuration, setEvaluator, setFloatValues, setFrameDelay, setInterpolator, setIntValues, setObjectValues, setRepeatCount, setRepeatMode, setStartDelay, setValues, start, toString, unregisterDurationScaleChangeListener`

    ### Methods inherited from class android.animation.Animator

    `addListener, addPauseListener, getListeners, isPaused, removeAllListeners, removeListener, removePauseListener, setTarget, setupEndValues, setupStartValues`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### PulsingLocationCircleAnimator

        ```
        public PulsingLocationCircleAnimator(com.trimblemaps.mapsdk.location.TrimbleMapsAnimator.AnimationsValueChangeListener updateListener, int maxAnimationFps, float circleMaxRadius)
        ```

        -   **Parameters:** `updateListener` - the `TrimbleMapsAnimator.AnimationsValueChangeListener` associated with this animator.

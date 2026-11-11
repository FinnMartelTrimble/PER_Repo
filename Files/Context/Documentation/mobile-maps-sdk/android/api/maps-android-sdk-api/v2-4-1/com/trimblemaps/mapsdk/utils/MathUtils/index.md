---
title: "Class MathUtils"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/utils/MathUtils.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:46.952Z"
---
Package [com.trimblemaps.mapsdk.utils](../package-summary/index.md)

# Class MathUtils

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.utils.MathUtils

* * *

public class MathUtils extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[MathUtils](./index.md#%3Cinit%3E\(\))()` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `static double` | `[clamp](./index.md#clamp\(double,double,double\))(double value, double min, double max)` |
    Test a value in specified range, returning minimum if it's below, and maximum if it's above

     |
    | `static float` | `[clamp](./index.md#clamp\(float,float,float\))(float value, float min, float max)` |

    Test a value in specified range, returning minimum if it's below, and maximum if it's above

     |
    | `static double` | `[normalize](./index.md#normalize\(double,double,double,double,double\))(double x, double dataLow, double dataHigh, double normalizedLow, double normalizedHigh)` |

    Scale a value from an arbitrary range to a normalized range.

     |
    | `static double` | `[wrap](./index.md#wrap\(double,double,double\))(double value, double min, double max)` |

    Constrains value to the given range (including min, excluding max) via modular arithmetic.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### MathUtils

        ```
        public MathUtils()
        ```

-   ## Method Details

    -   ### clamp

        ```
        public static double clamp(double value, double min, double max)
        ```

        Test a value in specified range, returning minimum if it's below, and maximum if it's above

        -   **Parameters:** `value` - Value to test
        -   **Returns:** value if it's between min and max, min if it's below, max if it's above

    -   ### clamp

        ```
        public static float clamp(float value, float min, float max)
        ```

        Test a value in specified range, returning minimum if it's below, and maximum if it's above

        -   **Parameters:** `value` - Value to test
        -   **Returns:** value if it's between min and max, min if it's below, max if it's above

    -   ### wrap

        ```
        public static double wrap(double value, double min, double max)
        ```

        Constrains value to the given range (including min, excluding max) via modular arithmetic.

        Same formula as used in Core GL (wrap.hpp) std::fmod((std::fmod((value - min), d) + d), d) + min;

        -   **Parameters:** `value` - Value to wrap
        -   **Returns:** Wrapped value

    -   ### normalize

        ```
        public static double normalize(double x, double dataLow, double dataHigh, double normalizedLow, double normalizedHigh)
        ```

        Scale a value from an arbitrary range to a normalized range.

        -   **Parameters:** `x` - The value to be normalized.
        -   **Returns:** The result of the normalization.

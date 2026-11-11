---
title: "ActiveGuidanceProgress"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/ActiveGuidanceProgress.html"
fetched_at: "2026-11-04T00:00:52.177Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class ActiveGuidanceProgress

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class ActiveGuidanceProgress
     implements Serializable

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final double` | `[distanceTraveled](./ActiveGuidanceProgress.md#distanceTraveled)` |  |
        | `public final double` | `[fractionTraveled](./ActiveGuidanceProgress.md#fractionTraveled)` |  |
        | `public final double` | `[remainingDistance](./ActiveGuidanceProgress.md#remainingDistance)` |  |
        | `public final long` | `[remainingDuration](./ActiveGuidanceProgress.md#remainingDuration)` |  |
        | `public final long` | `[remainingDurationTypical](./ActiveGuidanceProgress.md#remainingDurationTypical)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[ActiveGuidanceProgress](#ActiveGuidanceProgress\(double,double,double,long,long\))(double distanceTraveled, double fractionTraveled, double remainingDistance, long remainingDuration, long remainingDurationTypical)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `double` | `[getDistanceTraveled](./ActiveGuidanceProgress.md#getDistanceTraveled\(\))()` |  |
        | `double` | `[getFractionTraveled](./ActiveGuidanceProgress.md#getFractionTraveled\(\))()` |  |
        | `double` | `[getRemainingDistance](./ActiveGuidanceProgress.md#getRemainingDistance\(\))()` |  |
        | `long` | `[getRemainingDuration](./ActiveGuidanceProgress.md#getRemainingDuration\(\))()` |  |
        | `long` | `[getRemainingDurationTypical](./ActiveGuidanceProgress.md#getRemainingDurationTypical\(\))()` |  |
        | `boolean` | `[equals](./ActiveGuidanceProgress.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./ActiveGuidanceProgress.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./ActiveGuidanceProgress.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### ActiveGuidanceProgress

            ```
            ActiveGuidanceProgress(double distanceTraveled, double fractionTraveled, double remainingDistance, long remainingDuration, long remainingDurationTypical)
            ```

    -   ### Method Detail

        -   #### getDistanceTraveled

            ```
             double getDistanceTraveled()
            ```

        -   #### getFractionTraveled

            ```
             double getFractionTraveled()
            ```

        -   #### getRemainingDistance

            ```
             double getRemainingDistance()
            ```

        -   #### getRemainingDuration

            ```
             long getRemainingDuration()
            ```

        -   #### getRemainingDurationTypical

            ```
             long getRemainingDurationTypical()
            ```

        -   #### equals

            ```
             boolean equals(Object object)
            ```

        -   #### hashCode

            ```
             int hashCode()
            ```

        -   #### toString

            ```
             String toString()
            ```

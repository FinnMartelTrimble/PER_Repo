---
title: "BannerInstruction"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/BannerInstruction.html"
fetched_at: "2026-11-04T00:00:56.396Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class BannerInstruction

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class BannerInstruction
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
        | `public final [BannerSection](./BannerSection.md)` | `[primary](./BannerInstruction.md#primary)` |  |
        | `public final [BannerSection](./BannerSection.md)` | `[view](./BannerInstruction.md#view)` |  |
        | `public final [BannerSection](./BannerSection.md)` | `[secondary](./BannerInstruction.md#secondary)` |  |
        | `public final [BannerSection](./BannerSection.md)` | `[sub](./BannerInstruction.md#sub)` |  |
        | `public final float` | `[remainingStepDistance](./BannerInstruction.md#remainingStepDistance)` |  |
        | `public final int` | `[index](./BannerInstruction.md#index)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[BannerInstruction](#BannerInstruction\(com.trimblemaps.navigator.BannerSection,com.trimblemaps.navigator.BannerSection,com.trimblemaps.navigator.BannerSection,com.trimblemaps.navigator.BannerSection,float,int\))([BannerSection](./BannerSection.md) primary, [BannerSection](./BannerSection.md) view, [BannerSection](./BannerSection.md) secondary, [BannerSection](./BannerSection.md) sub, float remainingStepDistance, int index)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[BannerSection](./BannerSection.md)` | `[getPrimary](./BannerInstruction.md#getPrimary\(\))()` |  |
        | `[BannerSection](./BannerSection.md)` | `[getView](./BannerInstruction.md#getView\(\))()` |  |
        | `[BannerSection](./BannerSection.md)` | `[getSecondary](./BannerInstruction.md#getSecondary\(\))()` |  |
        | `[BannerSection](./BannerSection.md)` | `[getSub](./BannerInstruction.md#getSub\(\))()` |  |
        | `float` | `[getRemainingStepDistance](./BannerInstruction.md#getRemainingStepDistance\(\))()` |  |
        | `int` | `[getIndex](./BannerInstruction.md#getIndex\(\))()` |  |
        | `boolean` | `[equals](./BannerInstruction.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./BannerInstruction.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./BannerInstruction.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### BannerInstruction

            ```
            BannerInstruction(BannerSection primary, BannerSection view, BannerSection secondary, BannerSection sub, float remainingStepDistance, int index)
            ```

    -   ### Method Detail

        -   #### getPrimary

            ```
            @NonNull() BannerSection getPrimary()
            ```

        -   #### getView

            ```
            @Nullable() BannerSection getView()
            ```

        -   #### getSecondary

            ```
            @Nullable() BannerSection getSecondary()
            ```

        -   #### getSub

            ```
            @Nullable() BannerSection getSub()
            ```

        -   #### getRemainingStepDistance

            ```
             float getRemainingStepDistance()
            ```

        -   #### getIndex

            ```
             int getIndex()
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

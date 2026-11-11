---
title: "BannerSection"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/BannerSection.html"
fetched_at: "2026-11-04T00:00:57.473Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class BannerSection

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class BannerSection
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
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[text](./BannerSection.md#text)` |  |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[type](./BannerSection.md#type)` |  |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[modifier](./BannerSection.md#modifier)` |  |
        | `public final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[degrees](./BannerSection.md#degrees)` |  |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[drivingSide](./BannerSection.md#drivingSide)` |  |
        | `public final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[BannerComponent](./BannerComponent.md)>` | `[components](./BannerSection.md#components)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[BannerSection](#BannerSection\(java.lang.String,java.lang.String,java.lang.String,java.lang.Integer,java.lang.String,java.util.List\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) text, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) type, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) modifier, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) degrees, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) drivingSide, [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[BannerComponent](./BannerComponent.md)> components)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getText](./BannerSection.md#getText\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getType](./BannerSection.md#getType\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getModifier](./BannerSection.md#getModifier\(\))()` |  |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getDegrees](./BannerSection.md#getDegrees\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getDrivingSide](./BannerSection.md#getDrivingSide\(\))()` |  |
        | `[List](https://developer.android.com/reference/kotlin/java/util/List.html)<[BannerComponent](./BannerComponent.md)>` | `[getComponents](./BannerSection.md#getComponents\(\))()` |  |
        | `boolean` | `[equals](./BannerSection.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./BannerSection.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./BannerSection.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### BannerSection

            ```
            BannerSection(String text, String type, String modifier, Integer degrees, String drivingSide, List<BannerComponent> components)
            ```

    -   ### Method Detail

        -   #### getText

            ```
            @NonNull() String getText()
            ```

        -   #### getType

            ```
            @Nullable() String getType()
            ```

        -   #### getModifier

            ```
            @Nullable() String getModifier()
            ```

        -   #### getDegrees

            ```
            @Nullable() Integer getDegrees()
            ```

        -   #### getDrivingSide

            ```
            @Nullable() String getDrivingSide()
            ```

        -   #### getComponents

            ```
            @Nullable() List<BannerComponent> getComponents()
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

---
title: "BannerComponent"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/BannerComponent.html"
fetched_at: "2026-11-04T00:00:54.679Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class BannerComponent

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class BannerComponent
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
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[type](./BannerComponent.md#type)` |  |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[text](./BannerComponent.md#text)` |  |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[abbr](./BannerComponent.md#abbr)` |  |
        | `public final [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[abbrPriority](./BannerComponent.md#abbrPriority)` |  |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[imageBaseurl](./BannerComponent.md#imageBaseurl)` |  |
        | `public final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[active](./BannerComponent.md#active)` |  |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[activeDirection](./BannerComponent.md#activeDirection)` |  |
        | `public final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[String](https://developer.android.com/reference/kotlin/java/lang/String.html)>` | `[directions](./BannerComponent.md#directions)` |  |
        | `public final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[imageURL](./BannerComponent.md#imageURL)` |  |
        | `public final [BannerComponentSubType](./BannerComponentSubType.md)` | `[subType](./BannerComponent.md#subType)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[BannerComponent](#BannerComponent\(java.lang.String,java.lang.String,java.lang.String,java.lang.Integer,java.lang.String,java.lang.Boolean,java.lang.String,java.util.List,java.lang.String,com.trimblemaps.navigator.BannerComponentSubType\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) type, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) text, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) abbr, [Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) abbrPriority, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) imageBaseurl, [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) active, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) activeDirection, [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[String](https://developer.android.com/reference/kotlin/java/lang/String.html)> directions, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) imageURL, [BannerComponentSubType](./BannerComponentSubType.md) subType)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getType](./BannerComponent.md#getType\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getText](./BannerComponent.md#getText\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getAbbr](./BannerComponent.md#getAbbr\(\))()` |  |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[getAbbrPriority](./BannerComponent.md#getAbbrPriority\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getImageBaseurl](./BannerComponent.md#getImageBaseurl\(\))()` |  |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[getActive](./BannerComponent.md#getActive\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getActiveDirection](./BannerComponent.md#getActiveDirection\(\))()` |  |
        | `[List](https://developer.android.com/reference/kotlin/java/util/List.html)<[String](https://developer.android.com/reference/kotlin/java/lang/String.html)>` | `[getDirections](./BannerComponent.md#getDirections\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getImageURL](./BannerComponent.md#getImageURL\(\))()` |  |
        | `[BannerComponentSubType](./BannerComponentSubType.md)` | `[getSubType](./BannerComponent.md#getSubType\(\))()` |  |
        | `boolean` | `[equals](./BannerComponent.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./BannerComponent.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./BannerComponent.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### BannerComponent

            ```
            BannerComponent(String type, String text, String abbr, Integer abbrPriority, String imageBaseurl, Boolean active, String activeDirection, List<String> directions, String imageURL, BannerComponentSubType subType)
            ```

    -   ### Method Detail

        -   #### getType

            ```
            @NonNull() String getType()
            ```

        -   #### getText

            ```
            @NonNull() String getText()
            ```

        -   #### getAbbr

            ```
            @Nullable() String getAbbr()
            ```

        -   #### getAbbrPriority

            ```
            @Nullable() Integer getAbbrPriority()
            ```

        -   #### getImageBaseurl

            ```
            @Nullable() String getImageBaseurl()
            ```

        -   #### getActive

            ```
            @Nullable() Boolean getActive()
            ```

        -   #### getActiveDirection

            ```
            @Nullable() String getActiveDirection()
            ```

        -   #### getDirections

            ```
            @Nullable() List<String> getDirections()
            ```

        -   #### getImageURL

            ```
            @Nullable() String getImageURL()
            ```

        -   #### getSubType

            ```
            @Nullable() BannerComponentSubType getSubType()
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

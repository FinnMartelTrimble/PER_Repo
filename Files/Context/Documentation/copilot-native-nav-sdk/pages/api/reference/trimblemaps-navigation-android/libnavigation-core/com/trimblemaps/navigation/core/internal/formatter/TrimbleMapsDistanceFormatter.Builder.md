---
title: "Builder 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/internal/formatter/TrimbleMapsDistanceFormatter.Builder.html"
fetched_at: "2026-11-03T23:54:47.390Z"
---

Package [com.trimblemaps.navigation.core.internal.formatter](./package-summary.md)

## Class TrimbleMapsDistanceFormatter.Builder

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class TrimbleMapsDistanceFormatter.Builder

    ```

    Builder of [TrimbleMapsDistanceFormatter](./TrimbleMapsDistanceFormatter.md)

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[TrimbleMapsDistanceFormatter.Builder](#TrimbleMapsDistanceFormatter.Builder\(android.content.Context\))([Context](https://developer.android.com/reference/kotlin/android/content/Context.html) applicationContext)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final [TrimbleMapsDistanceFormatter.Builder](./TrimbleMapsDistanceFormatter.Builder.md)` | `[unitType](./TrimbleMapsDistanceFormatter.Builder.md#unitType\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) unitType)` | Policy for the various units of measurement, UNDEFINED uses default for locale country |
        | `final [TrimbleMapsDistanceFormatter.Builder](./TrimbleMapsDistanceFormatter.Builder.md)` | `[roundingIncrement](./TrimbleMapsDistanceFormatter.Builder.md#roundingIncrement\(java.lang.Integer\))([Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html) roundingIncrement)` | Minimal value that distance might be stripped |
        | `final [TrimbleMapsDistanceFormatter.Builder](./TrimbleMapsDistanceFormatter.Builder.md)` | `[locale](./TrimbleMapsDistanceFormatter.Builder.md#locale\(java.util.Locale\))([Locale](https://developer.android.com/reference/kotlin/java/util/Locale.html) locale)` | Use a non-default [Locale](https://developer.android.com/reference/kotlin/java/util/Locale.html). |
        | `final [TrimbleMapsDistanceFormatter](./TrimbleMapsDistanceFormatter.md)` | `[build](./TrimbleMapsDistanceFormatter.Builder.md#build\(\))()` | Build a new instance of [TrimbleMapsDistanceFormatter](./TrimbleMapsDistanceFormatter.md) |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### TrimbleMapsDistanceFormatter.Builder

            ```
            TrimbleMapsDistanceFormatter.Builder(Context applicationContext)
            ```

            **Parameters:**

            `applicationContext` - converted to applicationContext to save memory leaks

    -   ### Method Detail

        -   #### unitType

            ```
             final TrimbleMapsDistanceFormatter.Builder unitType(String unitType)
            ```

            Policy for the various units of measurement, UNDEFINED uses default for locale country

            **Parameters:**

            `unitType` - String

        -   #### roundingIncrement

            ```
             final TrimbleMapsDistanceFormatter.Builder roundingIncrement(Integer roundingIncrement)
            ```

            Minimal value that distance might be stripped

            **Parameters:**

            `roundingIncrement` - [Rounding.Increment](../../Rounding.Increment.md)

        -   #### locale

            ```
             final TrimbleMapsDistanceFormatter.Builder locale(Locale locale)
            ```

            Use a non-default [Locale](https://developer.android.com/reference/kotlin/java/util/Locale.html). By default, the [Locale](https://developer.android.com/reference/kotlin/java/util/Locale.html) is used from applicationContext

            **Parameters:**

            `locale` - [Locale](https://developer.android.com/reference/kotlin/java/util/Locale.html)

        -   #### build

            ```
             final TrimbleMapsDistanceFormatter build()
            ```

            Build a new instance of [TrimbleMapsDistanceFormatter](./TrimbleMapsDistanceFormatter.md)

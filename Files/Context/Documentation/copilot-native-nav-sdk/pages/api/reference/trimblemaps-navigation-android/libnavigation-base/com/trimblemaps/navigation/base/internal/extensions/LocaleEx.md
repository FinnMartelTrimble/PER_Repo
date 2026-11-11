---
title: "LocaleEx"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/internal/extensions/LocaleEx.html"
fetched_at: "2026-11-03T23:55:55.127Z"
---

Package [com.trimblemaps.navigation.base.internal.extensions](./package-summary.md)

## Object LocaleEx

-   **All Implemented Interfaces:**

    * * *

    ```
    public class LocaleEx

    ```

    Returns the unit type for the specified locale. Try to avoid using this unnecessarily because all methods consuming unit type are able to handle the NONE\_SPECIFIED type

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final static [LocaleEx](./LocaleEx.md)` | `[INSTANCE](./LocaleEx.md#INSTANCE)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getUnitTypeForLocale](./LocaleEx.md#getUnitTypeForLocale\(java.util.Locale\))([Locale](https://developer.android.com/reference/kotlin/java/util/Locale.html) $self)` | Returns the [VoiceUnit](../VoiceUnit.md) type for the specified locale. |
        | `final static [Locale](https://developer.android.com/reference/kotlin/java/util/Locale.html)` | `[getLocaleDirectionsRoute](./LocaleEx.md#getLocaleDirectionsRoute\(com.trimblemaps.api.directions.v1.models.DirectionsRoute,android.content.Context\))(DirectionsRoute directionsRoute, [Context](https://developer.android.com/reference/kotlin/android/content/Context.html) context)` | Provide [Locale](https://developer.android.com/reference/kotlin/java/util/Locale.html) based on voice language of DirectionsRoute or default device's location if non-specified |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getUnitTypeForLocale

            ```
             final static String getUnitTypeForLocale(Locale $self)
            ```

            Returns the [VoiceUnit](../VoiceUnit.md) type for the specified locale. Try to avoid using this unnecessarily because all methods consuming unit type are able to handle the [VoiceUnit.UNDEFINED](../VoiceUnit.md#UNDEFINED) type

        -   #### getLocaleDirectionsRoute

            ```
             final static Locale getLocaleDirectionsRoute(DirectionsRoute directionsRoute, Context context)
            ```

            Provide [Locale](https://developer.android.com/reference/kotlin/java/util/Locale.html) based on voice language of DirectionsRoute or default device's location if non-specified

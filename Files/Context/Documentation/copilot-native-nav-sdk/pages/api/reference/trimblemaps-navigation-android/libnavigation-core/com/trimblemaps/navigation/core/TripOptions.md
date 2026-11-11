---
title: "TripOptions 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/TripOptions.html"
fetched_at: "2026-11-03T23:53:45.084Z"
---

Package [com.trimblemaps.navigation.core](./package-summary.md)

## Class TripOptions

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class TripOptions

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private Profile` | `[routingProfile](./TripOptions.md#routingProfile)` |  |
        | `private [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[alternatives](./TripOptions.md#alternatives)` |  |
        | `private [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[language](./TripOptions.md#language)` |  |
        | `private [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[voiceUnits](./TripOptions.md#voiceUnits)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[TripOptions](#TripOptions\(\))()` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final Profile` | `[getRoutingProfile](./TripOptions.md#getRoutingProfile\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setRoutingProfile](./TripOptions.md#setRoutingProfile\(com.trimblemaps.api.routingprofiles.v1.models.Profile\))(Profile routingProfile)` |  |
        | `final [Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[getAlternatives](./TripOptions.md#getAlternatives\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setAlternatives](./TripOptions.md#setAlternatives\(java.lang.Boolean\))([Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html) alternatives)` |  |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getLanguage](./TripOptions.md#getLanguage\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setLanguage](./TripOptions.md#setLanguage\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) language)` |  |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getVoiceUnits](./TripOptions.md#getVoiceUnits\(\))()` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[setVoiceUnits](./TripOptions.md#setVoiceUnits\(java.lang.String\))([String](https://developer.android.com/reference/kotlin/java/lang/String.html) voiceUnits)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[registerTripOptionsObserver](./TripOptions.md#registerTripOptionsObserver\(com.trimblemaps.navigation.core.TripOptionsObserver\))([TripOptionsObserver](./TripOptionsObserver.md) observer)` |  |
        | `final [Unit](https://kotlinlang.org/api/latest/jvm/stdlib/kotlin-stdlib/kotlin/-unit/index.html)` | `[unregisterTripOptionsObserver](./TripOptions.md#unregisterTripOptionsObserver\(com.trimblemaps.navigation.core.TripOptionsObserver\))([TripOptionsObserver](./TripOptionsObserver.md) observer)` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### TripOptions

            ```
            TripOptions()
            ```

    -   ### Method Detail

        -   #### getRoutingProfile

            ```
             final Profile getRoutingProfile()
            ```

        -   #### setRoutingProfile

            ```
             final Unit setRoutingProfile(Profile routingProfile)
            ```

        -   #### getAlternatives

            ```
             final Boolean getAlternatives()
            ```

        -   #### setAlternatives

            ```
             final Unit setAlternatives(Boolean alternatives)
            ```

        -   #### getLanguage

            ```
             final String getLanguage()
            ```

        -   #### setLanguage

            ```
             final Unit setLanguage(String language)
            ```

        -   #### getVoiceUnits

            ```
             final String getVoiceUnits()
            ```

        -   #### setVoiceUnits

            ```
             final Unit setVoiceUnits(String voiceUnits)
            ```

        -   #### registerTripOptionsObserver

            ```
             final Unit registerTripOptionsObserver(TripOptionsObserver observer)
            ```

        -   #### unregisterTripOptionsObserver

            ```
             final Unit unregisterTripOptionsObserver(TripOptionsObserver observer)
            ```

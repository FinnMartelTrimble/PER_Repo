---
title: "FeedbackEvent 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/telemetry/events/FeedbackEvent.html"
fetched_at: "2026-11-03T23:54:16.117Z"
---

Package [com.trimblemaps.navigation.core.telemetry.events](./package-summary.md)

## Object FeedbackEvent

-   **All Implemented Interfaces:**

    * * *

    ```
    public class FeedbackEvent

    ```

    Scope of user's feedback events that might be sent through [com.trimblemaps.navigation.core.TrimbleMapsNavigation.postUserFeedback](../../TrimbleMapsNavigation.md#postUserFeedback\(java.lang.String,java.lang.String,java.lang.String,java.lang.String,kotlin.Array,com.trimblemaps.navigation.core.telemetry.events.AppMetadata\)).

    This event occurs if the user taps a feedback button in the navigation app indicating there was a problem.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public @interface` | `[FeedbackEvent.Type](./FeedbackEvent.Type.md)` | Type of feedback mean WHAT happen |
        | `public @interface` | `[FeedbackEvent.Source](./FeedbackEvent.Source.md)` | Feedback source mean WHERE happen |
        | `public @interface` | `[FeedbackEvent.Description](./FeedbackEvent.Description.md)` | Detail description for different feedback type |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[GENERAL_ISSUE](./FeedbackEvent.md#GENERAL_ISSUE)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[ACCIDENT](./FeedbackEvent.md#ACCIDENT)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[HAZARD](./FeedbackEvent.md#HAZARD)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[ROAD_CLOSED](./FeedbackEvent.md#ROAD_CLOSED)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[NOT_ALLOWED](./FeedbackEvent.md#NOT_ALLOWED)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[ROUTING_ERROR](./FeedbackEvent.md#ROUTING_ERROR)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[MISSING_ROAD](./FeedbackEvent.md#MISSING_ROAD)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[MISSING_EXIT](./FeedbackEvent.md#MISSING_EXIT)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[CONFUSING_INSTRUCTION](./FeedbackEvent.md#CONFUSING_INSTRUCTION)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[INACCURATE_GPS](./FeedbackEvent.md#INACCURATE_GPS)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[INCORRECT_VISUAL_GUIDANCE](./FeedbackEvent.md#INCORRECT_VISUAL_GUIDANCE)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[INCORRECT_AUDIO_GUIDANCE](./FeedbackEvent.md#INCORRECT_AUDIO_GUIDANCE)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[POSITIONING_ISSUE](./FeedbackEvent.md#POSITIONING_ISSUE)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[ARRIVAL_FEEDBACK_GOOD](./FeedbackEvent.md#ARRIVAL_FEEDBACK_GOOD)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[ARRIVAL_FEEDBACK_NOT_GOOD](./FeedbackEvent.md#ARRIVAL_FEEDBACK_NOT_GOOD)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[REROUTE](./FeedbackEvent.md#REROUTE)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[UI](./FeedbackEvent.md#UI)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[TURN_ICON_INCORRECT](./FeedbackEvent.md#TURN_ICON_INCORRECT)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[STREET_NAME_INCORRECT](./FeedbackEvent.md#STREET_NAME_INCORRECT)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[INSTRUCTION_UNNECESSARY](./FeedbackEvent.md#INSTRUCTION_UNNECESSARY)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[INSTRUCTION_MISSING](./FeedbackEvent.md#INSTRUCTION_MISSING)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[MANEUVER_INCORRECT](./FeedbackEvent.md#MANEUVER_INCORRECT)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[EXIT_INFO_INCORRECT](./FeedbackEvent.md#EXIT_INFO_INCORRECT)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[LANE_GUIDANCE_INCORRECT](./FeedbackEvent.md#LANE_GUIDANCE_INCORRECT)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[ROAD_KNOW_BY_DIFFERENT_NAME](./FeedbackEvent.md#ROAD_KNOW_BY_DIFFERENT_NAME)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[GUIDANCE_TOO_EARLY](./FeedbackEvent.md#GUIDANCE_TOO_EARLY)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[GUIDANCE_TOO_LATE](./FeedbackEvent.md#GUIDANCE_TOO_LATE)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[PRONUNCIATION_INCORRECT](./FeedbackEvent.md#PRONUNCIATION_INCORRECT)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[ROAD_NAME_REPEATED](./FeedbackEvent.md#ROAD_NAME_REPEATED)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[ROUTE_NOT_DRIVE_ABLE](./FeedbackEvent.md#ROUTE_NOT_DRIVE_ABLE)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[ROUTE_NOT_PREFERRED](./FeedbackEvent.md#ROUTE_NOT_PREFERRED)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[ALTERNATIVE_ROUTE_NOT_EXPECTED](./FeedbackEvent.md#ALTERNATIVE_ROUTE_NOT_EXPECTED)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[ROUTE_INCLUDED_MISSING_ROADS](./FeedbackEvent.md#ROUTE_INCLUDED_MISSING_ROADS)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[ROUTE_HAD_ROADS_TOO_NARROW_TO_PASS](./FeedbackEvent.md#ROUTE_HAD_ROADS_TOO_NARROW_TO_PASS)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[ROUTED_DOWN_A_ONE_WAY](./FeedbackEvent.md#ROUTED_DOWN_A_ONE_WAY)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[TURN_WAS_NOT_ALLOWED](./FeedbackEvent.md#TURN_WAS_NOT_ALLOWED)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[CARS_NOT_ALLOWED_ON_STREET](./FeedbackEvent.md#CARS_NOT_ALLOWED_ON_STREET)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[TURN_AT_INTERSECTION_WAS_UNPROTECTED](./FeedbackEvent.md#TURN_AT_INTERSECTION_WAS_UNPROTECTED)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[STREET_PERMANENTLY_BLOCKED_OFF](./FeedbackEvent.md#STREET_PERMANENTLY_BLOCKED_OFF)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[ROAD_IS_MISSING_FROM_MAP](./FeedbackEvent.md#ROAD_IS_MISSING_FROM_MAP)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[ARRIVAL_FEEDBACK_WRONG_LOCATION](./FeedbackEvent.md#ARRIVAL_FEEDBACK_WRONG_LOCATION)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[ARRIVAL_FEEDBACK_WRONG_ENTRANCE](./FeedbackEvent.md#ARRIVAL_FEEDBACK_WRONG_ENTRANCE)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[ARRIVAL_FEEDBACK_CONFUSING_INSTRUCTIONS](./FeedbackEvent.md#ARRIVAL_FEEDBACK_CONFUSING_INSTRUCTIONS)` |  |
        | `public final static [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[ARRIVAL_FEEDBACK_THIS_PLACE_IS_CLOSED](./FeedbackEvent.md#ARRIVAL_FEEDBACK_THIS_PLACE_IS_CLOSED)` |  |
        | `public final static [FeedbackEvent](./FeedbackEvent.md)` | `[INSTANCE](./FeedbackEvent.md#INSTANCE)` |  |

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

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

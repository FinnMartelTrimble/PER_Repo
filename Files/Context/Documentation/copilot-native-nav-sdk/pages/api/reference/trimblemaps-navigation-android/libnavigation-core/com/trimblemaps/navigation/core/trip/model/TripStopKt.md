---
title: "TripStopKt 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/trip/model/TripStopKt.html"
fetched_at: "2026-11-03T23:54:19.244Z"
---

Package [com.trimblemaps.navigation.core.trip.model](./package-summary.md)

## Class TripStopKt

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class TripStopKt

    ```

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

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `final static [TripStop](./TripStop.md)` | `[toTripStop](./TripStopKt.md#toTripStop\(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation\))(TrimbleMapsLocation $self)` |  |
        | `final static [TripStop](./TripStop.md)` | `[toTripStop](./TripStopKt.md#toTripStop\(com.trimblemaps.api.models.v1.models.Coords\))(Coords $self)` |  |
        | `final static [TripStop](./TripStop.md)` | `[toTripStop](./TripStopKt.md#toTripStop\(com.trimblemaps.geojson.Point\))(Point $self)` |  |
        | `final static Point` | `[toPoint](./TripStopKt.md#toPoint\(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation\))(TrimbleMapsLocation $self)` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### toTripStop

            ```
             final static TripStop toTripStop(TrimbleMapsLocation $self)
            ```

        -   #### toTripStop

            ```
             final static TripStop toTripStop(Coords $self)
            ```

        -   #### toTripStop

            ```
             final static TripStop toTripStop(Point $self)
            ```

        -   #### toPoint

            ```
             final static Point toPoint(TrimbleMapsLocation $self)
            ```

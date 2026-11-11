---
title: "EHorizon 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-core/com/trimblemaps/navigation/core/trip/model/eh/EHorizon.html"
fetched_at: "2026-11-03T23:54:20.491Z"
---

Package [com.trimblemaps.navigation.core.trip.model.eh](./package-summary.md)

## Class EHorizon

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class EHorizon

    ```

    An Electronic Horizon is a probable path (or paths) of a vehicle within the road graph which is used to surface metadata about the underlying edges of the graph for a certain distance in front of the vehicle thus extending the user's perspective beyond the “visible” horizon.

    TrimbleMaps Electronic Horizon correlates the vehicle’s location to the road graph and broadcasts updates to the Electronic Horizon as the vehicle’s position and trajectory change.

    In Active Guidance state, the user-selected route and its metadata are used as the path for the Electronic Horizon. In a Free Drive state there is no active route selected, TrimbleMaps Electronic Horizon will determine the most probable path from the vehicle’s current location. For both states Active Guidance and Free Drive, the Electronic Horizon and its metadata are exposed via the same interface as described below.

    We represent the road network ahead of us as a tree of edges. Each intersection has outbound edges and each edge has probability of transition to another edge as well as metadata which can be used to implement sophisticated features on top of it.

    The EHorizon is a simple tree structure that can be navigated easily by traversing the Edges and their outgoing connections. This can be done by simply looping over the Edges or using a Visitor. For common cases, a number of utilities have been added which are described below.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [Edge](./Edge.md)` | `[start](./EHorizon.md#start)` |  |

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
        | `final [Edge](./Edge.md)` | `[getStart](./EHorizon.md#getStart\(\))()` |  |
        | `final [Edge](./Edge.md)` | `[current](./EHorizon.md#current\(com.trimblemaps.navigation.core.trip.model.eh.EHorizonPosition\))([EHorizonPosition](./EHorizonPosition.md) position)` | Get the current edge given the position |
        | `final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Edge](./Edge.md)>>` | `[mpp](./EHorizon.md#mpp\(\))()` | Get the MPP starting at the first Edge in the [EHorizon](./EHorizon.md) |
        | `final [List](https://developer.android.com/reference/kotlin/java/util/List.html)<[List](https://developer.android.com/reference/kotlin/java/util/List.html)<[Edge](./Edge.md)>>` | `[mpp](./EHorizon.md#mpp\(com.trimblemaps.navigation.core.trip.model.eh.EHorizonPosition\))([EHorizonPosition](./EHorizonPosition.md) position)` | Get the MPP starting at the current [EHorizonPosition](./EHorizonPosition.md) |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[equals](./EHorizon.md#equals\(java.lang.Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) other)` | Regenerate whenever a change is made |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[hashCode](./EHorizon.md#hashCode\(\))()` | Regenerate whenever a change is made |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./EHorizon.md#toString\(\))()` | Returns a string representation of the object. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getStart

            ```
             final Edge getStart()
            ```

        -   #### current

            ```
             final Edge current(EHorizonPosition position)
            ```

            Get the current edge given the position

        -   #### mpp

            ```
             final List<List<Edge>> mpp()
            ```

            Get the MPP starting at the first Edge in the [EHorizon](./EHorizon.md)

        -   #### mpp

            ```
             final List<List<Edge>> mpp(EHorizonPosition position)
            ```

            Get the MPP starting at the current [EHorizonPosition](./EHorizonPosition.md)

        -   #### equals

            ```
             Boolean equals(Object other)
            ```

            Regenerate whenever a change is made

        -   #### hashCode

            ```
             Integer hashCode()
            ```

            Regenerate whenever a change is made

        -   #### toString

            ```
             String toString()
            ```

            Returns a string representation of the object.

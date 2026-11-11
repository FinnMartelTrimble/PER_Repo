---
title: "TurnLaneAdapter 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/internal/instruction/turnlane/TurnLaneAdapter.html"
fetched_at: "2026-11-03T23:58:09.240Z"
---

Package [com.trimblemaps.navigation.ui.internal.instruction.turnlane](./package-summary.md)

## Class TurnLaneAdapter

-   **All Implemented Interfaces:**

    * * *

    ```
    public class TurnLaneAdapter
    extends RecyclerView.Adapter<VH>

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
        | `[TurnLaneAdapter](#TurnLaneAdapter\(int\))(int turnLaneViewStyle)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `TurnLaneViewHolder` | `[onCreateViewHolder](./TurnLaneAdapter.md#onCreateViewHolder\(android.view.ViewGroup,int\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [ViewGroup](https://developer.android.com/reference/kotlin/android/view/ViewGroup.html) parent, int viewType)` |  |
        | `void` | `[onBindViewHolder](./TurnLaneAdapter.md#onBindViewHolder\(com.trimblemaps.navigation.ui.internal.instruction.turnlane.TurnLaneViewHolder,int\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() TurnLaneViewHolder holder, int position)` |  |
        | `int` | `[getItemCount](./TurnLaneAdapter.md#getItemCount\(\))()` |  |
        | `void` | `[addTurnLanes](./TurnLaneAdapter.md#addTurnLanes\(java.util.List,java.lang.String\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [List](https://developer.android.com/reference/kotlin/java/util/List.html)<BannerComponents> laneComponents, @[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [String](https://developer.android.com/reference/kotlin/java/lang/String.html) drivingSide)` |  |

        -   ### Methods inherited from class androidx.recyclerview.widget.RecyclerView.Adapter

            `bindViewHolder, createViewHolder, getItemId, getItemViewType, hasObservers, hasStableIds, notifyDataSetChanged, notifyItemChanged, notifyItemInserted, notifyItemMoved, notifyItemRangeChanged, notifyItemRangeInserted, notifyItemRangeRemoved, notifyItemRemoved, onAttachedToRecyclerView, onDetachedFromRecyclerView, onFailedToRecycleView, onViewAttachedToWindow, onViewDetachedFromWindow, onViewRecycled, registerAdapterDataObserver, setHasStableIds, unregisterAdapterDataObserver`
        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### TurnLaneAdapter

            ```
            TurnLaneAdapter(int turnLaneViewStyle)
            ```

    -   ### Method Detail

        -   #### onCreateViewHolder

            ```
            @NonNull() TurnLaneViewHolder onCreateViewHolder(@NonNull() ViewGroup parent, int viewType)
            ```

        -   #### onBindViewHolder

            ```
             void onBindViewHolder(@NonNull() TurnLaneViewHolder holder, int position)
            ```

        -   #### getItemCount

            ```
             int getItemCount()
            ```

        -   #### addTurnLanes

            ```
             void addTurnLanes(@NonNull() List<BannerComponents> laneComponents, @NonNull() String drivingSide)
            ```

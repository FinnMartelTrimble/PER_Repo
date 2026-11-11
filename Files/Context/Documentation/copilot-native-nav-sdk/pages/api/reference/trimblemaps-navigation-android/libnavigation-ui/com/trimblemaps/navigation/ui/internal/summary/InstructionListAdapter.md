---
title: "InstructionListAdapter 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/internal/summary/InstructionListAdapter.html"
fetched_at: "2026-11-03T23:58:56.022Z"
---

Package [com.trimblemaps.navigation.ui.internal.summary](./package-summary.md)

## Class InstructionListAdapter

-   **All Implemented Interfaces:**

    * * *

    ```
    public class InstructionListAdapter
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
        | `[InstructionListAdapter](#InstructionListAdapter\(com.trimblemaps.navigation.base.formatter.DistanceFormatter,com.trimblemaps.navigation.ui.internal.ResourceHelper\))(DistanceFormatter distanceFormatter, [ResourceHelper](../ResourceHelper.md) resourceHelper)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `InstructionViewHolder` | `[onCreateViewHolder](./InstructionListAdapter.md#onCreateViewHolder\(android.view.ViewGroup,int\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() [ViewGroup](https://developer.android.com/reference/kotlin/android/view/ViewGroup.html) parent, int viewType)` |  |
        | `void` | `[onBindViewHolder](./InstructionListAdapter.md#onBindViewHolder\(com.trimblemaps.navigation.ui.internal.summary.InstructionViewHolder,int\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() InstructionViewHolder holder, int position)` |  |
        | `int` | `[getItemCount](./InstructionListAdapter.md#getItemCount\(\))()` |  |
        | `void` | `[onViewDetachedFromWindow](./InstructionListAdapter.md#onViewDetachedFromWindow\(com.trimblemaps.navigation.ui.internal.summary.InstructionViewHolder\))(@[NonNull](https://developer.android.com/reference/kotlin/androidx/annotation/NonNull.html)() InstructionViewHolder holder)` |  |
        | `void` | `[updateBannerListWith](./InstructionListAdapter.md#updateBannerListWith\(com.trimblemaps.navigation.base.trip.model.RouteProgress,boolean\))(RouteProgress routeProgress, boolean isListShowing)` |  |
        | `void` | `[updateDistanceFormatter](./InstructionListAdapter.md#updateDistanceFormatter\(com.trimblemaps.navigation.base.formatter.DistanceFormatter\))(DistanceFormatter distanceFormatter)` |  |
        | `void` | `[setColors](./InstructionListAdapter.md#setColors\(int,int,int,int\))(int primaryTextColor, int secondaryTextColor, int maneuverPrimaryColor, int maneuverSecondaryColor)` |  |

        -   ### Methods inherited from class androidx.recyclerview.widget.RecyclerView.Adapter

            `bindViewHolder, createViewHolder, getItemId, getItemViewType, hasObservers, hasStableIds, notifyDataSetChanged, notifyItemChanged, notifyItemInserted, notifyItemMoved, notifyItemRangeChanged, notifyItemRangeInserted, notifyItemRangeRemoved, notifyItemRemoved, onAttachedToRecyclerView, onDetachedFromRecyclerView, onFailedToRecycleView, onViewAttachedToWindow, onViewRecycled, registerAdapterDataObserver, setHasStableIds, unregisterAdapterDataObserver`
        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### InstructionListAdapter

            ```
            InstructionListAdapter(DistanceFormatter distanceFormatter, ResourceHelper resourceHelper)
            ```

    -   ### Method Detail

        -   #### onCreateViewHolder

            ```
            @NonNull() InstructionViewHolder onCreateViewHolder(@NonNull() ViewGroup parent, int viewType)
            ```

        -   #### onBindViewHolder

            ```
             void onBindViewHolder(@NonNull() InstructionViewHolder holder, int position)
            ```

        -   #### getItemCount

            ```
             int getItemCount()
            ```

        -   #### onViewDetachedFromWindow

            ```
             void onViewDetachedFromWindow(@NonNull() InstructionViewHolder holder)
            ```

        -   #### updateBannerListWith

            ```
             void updateBannerListWith(RouteProgress routeProgress, boolean isListShowing)
            ```

        -   #### updateDistanceFormatter

            ```
             void updateDistanceFormatter(DistanceFormatter distanceFormatter)
            ```

        -   #### setColors

            ```
             void setColors(int primaryTextColor, int secondaryTextColor, int maneuverPrimaryColor, int maneuverSecondaryColor)
            ```

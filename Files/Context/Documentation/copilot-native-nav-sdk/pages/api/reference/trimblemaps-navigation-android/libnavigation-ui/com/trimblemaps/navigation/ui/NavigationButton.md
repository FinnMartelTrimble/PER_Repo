---
title: "NavigationButton 2.2 API"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-ui/com/trimblemaps/navigation/ui/NavigationButton.html"
fetched_at: "2026-11-03T23:58:02.762Z"
---

Package [com.trimblemaps.navigation.ui](./package-summary.md)

## Interface NavigationButton

-   **All Implemented Interfaces:**

    * * *

    ```
    public interface NavigationButton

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
        | `abstract void` | `[addOnClickListener](./NavigationButton.md#addOnClickListener\(android.view.View.OnClickListener\))([View.OnClickListener](https://developer.android.com/reference/kotlin/android/view/View.OnClickListener.html) onClickListener)` | Adds an onClickListener to the button |
        | `abstract void` | `[removeOnClickListener](./NavigationButton.md#removeOnClickListener\(android.view.View.OnClickListener\))([View.OnClickListener](https://developer.android.com/reference/kotlin/android/view/View.OnClickListener.html) onClickListener)` | Removes an onClickListener from the button |
        | `abstract void` | `[hide](./NavigationButton.md#hide\(\))()` | Hides the button |
        | `abstract void` | `[show](./NavigationButton.md#show\(\))()` | Shows the button |
        | `abstract void` | `[updateStyle](./NavigationButton.md#updateStyle\(int\))(@[StyleRes](https://developer.android.com/reference/kotlin/androidx/annotation/StyleRes.html)() int styleRes)` | Use it to update the view style |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### addOnClickListener

            ```
             abstract void addOnClickListener(View.OnClickListener onClickListener)
            ```

            Adds an onClickListener to the button

            **Parameters:**

            `onClickListener` - to add

        -   #### removeOnClickListener

            ```
             abstract void removeOnClickListener(View.OnClickListener onClickListener)
            ```

            Removes an onClickListener from the button

            **Parameters:**

            `onClickListener` - to remove

        -   #### hide

            ```
             abstract void hide()
            ```

            Hides the button

        -   #### show

            ```
             abstract void show()
            ```

            Shows the button

        -   #### updateStyle

            ```
             abstract void updateStyle(@StyleRes() int styleRes)
            ```

            Use it to update the view style

            **Parameters:**

            `styleRes` - style resource

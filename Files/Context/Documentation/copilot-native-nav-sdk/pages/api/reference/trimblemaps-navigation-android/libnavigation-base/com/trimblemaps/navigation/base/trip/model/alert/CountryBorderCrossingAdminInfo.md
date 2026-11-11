---
title: "CountryBorderCrossingAdminInfo"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigation-base/com/trimblemaps/navigation/base/trip/model/alert/CountryBorderCrossingAdminInfo.html"
fetched_at: "2026-11-03T23:56:16.178Z"
---

Package [com.trimblemaps.navigation.base.trip.model.alert](./package-summary.md)

## Class CountryBorderCrossingAdminInfo

-   **All Implemented Interfaces:**

    * * *

    ```
    public final class CountryBorderCrossingAdminInfo

    ```

    Administrative information.

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |
        | `public final class` | `[CountryBorderCrossingAdminInfo.Builder](./CountryBorderCrossingAdminInfo.Builder.md)` | Use to create a new instance. |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[code](./CountryBorderCrossingAdminInfo.md#code)` |  |
        | `private final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[codeAlpha3](./CountryBorderCrossingAdminInfo.md#codeAlpha3)` |  |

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
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getCode](./CountryBorderCrossingAdminInfo.md#getCode\(\))()` | ISO 3166-1, 2 letter country code. |
        | `final [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getCodeAlpha3](./CountryBorderCrossingAdminInfo.md#getCodeAlpha3\(\))()` | ISO 3166-1 alpha-3, 3 letter country code. |
        | `final [CountryBorderCrossingAdminInfo.Builder](./CountryBorderCrossingAdminInfo.Builder.md)` | `[toBuilder](./CountryBorderCrossingAdminInfo.md#toBuilder\(\))()` | Transform this object into a builder to mutate the values. |
        | `[Boolean](https://developer.android.com/reference/kotlin/java/lang/Boolean.html)` | `[equals](./CountryBorderCrossingAdminInfo.md#equals\(java.lang.Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) other)` | Indicates whether some other object is "equal to" this one. |
        | `[Integer](https://developer.android.com/reference/kotlin/java/lang/Integer.html)` | `[hashCode](./CountryBorderCrossingAdminInfo.md#hashCode\(\))()` | Returns a hash code value for the object. |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./CountryBorderCrossingAdminInfo.md#toString\(\))()` | Returns a string representation of the object. |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

    -   ### Method Detail

        -   #### getCode

            ```
             final String getCode()
            ```

            ISO 3166-1, 2 letter country code.

        -   #### getCodeAlpha3

            ```
             final String getCodeAlpha3()
            ```

            ISO 3166-1 alpha-3, 3 letter country code.

        -   #### toBuilder

            ```
             final CountryBorderCrossingAdminInfo.Builder toBuilder()
            ```

            Transform this object into a builder to mutate the values.

        -   #### equals

            ```
             Boolean equals(Object other)
            ```

            Indicates whether some other object is "equal to" this one.

        -   #### hashCode

            ```
             Integer hashCode()
            ```

            Returns a hash code value for the object.

        -   #### toString

            ```
             String toString()
            ```

            Returns a string representation of the object.

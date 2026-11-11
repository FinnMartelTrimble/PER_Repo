---
title: "NavigatorConfig"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-navigation-android/libnavigator/com/trimblemaps/navigator/NavigatorConfig.html"
fetched_at: "2026-11-04T00:01:07.659Z"
---

Package [com.trimblemaps.navigator](./package-summary.md)

## Class NavigatorConfig

-   **All Implemented Interfaces:**

    `java.io.Serializable`

    * * *

    ```
    public final class NavigatorConfig
     implements Serializable

    ```

-   -   ### Nested Class Summary

        **Nested Classes**

        | Modifier and Type | Class | Description |
        | --- | --- | --- |

    -   ### Field Summary

        **Fields**

        | Modifier and Type | Field | Description |
        | --- | --- | --- |
        | `public [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[voiceInstructionThreshold](./NavigatorConfig.md#voiceInstructionThreshold)` |  |
        | `public double` | `[offRouteThreshold](./NavigatorConfig.md#offRouteThreshold)` |  |
        | `public double` | `[arrivalThreshold](./NavigatorConfig.md#arrivalThreshold)` |  |
        | `public double` | `[lookaheadThreshold](./NavigatorConfig.md#lookaheadThreshold)` |  |
        | `public double` | `[maxLookaheadDistance](./NavigatorConfig.md#maxLookaheadDistance)` |  |
        | `public double` | `[maxBearingDelta](./NavigatorConfig.md#maxBearingDelta)` |  |
        | `public [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[storageDir](./NavigatorConfig.md#storageDir)` |  |
        | `public boolean` | `[downloadMapData](./NavigatorConfig.md#downloadMapData)` |  |
        | `public boolean` | `[downloadOnboardMapDataOnCellular](./NavigatorConfig.md#downloadOnboardMapDataOnCellular)` |  |
        | `public [String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[wifiBlacklist](./NavigatorConfig.md#wifiBlacklist)` |  |
        | `public [ElectronicHorizonOptions](./ElectronicHorizonOptions.md)` | `[electronicHorizonOptions](./NavigatorConfig.md#electronicHorizonOptions)` |  |
        | `public [PollingConfig](./PollingConfig.md)` | `[polling](./NavigatorConfig.md#polling)` |  |

    -   ### Constructor Summary

        **Constructors**

        | Constructor | Description |
        | --- | --- |
        | `[NavigatorConfig](#NavigatorConfig\(java.lang.Float,com.trimblemaps.navigator.ElectronicHorizonOptions,com.trimblemaps.navigator.PollingConfig,double,double,double,double,double,java.lang.String,boolean,boolean,java.lang.String\))([Float](https://developer.android.com/reference/kotlin/java/lang/Float.html) voiceInstructionThreshold, [ElectronicHorizonOptions](./ElectronicHorizonOptions.md) electronicHorizonOptions, [PollingConfig](./PollingConfig.md) polling, double offRouteThreshold, double arrivalThreshold, double lookaheadThreshold, double maxLookaheadDistance, double maxBearingDelta, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) storageDir, boolean downloadMapData, boolean downloadOnboardMapDataOnCellular, [String](https://developer.android.com/reference/kotlin/java/lang/String.html) wifiBlacklist)` |  |

    -   ### Enum Constant Summary

        **Enum Constants**

        | Enum Constant | Description |
        | --- | --- |

    -   ### Method Summary

        All Methods

        | Modifier and Type | Method | Description |
        | --- | --- | --- |
        | `[Float](https://developer.android.com/reference/kotlin/java/lang/Float.html)` | `[getVoiceInstructionThreshold](./NavigatorConfig.md#getVoiceInstructionThreshold\(\))()` |  |
        | `void` | `[setVoiceInstructionThreshold](./NavigatorConfig.md#setVoiceInstructionThreshold\(java.lang.Float\))(@[Nullable](https://developer.android.com/reference/kotlin/androidx/annotation/Nullable.html)() [Float](https://developer.android.com/reference/kotlin/java/lang/Float.html) voiceInstructionThreshold)` |  |
        | `double` | `[getOffRouteThreshold](./NavigatorConfig.md#getOffRouteThreshold\(\))()` |  |
        | `double` | `[getArrivalThreshold](./NavigatorConfig.md#getArrivalThreshold\(\))()` |  |
        | `double` | `[getLookaheadThreshold](./NavigatorConfig.md#getLookaheadThreshold\(\))()` |  |
        | `double` | `[getMaxLookaheadDistance](./NavigatorConfig.md#getMaxLookaheadDistance\(\))()` |  |
        | `double` | `[getMaxBearingDelta](./NavigatorConfig.md#getMaxBearingDelta\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getStorageDir](./NavigatorConfig.md#getStorageDir\(\))()` |  |
        | `boolean` | `[getDownloadMapData](./NavigatorConfig.md#getDownloadMapData\(\))()` |  |
        | `boolean` | `[getDownloadOnboardMapDataOnCellular](./NavigatorConfig.md#getDownloadOnboardMapDataOnCellular\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[getWifiBlacklist](./NavigatorConfig.md#getWifiBlacklist\(\))()` |  |
        | `[ElectronicHorizonOptions](./ElectronicHorizonOptions.md)` | `[getElectronicHorizonOptions](./NavigatorConfig.md#getElectronicHorizonOptions\(\))()` |  |
        | `void` | `[setElectronicHorizonOptions](./NavigatorConfig.md#setElectronicHorizonOptions\(com.trimblemaps.navigator.ElectronicHorizonOptions\))(@[Nullable](https://developer.android.com/reference/kotlin/androidx/annotation/Nullable.html)() [ElectronicHorizonOptions](./ElectronicHorizonOptions.md) electronicHorizonOptions)` |  |
        | `[PollingConfig](./PollingConfig.md)` | `[getPolling](./NavigatorConfig.md#getPolling\(\))()` |  |
        | `void` | `[setPolling](./NavigatorConfig.md#setPolling\(com.trimblemaps.navigator.PollingConfig\))(@[Nullable](https://developer.android.com/reference/kotlin/androidx/annotation/Nullable.html)() [PollingConfig](./PollingConfig.md) polling)` |  |
        | `boolean` | `[equals](./NavigatorConfig.md#equals\(Object\))([Object](https://developer.android.com/reference/kotlin/java/lang/Object.html) object)` |  |
        | `int` | `[hashCode](./NavigatorConfig.md#hashCode\(\))()` |  |
        | `[String](https://developer.android.com/reference/kotlin/java/lang/String.html)` | `[toString](./NavigatorConfig.md#toString\(\))()` |  |

        -   ### Methods inherited from class java.lang.Object

            `clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait`

-   -   ### Constructor Detail

        -   #### NavigatorConfig

            ```
            NavigatorConfig(Float voiceInstructionThreshold, ElectronicHorizonOptions electronicHorizonOptions, PollingConfig polling, double offRouteThreshold, double arrivalThreshold, double lookaheadThreshold, double maxLookaheadDistance, double maxBearingDelta, String storageDir, boolean downloadMapData, boolean downloadOnboardMapDataOnCellular, String wifiBlacklist)
            ```

    -   ### Method Detail

        -   #### getVoiceInstructionThreshold

            ```
            @Nullable() Float getVoiceInstructionThreshold()
            ```

        -   #### setVoiceInstructionThreshold

            ```
             void setVoiceInstructionThreshold(@Nullable() Float voiceInstructionThreshold)
            ```

        -   #### getOffRouteThreshold

            ```
             double getOffRouteThreshold()
            ```

        -   #### getArrivalThreshold

            ```
             double getArrivalThreshold()
            ```

        -   #### getLookaheadThreshold

            ```
             double getLookaheadThreshold()
            ```

        -   #### getMaxLookaheadDistance

            ```
             double getMaxLookaheadDistance()
            ```

        -   #### getMaxBearingDelta

            ```
             double getMaxBearingDelta()
            ```

        -   #### getStorageDir

            ```
             String getStorageDir()
            ```

        -   #### getDownloadMapData

            ```
             boolean getDownloadMapData()
            ```

        -   #### getDownloadOnboardMapDataOnCellular

            ```
             boolean getDownloadOnboardMapDataOnCellular()
            ```

        -   #### getWifiBlacklist

            ```
             String getWifiBlacklist()
            ```

        -   #### getElectronicHorizonOptions

            ```
            @Nullable() ElectronicHorizonOptions getElectronicHorizonOptions()
            ```

        -   #### setElectronicHorizonOptions

            ```
             void setElectronicHorizonOptions(@Nullable() ElectronicHorizonOptions electronicHorizonOptions)
            ```

        -   #### getPolling

            ```
            @Nullable() PollingConfig getPolling()
            ```

        -   #### setPolling

            ```
             void setPolling(@Nullable() PollingConfig polling)
            ```

        -   #### equals

            ```
             boolean equals(Object object)
            ```

        -   #### hashCode

            ```
             int hashCode()
            ```

        -   #### toString

            ```
             String toString()
            ```

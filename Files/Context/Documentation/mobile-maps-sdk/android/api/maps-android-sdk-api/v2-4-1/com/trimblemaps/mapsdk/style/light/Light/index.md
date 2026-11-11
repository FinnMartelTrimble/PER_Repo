---
title: "Class Light"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/style/light/Light.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:31.731Z"
---
Package [com.trimblemaps.mapsdk.style.light](../package-summary/index.md)

# Class Light

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.style.light.Light

* * *

@UiThread public class Light extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

The global light source.

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getAnchor](./index.md#getAnchor\(\))()` |
    Get the Anchor property.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getColor](./index.md#getColor\(\))()` |

    Get the Color property.

     |
    | `[TransitionOptions](../../layers/TransitionOptions/index.md)` | `[getColorTransition](./index.md#getColorTransition\(\))()` |

    Get the Color property transition options.

     |
    | `float` | `[getIntensity](./index.md#getIntensity\(\))()` |

    Get the Intensity property.

     |
    | `[TransitionOptions](../../layers/TransitionOptions/index.md)` | `[getIntensityTransition](./index.md#getIntensityTransition\(\))()` |

    Get the Intensity property transition options.

     |
    | `[Position](../Position/index.md)` | `[getPosition](./index.md#getPosition\(\))()` |

    Get the Position property.

     |
    | `[TransitionOptions](../../layers/TransitionOptions/index.md)` | `[getPositionTransition](./index.md#getPositionTransition\(\))()` |

    Get the Position property transition options.

     |
    | `void` | `[setAnchor](./index.md#setAnchor\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") anchor)` |

    Set the Anchor property.

     |
    | `void` | `[setColor](./index.md#setColor\(int\))(int color)` |

    Set the Color property.

     |
    | `void` | `[setColor](./index.md#setColor\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") color)` |

    Set the Color property.

     |
    | `void` | `[setColorTransition](./index.md#setColorTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../../layers/TransitionOptions/index.md) options)` |

    Set the Color property transition options.

     |
    | `void` | `[setIntensity](./index.md#setIntensity\(float\))(float intensity)` |

    Set the Intensity property.

     |
    | `void` | `[setIntensityTransition](./index.md#setIntensityTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../../layers/TransitionOptions/index.md) options)` |

    Set the Intensity property transition options.

     |
    | `void` | `[setPosition](./index.md#setPosition\(com.trimblemaps.mapsdk.style.light.Position\))([Position](../Position/index.md) position)` |

    Set the Position property.

     |
    | `void` | `[setPositionTransition](./index.md#setPositionTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../../layers/TransitionOptions/index.md) options)` |

    Set the Position property transition options.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Method Details

    -   ### setAnchor

        ```
        public void setAnchor(String anchor)
        ```

        Set the Anchor property. Whether extruded geometries are lit relative to the map or viewport.

        -   **Parameters:** `anchor` - as String

    -   ### getAnchor

        ```
        @NonNull public String getAnchor()
        ```

        Get the Anchor property. Whether extruded geometries are lit relative to the map or viewport.

        -   **Returns:** anchor as String

    -   ### setPosition

        ```
        public void setPosition(@NonNull Position position)
        ```

        Set the Position property. Position of the light source relative to lit (extruded) geometries, in \[r radial coordinate, a azimuthal angle, p polar angle\] where r indicates the distance from the center of the base of an object to its light, a indicates the position of the light relative to 0° (0° when \`light.anchor\` is set to \`viewport\` corresponds to the top of the viewport, or 0° when \`light.anchor\` is set to \`map\` corresponds to due north, and degrees proceed clockwise), and p indicates the height of the light (from 0°, directly above, to 180°, directly below).

        -   **Parameters:** `position` - of the light

    -   ### getPosition

        ```
        @NonNull public Position getPosition()
        ```

        Get the Position property. Position of the light source relative to lit (extruded) geometries, in \[r radial coordinate, a azimuthal angle, p polar angle\] where r indicates the distance from the center of the base of an object to its light, a indicates the position of the light relative to 0° (0° when \`light.anchor\` is set to \`viewport\` corresponds to the top of the viewport, or 0° when \`light.anchor\` is set to \`map\` corresponds to due north, and degrees proceed clockwise), and p indicates the height of the light (from 0°, directly above, to 180°, directly below).

        -   **Returns:** position as Position

    -   ### getPositionTransition

        ```
        @NonNull public TransitionOptions getPositionTransition()
        ```

        Get the Position property transition options.

        -   **Returns:** transition options for position

    -   ### setPositionTransition

        ```
        public void setPositionTransition(@NonNull TransitionOptions options)
        ```

        Set the Position property transition options.

        -   **Parameters:** `options` - transition options for position

    -   ### setColor

        ```
        public void setColor(@ColorInt int color)
        ```

        Set the Color property. Color tint for lighting extruded geometries.

        -   **Parameters:** `color` - as int

    -   ### setColor

        ```
        public void setColor(String color)
        ```

        Set the Color property. Color tint for lighting extruded geometries.

        -   **Parameters:** `color` - as String

    -   ### getColor

        ```
        @NonNull public String getColor()
        ```

        Get the Color property. Color tint for lighting extruded geometries.

        -   **Returns:** color as String

    -   ### getColorTransition

        ```
        @NonNull public TransitionOptions getColorTransition()
        ```

        Get the Color property transition options.

        -   **Returns:** transition options for color

    -   ### setColorTransition

        ```
        public void setColorTransition(@NonNull TransitionOptions options)
        ```

        Set the Color property transition options.

        -   **Parameters:** `options` - transition options for color

    -   ### setIntensity

        ```
        public void setIntensity(float intensity)
        ```

        Set the Intensity property. Intensity of lighting (on a scale from 0 to 1). Higher numbers will present as more extreme contrast.

        -   **Parameters:** `intensity` - as Float

    -   ### getIntensity

        ```
        @NonNull public float getIntensity()
        ```

        Get the Intensity property. Intensity of lighting (on a scale from 0 to 1). Higher numbers will present as more extreme contrast.

        -   **Returns:** intensity as Float

    -   ### getIntensityTransition

        ```
        @NonNull public TransitionOptions getIntensityTransition()
        ```

        Get the Intensity property transition options.

        -   **Returns:** transition options for intensity

    -   ### setIntensityTransition

        ```
        public void setIntensityTransition(@NonNull TransitionOptions options)
        ```

        Set the Intensity property transition options.

        -   **Parameters:** `options` - transition options for intensity

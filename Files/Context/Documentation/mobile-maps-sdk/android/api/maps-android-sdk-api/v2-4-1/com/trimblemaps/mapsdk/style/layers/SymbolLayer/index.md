---
title: "Class SymbolLayer"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/style/layers/SymbolLayer.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:29.952Z"
---
Package [com.trimblemaps.mapsdk.style.layers](../package-summary/index.md)

# Class SymbolLayer

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

[com.trimblemaps.mapsdk.style.layers.Layer](../Layer/index.md)

com.trimblemaps.mapsdk.style.layers.SymbolLayer

* * *

@UiThread public class SymbolLayer extends [Layer](../Layer/index.md)

An icon or a text label.

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[SymbolLayer](./index.md#%3Cinit%3E\(java.lang.String,java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") layerId, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceId)` |
    Creates a SymbolLayer.

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `protected void` | `[finalize](./index.md#finalize\(\))()` |   |
    | `[Expression](../../expressions/Expression/index.md)` | `[getFilter](./index.md#getFilter\(\))()` |
    Get a single expression filter.

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")>` | `[getIconAllowOverlap](./index.md#getIconAllowOverlap\(\))()` |

    Get the IconAllowOverlap property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getIconAnchor](./index.md#getIconAnchor\(\))()` |

    Get the IconAnchor property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getIconColor](./index.md#getIconColor\(\))()` |

    Get the IconColor property

     |
    | `int` | `[getIconColorAsInt](./index.md#getIconColorAsInt\(\))()` |

    The color of the icon.

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getIconColorTransition](./index.md#getIconColorTransition\(\))()` |

    Get the IconColor property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getIconHaloBlur](./index.md#getIconHaloBlur\(\))()` |

    Get the IconHaloBlur property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getIconHaloBlurTransition](./index.md#getIconHaloBlurTransition\(\))()` |

    Get the IconHaloBlur property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getIconHaloColor](./index.md#getIconHaloColor\(\))()` |

    Get the IconHaloColor property

     |
    | `int` | `[getIconHaloColorAsInt](./index.md#getIconHaloColorAsInt\(\))()` |

    The color of the icon's halo.

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getIconHaloColorTransition](./index.md#getIconHaloColorTransition\(\))()` |

    Get the IconHaloColor property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getIconHaloWidth](./index.md#getIconHaloWidth\(\))()` |

    Get the IconHaloWidth property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getIconHaloWidthTransition](./index.md#getIconHaloWidthTransition\(\))()` |

    Get the IconHaloWidth property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")>` | `[getIconIgnorePlacement](./index.md#getIconIgnorePlacement\(\))()` |

    Get the IconIgnorePlacement property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getIconImage](./index.md#getIconImage\(\))()` |

    Get the IconImage property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")>` | `[getIconKeepUpright](./index.md#getIconKeepUpright\(\))()` |

    Get the IconKeepUpright property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[]>` | `[getIconOffset](./index.md#getIconOffset\(\))()` |

    Get the IconOffset property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getIconOpacity](./index.md#getIconOpacity\(\))()` |

    Get the IconOpacity property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getIconOpacityTransition](./index.md#getIconOpacityTransition\(\))()` |

    Get the IconOpacity property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")>` | `[getIconOptional](./index.md#getIconOptional\(\))()` |

    Get the IconOptional property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getIconPadding](./index.md#getIconPadding\(\))()` |

    Get the IconPadding property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getIconPitchAlignment](./index.md#getIconPitchAlignment\(\))()` |

    Get the IconPitchAlignment property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getIconRotate](./index.md#getIconRotate\(\))()` |

    Get the IconRotate property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getIconRotationAlignment](./index.md#getIconRotationAlignment\(\))()` |

    Get the IconRotationAlignment property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getIconSize](./index.md#getIconSize\(\))()` |

    Get the IconSize property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getIconTextFit](./index.md#getIconTextFit\(\))()` |

    Get the IconTextFit property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[]>` | `[getIconTextFitPadding](./index.md#getIconTextFitPadding\(\))()` |

    Get the IconTextFitPadding property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[]>` | `[getIconTranslate](./index.md#getIconTranslate\(\))()` |

    Get the IconTranslate property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getIconTranslateAnchor](./index.md#getIconTranslateAnchor\(\))()` |

    Get the IconTranslateAnchor property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getIconTranslateTransition](./index.md#getIconTranslateTransition\(\))()` |

    Get the IconTranslate property transition options

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getSourceId](./index.md#getSourceId\(\))()` |

    Get the source id.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getSourceLayer](./index.md#getSourceLayer\(\))()` |

    Get the source layer.

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")>` | `[getSymbolAvoidEdges](./index.md#getSymbolAvoidEdges\(\))()` |

    Get the SymbolAvoidEdges property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getSymbolPlacement](./index.md#getSymbolPlacement\(\))()` |

    Get the SymbolPlacement property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getSymbolSortKey](./index.md#getSymbolSortKey\(\))()` |

    Get the SymbolSortKey property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getSymbolSpacing](./index.md#getSymbolSpacing\(\))()` |

    Get the SymbolSpacing property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getSymbolZOrder](./index.md#getSymbolZOrder\(\))()` |

    Get the SymbolZOrder property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")>` | `[getTextAllowOverlap](./index.md#getTextAllowOverlap\(\))()` |

    Get the TextAllowOverlap property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getTextAnchor](./index.md#getTextAnchor\(\))()` |

    Get the TextAnchor property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getTextColor](./index.md#getTextColor\(\))()` |

    Get the TextColor property

     |
    | `int` | `[getTextColorAsInt](./index.md#getTextColorAsInt\(\))()` |

    The color with which the text will be drawn.

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getTextColorTransition](./index.md#getTextColorTransition\(\))()` |

    Get the TextColor property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<com.trimblemaps.mapsdk.style.types.Formatted>` | `[getTextField](./index.md#getTextField\(\))()` |

    Get the TextField property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[]>` | `[getTextFont](./index.md#getTextFont\(\))()` |

    Get the TextFont property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getTextHaloBlur](./index.md#getTextHaloBlur\(\))()` |

    Get the TextHaloBlur property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getTextHaloBlurTransition](./index.md#getTextHaloBlurTransition\(\))()` |

    Get the TextHaloBlur property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getTextHaloColor](./index.md#getTextHaloColor\(\))()` |

    Get the TextHaloColor property

     |
    | `int` | `[getTextHaloColorAsInt](./index.md#getTextHaloColorAsInt\(\))()` |

    The color of the text's halo, which helps it stand out from backgrounds.

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getTextHaloColorTransition](./index.md#getTextHaloColorTransition\(\))()` |

    Get the TextHaloColor property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getTextHaloWidth](./index.md#getTextHaloWidth\(\))()` |

    Get the TextHaloWidth property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getTextHaloWidthTransition](./index.md#getTextHaloWidthTransition\(\))()` |

    Get the TextHaloWidth property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")>` | `[getTextIgnorePlacement](./index.md#getTextIgnorePlacement\(\))()` |

    Get the TextIgnorePlacement property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getTextJustify](./index.md#getTextJustify\(\))()` |

    Get the TextJustify property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")>` | `[getTextKeepUpright](./index.md#getTextKeepUpright\(\))()` |

    Get the TextKeepUpright property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getTextLetterSpacing](./index.md#getTextLetterSpacing\(\))()` |

    Get the TextLetterSpacing property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getTextLineHeight](./index.md#getTextLineHeight\(\))()` |

    Get the TextLineHeight property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getTextMaxAngle](./index.md#getTextMaxAngle\(\))()` |

    Get the TextMaxAngle property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getTextMaxWidth](./index.md#getTextMaxWidth\(\))()` |

    Get the TextMaxWidth property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[]>` | `[getTextOffset](./index.md#getTextOffset\(\))()` |

    Get the TextOffset property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getTextOpacity](./index.md#getTextOpacity\(\))()` |

    Get the TextOpacity property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getTextOpacityTransition](./index.md#getTextOpacityTransition\(\))()` |

    Get the TextOpacity property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")>` | `[getTextOptional](./index.md#getTextOptional\(\))()` |

    Get the TextOptional property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getTextPadding](./index.md#getTextPadding\(\))()` |

    Get the TextPadding property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getTextPitchAlignment](./index.md#getTextPitchAlignment\(\))()` |

    Get the TextPitchAlignment property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getTextRadialOffset](./index.md#getTextRadialOffset\(\))()` |

    Get the TextRadialOffset property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getTextRotate](./index.md#getTextRotate\(\))()` |

    Get the TextRotate property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getTextRotationAlignment](./index.md#getTextRotationAlignment\(\))()` |

    Get the TextRotationAlignment property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")>` | `[getTextSize](./index.md#getTextSize\(\))()` |

    Get the TextSize property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getTextTransform](./index.md#getTextTransform\(\))()` |

    Get the TextTransform property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[Float](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Float.html "class or interface in java.lang")[]>` | `[getTextTranslate](./index.md#getTextTranslate\(\))()` |

    Get the TextTranslate property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")>` | `[getTextTranslateAnchor](./index.md#getTextTranslateAnchor\(\))()` |

    Get the TextTranslateAnchor property

     |
    | `[TransitionOptions](../TransitionOptions/index.md)` | `[getTextTranslateTransition](./index.md#getTextTranslateTransition\(\))()` |

    Get the TextTranslate property transition options

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[]>` | `[getTextVariableAnchor](./index.md#getTextVariableAnchor\(\))()` |

    Get the TextVariableAnchor property

     |
    | `[PropertyValue](../PropertyValue/index.md)<[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[]>` | `[getTextWritingMode](./index.md#getTextWritingMode\(\))()` |

    Get the TextWritingMode property

     |
    | `protected void` | `[initialize](./index.md#initialize\(java.lang.String,java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") layerId, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceId)` |   |
    | `void` | `[setFilter](./index.md#setFilter\(com.trimblemaps.mapsdk.style.expressions.Expression\))([Expression](../../expressions/Expression/index.md) filter)` |

    Set a single expression filter.

     |
    | `void` | `[setIconColorTransition](./index.md#setIconColorTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the IconColor property transition options

     |
    | `void` | `[setIconHaloBlurTransition](./index.md#setIconHaloBlurTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the IconHaloBlur property transition options

     |
    | `void` | `[setIconHaloColorTransition](./index.md#setIconHaloColorTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the IconHaloColor property transition options

     |
    | `void` | `[setIconHaloWidthTransition](./index.md#setIconHaloWidthTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the IconHaloWidth property transition options

     |
    | `void` | `[setIconOpacityTransition](./index.md#setIconOpacityTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the IconOpacity property transition options

     |
    | `void` | `[setIconTranslateTransition](./index.md#setIconTranslateTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the IconTranslate property transition options

     |
    | `void` | `[setSourceLayer](./index.md#setSourceLayer\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceLayer)` |

    Set the source layer.

     |
    | `void` | `[setTextColorTransition](./index.md#setTextColorTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the TextColor property transition options

     |
    | `void` | `[setTextHaloBlurTransition](./index.md#setTextHaloBlurTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the TextHaloBlur property transition options

     |
    | `void` | `[setTextHaloColorTransition](./index.md#setTextHaloColorTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the TextHaloColor property transition options

     |
    | `void` | `[setTextHaloWidthTransition](./index.md#setTextHaloWidthTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the TextHaloWidth property transition options

     |
    | `void` | `[setTextOpacityTransition](./index.md#setTextOpacityTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the TextOpacity property transition options

     |
    | `void` | `[setTextTranslateTransition](./index.md#setTextTranslateTransition\(com.trimblemaps.mapsdk.style.layers.TransitionOptions\))([TransitionOptions](../TransitionOptions/index.md) options)` |

    Set the TextTranslate property transition options

     |
    | `[SymbolLayer](./index.md)` | `[withFilter](./index.md#withFilter\(com.trimblemaps.mapsdk.style.expressions.Expression\))([Expression](../../expressions/Expression/index.md) filter)` |

    Set a single expression filter.

     |
    | `[SymbolLayer](./index.md)` | `[withProperties](./index.md#withProperties\(com.trimblemaps.mapsdk.style.layers.PropertyValue...\))([PropertyValue](../PropertyValue/index.md)<?>... properties)` |

    Set a property or properties.

     |
    | `[SymbolLayer](./index.md)` | `[withSourceLayer](./index.md#withSourceLayer\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceLayer)` |

    Set the source Layer.

     |

    ### Methods inherited from class com.trimblemaps.mapsdk.style.layers.[Layer](../Layer/index.md)

    `[checkThread](../Layer/index.md#checkThread\(\)), [getId](../Layer/index.md#getId\(\)), [getMaxZoom](../Layer/index.md#getMaxZoom\(\)), [getMinZoom](../Layer/index.md#getMinZoom\(\)), [getNativePtr](../Layer/index.md#getNativePtr\(\)), [getVisibility](../Layer/index.md#getVisibility\(\)), [isDetached](../Layer/index.md#isDetached\(\)), [nativeGetFilter](../Layer/index.md#nativeGetFilter\(\)), [nativeGetId](../Layer/index.md#nativeGetId\(\)), [nativeGetMaxZoom](../Layer/index.md#nativeGetMaxZoom\(\)), [nativeGetMinZoom](../Layer/index.md#nativeGetMinZoom\(\)), [nativeGetSourceId](../Layer/index.md#nativeGetSourceId\(\)), [nativeGetSourceLayer](../Layer/index.md#nativeGetSourceLayer\(\)), [nativeGetVisibility](../Layer/index.md#nativeGetVisibility\(\)), [nativeSetFilter](../Layer/index.md#nativeSetFilter\(java.lang.Object%5B%5D\)), [nativeSetLayoutProperty](../Layer/index.md#nativeSetLayoutProperty\(java.lang.String,java.lang.Object\)), [nativeSetMaxZoom](../Layer/index.md#nativeSetMaxZoom\(float\)), [nativeSetMinZoom](../Layer/index.md#nativeSetMinZoom\(float\)), [nativeSetPaintProperty](../Layer/index.md#nativeSetPaintProperty\(java.lang.String,java.lang.Object\)), [nativeSetSourceLayer](../Layer/index.md#nativeSetSourceLayer\(java.lang.String\)), [setDetached](../Layer/index.md#setDetached\(\)), [setMaxZoom](../Layer/index.md#setMaxZoom\(float\)), [setMinZoom](../Layer/index.md#setMinZoom\(float\)), [setProperties](../Layer/index.md#setProperties\(com.trimblemaps.mapsdk.style.layers.PropertyValue...\))`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### SymbolLayer

        ```
        public SymbolLayer(String layerId, String sourceId)
        ```

        Creates a SymbolLayer.

        -   **Parameters:** `layerId` - the id of the layer

-   ## Method Details

    -   ### initialize

        ```
        protected void initialize(String layerId, String sourceId)
        ```

    -   ### setSourceLayer

        ```
        public void setSourceLayer(String sourceLayer)
        ```

        Set the source layer.

        -   **Parameters:** `sourceLayer` - the source layer to set

    -   ### withSourceLayer

        ```
        @NonNull public SymbolLayer withSourceLayer(String sourceLayer)
        ```

        Set the source Layer.

        -   **Parameters:** `sourceLayer` - the source layer to set
        -   **Returns:** This

    -   ### getSourceId

        ```
        @NonNull public String getSourceId()
        ```

        Get the source id.

        -   **Returns:** id of the source

    -   ### getSourceLayer

        ```
        @NonNull public String getSourceLayer()
        ```

        Get the source layer.

        -   **Returns:** sourceLayer the source layer to get

    -   ### setFilter

        ```
        public void setFilter(@NonNull Expression filter)
        ```

        Set a single expression filter.

        -   **Parameters:** `filter` - the expression filter to set

    -   ### withFilter

        ```
        @NonNull public SymbolLayer withFilter(@NonNull Expression filter)
        ```

        Set a single expression filter.

        -   **Parameters:** `filter` - the expression filter to set
        -   **Returns:** This

    -   ### getFilter

        ```
        @Nullable public Expression getFilter()
        ```

        Get a single expression filter.

        -   **Returns:** the expression filter to get

    -   ### withProperties

        ```
        @NonNull public SymbolLayer withProperties(@NonNull PropertyValue<?>... properties)
        ```

        Set a property or properties.

        -   **Parameters:** `properties` - the var-args properties
        -   **Returns:** This

    -   ### getSymbolPlacement

        ```
        @NonNull public PropertyValue<String> getSymbolPlacement()
        ```

        Get the SymbolPlacement property

        -   **Returns:** property wrapper value around String

    -   ### getSymbolSpacing

        ```
        @NonNull public PropertyValue<Float> getSymbolSpacing()
        ```

        Get the SymbolSpacing property

        -   **Returns:** property wrapper value around Float

    -   ### getSymbolAvoidEdges

        ```
        @NonNull public PropertyValue<Boolean> getSymbolAvoidEdges()
        ```

        Get the SymbolAvoidEdges property

        -   **Returns:** property wrapper value around Boolean

    -   ### getSymbolSortKey

        ```
        @NonNull public PropertyValue<Float> getSymbolSortKey()
        ```

        Get the SymbolSortKey property

        -   **Returns:** property wrapper value around Float

    -   ### getSymbolZOrder

        ```
        @NonNull public PropertyValue<String> getSymbolZOrder()
        ```

        Get the SymbolZOrder property

        -   **Returns:** property wrapper value around String

    -   ### getIconAllowOverlap

        ```
        @NonNull public PropertyValue<Boolean> getIconAllowOverlap()
        ```

        Get the IconAllowOverlap property

        -   **Returns:** property wrapper value around Boolean

    -   ### getIconIgnorePlacement

        ```
        @NonNull public PropertyValue<Boolean> getIconIgnorePlacement()
        ```

        Get the IconIgnorePlacement property

        -   **Returns:** property wrapper value around Boolean

    -   ### getIconOptional

        ```
        @NonNull public PropertyValue<Boolean> getIconOptional()
        ```

        Get the IconOptional property

        -   **Returns:** property wrapper value around Boolean

    -   ### getIconRotationAlignment

        ```
        @NonNull public PropertyValue<String> getIconRotationAlignment()
        ```

        Get the IconRotationAlignment property

        -   **Returns:** property wrapper value around String

    -   ### getIconSize

        ```
        @NonNull public PropertyValue<Float> getIconSize()
        ```

        Get the IconSize property

        -   **Returns:** property wrapper value around Float

    -   ### getIconTextFit

        ```
        @NonNull public PropertyValue<String> getIconTextFit()
        ```

        Get the IconTextFit property

        -   **Returns:** property wrapper value around String

    -   ### getIconTextFitPadding

        ```
        @NonNull public PropertyValue<Float[]> getIconTextFitPadding()
        ```

        Get the IconTextFitPadding property

        -   **Returns:** property wrapper value around Float\[\]

    -   ### getIconImage

        ```
        @NonNull public PropertyValue<String> getIconImage()
        ```

        Get the IconImage property

        -   **Returns:** property wrapper value around String

    -   ### getIconRotate

        ```
        @NonNull public PropertyValue<Float> getIconRotate()
        ```

        Get the IconRotate property

        -   **Returns:** property wrapper value around Float

    -   ### getIconPadding

        ```
        @NonNull public PropertyValue<Float> getIconPadding()
        ```

        Get the IconPadding property

        -   **Returns:** property wrapper value around Float

    -   ### getIconKeepUpright

        ```
        @NonNull public PropertyValue<Boolean> getIconKeepUpright()
        ```

        Get the IconKeepUpright property

        -   **Returns:** property wrapper value around Boolean

    -   ### getIconOffset

        ```
        @NonNull public PropertyValue<Float[]> getIconOffset()
        ```

        Get the IconOffset property

        -   **Returns:** property wrapper value around Float\[\]

    -   ### getIconAnchor

        ```
        @NonNull public PropertyValue<String> getIconAnchor()
        ```

        Get the IconAnchor property

        -   **Returns:** property wrapper value around String

    -   ### getIconPitchAlignment

        ```
        @NonNull public PropertyValue<String> getIconPitchAlignment()
        ```

        Get the IconPitchAlignment property

        -   **Returns:** property wrapper value around String

    -   ### getTextPitchAlignment

        ```
        @NonNull public PropertyValue<String> getTextPitchAlignment()
        ```

        Get the TextPitchAlignment property

        -   **Returns:** property wrapper value around String

    -   ### getTextRotationAlignment

        ```
        @NonNull public PropertyValue<String> getTextRotationAlignment()
        ```

        Get the TextRotationAlignment property

        -   **Returns:** property wrapper value around String

    -   ### getTextField

        ```
        @NonNull public PropertyValue<com.trimblemaps.mapsdk.style.types.Formatted> getTextField()
        ```

        Get the TextField property

        -   **Returns:** property wrapper value around Formatted

    -   ### getTextFont

        ```
        @NonNull public PropertyValue<String[]> getTextFont()
        ```

        Get the TextFont property

        -   **Returns:** property wrapper value around String\[\]

    -   ### getTextSize

        ```
        @NonNull public PropertyValue<Float> getTextSize()
        ```

        Get the TextSize property

        -   **Returns:** property wrapper value around Float

    -   ### getTextMaxWidth

        ```
        @NonNull public PropertyValue<Float> getTextMaxWidth()
        ```

        Get the TextMaxWidth property

        -   **Returns:** property wrapper value around Float

    -   ### getTextLineHeight

        ```
        @NonNull public PropertyValue<Float> getTextLineHeight()
        ```

        Get the TextLineHeight property

        -   **Returns:** property wrapper value around Float

    -   ### getTextLetterSpacing

        ```
        @NonNull public PropertyValue<Float> getTextLetterSpacing()
        ```

        Get the TextLetterSpacing property

        -   **Returns:** property wrapper value around Float

    -   ### getTextJustify

        ```
        @NonNull public PropertyValue<String> getTextJustify()
        ```

        Get the TextJustify property

        -   **Returns:** property wrapper value around String

    -   ### getTextRadialOffset

        ```
        @NonNull public PropertyValue<Float> getTextRadialOffset()
        ```

        Get the TextRadialOffset property

        -   **Returns:** property wrapper value around Float

    -   ### getTextVariableAnchor

        ```
        @NonNull public PropertyValue<String[]> getTextVariableAnchor()
        ```

        Get the TextVariableAnchor property

        -   **Returns:** property wrapper value around String\[\]

    -   ### getTextAnchor

        ```
        @NonNull public PropertyValue<String> getTextAnchor()
        ```

        Get the TextAnchor property

        -   **Returns:** property wrapper value around String

    -   ### getTextMaxAngle

        ```
        @NonNull public PropertyValue<Float> getTextMaxAngle()
        ```

        Get the TextMaxAngle property

        -   **Returns:** property wrapper value around Float

    -   ### getTextWritingMode

        ```
        @NonNull public PropertyValue<String[]> getTextWritingMode()
        ```

        Get the TextWritingMode property

        -   **Returns:** property wrapper value around String\[\]

    -   ### getTextRotate

        ```
        @NonNull public PropertyValue<Float> getTextRotate()
        ```

        Get the TextRotate property

        -   **Returns:** property wrapper value around Float

    -   ### getTextPadding

        ```
        @NonNull public PropertyValue<Float> getTextPadding()
        ```

        Get the TextPadding property

        -   **Returns:** property wrapper value around Float

    -   ### getTextKeepUpright

        ```
        @NonNull public PropertyValue<Boolean> getTextKeepUpright()
        ```

        Get the TextKeepUpright property

        -   **Returns:** property wrapper value around Boolean

    -   ### getTextTransform

        ```
        @NonNull public PropertyValue<String> getTextTransform()
        ```

        Get the TextTransform property

        -   **Returns:** property wrapper value around String

    -   ### getTextOffset

        ```
        @NonNull public PropertyValue<Float[]> getTextOffset()
        ```

        Get the TextOffset property

        -   **Returns:** property wrapper value around Float\[\]

    -   ### getTextAllowOverlap

        ```
        @NonNull public PropertyValue<Boolean> getTextAllowOverlap()
        ```

        Get the TextAllowOverlap property

        -   **Returns:** property wrapper value around Boolean

    -   ### getTextIgnorePlacement

        ```
        @NonNull public PropertyValue<Boolean> getTextIgnorePlacement()
        ```

        Get the TextIgnorePlacement property

        -   **Returns:** property wrapper value around Boolean

    -   ### getTextOptional

        ```
        @NonNull public PropertyValue<Boolean> getTextOptional()
        ```

        Get the TextOptional property

        -   **Returns:** property wrapper value around Boolean

    -   ### getIconOpacity

        ```
        @NonNull public PropertyValue<Float> getIconOpacity()
        ```

        Get the IconOpacity property

        -   **Returns:** property wrapper value around Float

    -   ### getIconOpacityTransition

        ```
        @NonNull public TransitionOptions getIconOpacityTransition()
        ```

        Get the IconOpacity property transition options

        -   **Returns:** transition options for Float

    -   ### setIconOpacityTransition

        ```
        public void setIconOpacityTransition(@NonNull TransitionOptions options)
        ```

        Set the IconOpacity property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getIconColor

        ```
        @NonNull public PropertyValue<String> getIconColor()
        ```

        Get the IconColor property

        -   **Returns:** property wrapper value around String

    -   ### getIconColorAsInt

        ```
        @ColorInt public int getIconColorAsInt()
        ```

        The color of the icon. This can only be used with sdf icons.

        -   **Returns:** int representation of a rgba string color
        -   **Throws:** `[RuntimeException](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/RuntimeException.html "class or interface in java.lang")` - thrown if property isn't a value

    -   ### getIconColorTransition

        ```
        @NonNull public TransitionOptions getIconColorTransition()
        ```

        Get the IconColor property transition options

        -   **Returns:** transition options for String

    -   ### setIconColorTransition

        ```
        public void setIconColorTransition(@NonNull TransitionOptions options)
        ```

        Set the IconColor property transition options

        -   **Parameters:** `options` - transition options for String

    -   ### getIconHaloColor

        ```
        @NonNull public PropertyValue<String> getIconHaloColor()
        ```

        Get the IconHaloColor property

        -   **Returns:** property wrapper value around String

    -   ### getIconHaloColorAsInt

        ```
        @ColorInt public int getIconHaloColorAsInt()
        ```

        The color of the icon's halo. Icon halos can only be used with SDF icons.

        -   **Returns:** int representation of a rgba string color
        -   **Throws:** `[RuntimeException](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/RuntimeException.html "class or interface in java.lang")` - thrown if property isn't a value

    -   ### getIconHaloColorTransition

        ```
        @NonNull public TransitionOptions getIconHaloColorTransition()
        ```

        Get the IconHaloColor property transition options

        -   **Returns:** transition options for String

    -   ### setIconHaloColorTransition

        ```
        public void setIconHaloColorTransition(@NonNull TransitionOptions options)
        ```

        Set the IconHaloColor property transition options

        -   **Parameters:** `options` - transition options for String

    -   ### getIconHaloWidth

        ```
        @NonNull public PropertyValue<Float> getIconHaloWidth()
        ```

        Get the IconHaloWidth property

        -   **Returns:** property wrapper value around Float

    -   ### getIconHaloWidthTransition

        ```
        @NonNull public TransitionOptions getIconHaloWidthTransition()
        ```

        Get the IconHaloWidth property transition options

        -   **Returns:** transition options for Float

    -   ### setIconHaloWidthTransition

        ```
        public void setIconHaloWidthTransition(@NonNull TransitionOptions options)
        ```

        Set the IconHaloWidth property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getIconHaloBlur

        ```
        @NonNull public PropertyValue<Float> getIconHaloBlur()
        ```

        Get the IconHaloBlur property

        -   **Returns:** property wrapper value around Float

    -   ### getIconHaloBlurTransition

        ```
        @NonNull public TransitionOptions getIconHaloBlurTransition()
        ```

        Get the IconHaloBlur property transition options

        -   **Returns:** transition options for Float

    -   ### setIconHaloBlurTransition

        ```
        public void setIconHaloBlurTransition(@NonNull TransitionOptions options)
        ```

        Set the IconHaloBlur property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getIconTranslate

        ```
        @NonNull public PropertyValue<Float[]> getIconTranslate()
        ```

        Get the IconTranslate property

        -   **Returns:** property wrapper value around Float\[\]

    -   ### getIconTranslateTransition

        ```
        @NonNull public TransitionOptions getIconTranslateTransition()
        ```

        Get the IconTranslate property transition options

        -   **Returns:** transition options for Float\[\]

    -   ### setIconTranslateTransition

        ```
        public void setIconTranslateTransition(@NonNull TransitionOptions options)
        ```

        Set the IconTranslate property transition options

        -   **Parameters:** `options` - transition options for Float\[\]

    -   ### getIconTranslateAnchor

        ```
        @NonNull public PropertyValue<String> getIconTranslateAnchor()
        ```

        Get the IconTranslateAnchor property

        -   **Returns:** property wrapper value around String

    -   ### getTextOpacity

        ```
        @NonNull public PropertyValue<Float> getTextOpacity()
        ```

        Get the TextOpacity property

        -   **Returns:** property wrapper value around Float

    -   ### getTextOpacityTransition

        ```
        @NonNull public TransitionOptions getTextOpacityTransition()
        ```

        Get the TextOpacity property transition options

        -   **Returns:** transition options for Float

    -   ### setTextOpacityTransition

        ```
        public void setTextOpacityTransition(@NonNull TransitionOptions options)
        ```

        Set the TextOpacity property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getTextColor

        ```
        @NonNull public PropertyValue<String> getTextColor()
        ```

        Get the TextColor property

        -   **Returns:** property wrapper value around String

    -   ### getTextColorAsInt

        ```
        @ColorInt public int getTextColorAsInt()
        ```

        The color with which the text will be drawn.

        -   **Returns:** int representation of a rgba string color
        -   **Throws:** `[RuntimeException](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/RuntimeException.html "class or interface in java.lang")` - thrown if property isn't a value

    -   ### getTextColorTransition

        ```
        @NonNull public TransitionOptions getTextColorTransition()
        ```

        Get the TextColor property transition options

        -   **Returns:** transition options for String

    -   ### setTextColorTransition

        ```
        public void setTextColorTransition(@NonNull TransitionOptions options)
        ```

        Set the TextColor property transition options

        -   **Parameters:** `options` - transition options for String

    -   ### getTextHaloColor

        ```
        @NonNull public PropertyValue<String> getTextHaloColor()
        ```

        Get the TextHaloColor property

        -   **Returns:** property wrapper value around String

    -   ### getTextHaloColorAsInt

        ```
        @ColorInt public int getTextHaloColorAsInt()
        ```

        The color of the text's halo, which helps it stand out from backgrounds.

        -   **Returns:** int representation of a rgba string color
        -   **Throws:** `[RuntimeException](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/RuntimeException.html "class or interface in java.lang")` - thrown if property isn't a value

    -   ### getTextHaloColorTransition

        ```
        @NonNull public TransitionOptions getTextHaloColorTransition()
        ```

        Get the TextHaloColor property transition options

        -   **Returns:** transition options for String

    -   ### setTextHaloColorTransition

        ```
        public void setTextHaloColorTransition(@NonNull TransitionOptions options)
        ```

        Set the TextHaloColor property transition options

        -   **Parameters:** `options` - transition options for String

    -   ### getTextHaloWidth

        ```
        @NonNull public PropertyValue<Float> getTextHaloWidth()
        ```

        Get the TextHaloWidth property

        -   **Returns:** property wrapper value around Float

    -   ### getTextHaloWidthTransition

        ```
        @NonNull public TransitionOptions getTextHaloWidthTransition()
        ```

        Get the TextHaloWidth property transition options

        -   **Returns:** transition options for Float

    -   ### setTextHaloWidthTransition

        ```
        public void setTextHaloWidthTransition(@NonNull TransitionOptions options)
        ```

        Set the TextHaloWidth property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getTextHaloBlur

        ```
        @NonNull public PropertyValue<Float> getTextHaloBlur()
        ```

        Get the TextHaloBlur property

        -   **Returns:** property wrapper value around Float

    -   ### getTextHaloBlurTransition

        ```
        @NonNull public TransitionOptions getTextHaloBlurTransition()
        ```

        Get the TextHaloBlur property transition options

        -   **Returns:** transition options for Float

    -   ### setTextHaloBlurTransition

        ```
        public void setTextHaloBlurTransition(@NonNull TransitionOptions options)
        ```

        Set the TextHaloBlur property transition options

        -   **Parameters:** `options` - transition options for Float

    -   ### getTextTranslate

        ```
        @NonNull public PropertyValue<Float[]> getTextTranslate()
        ```

        Get the TextTranslate property

        -   **Returns:** property wrapper value around Float\[\]

    -   ### getTextTranslateTransition

        ```
        @NonNull public TransitionOptions getTextTranslateTransition()
        ```

        Get the TextTranslate property transition options

        -   **Returns:** transition options for Float\[\]

    -   ### setTextTranslateTransition

        ```
        public void setTextTranslateTransition(@NonNull TransitionOptions options)
        ```

        Set the TextTranslate property transition options

        -   **Parameters:** `options` - transition options for Float\[\]

    -   ### getTextTranslateAnchor

        ```
        @NonNull public PropertyValue<String> getTextTranslateAnchor()
        ```

        Get the TextTranslateAnchor property

        -   **Returns:** property wrapper value around String

    -   ### finalize

        ```
        protected void finalize() throws Throwable
        ```

        -   **Overrides:** `[finalize](../Layer/index.md#finalize\(\))` in class `[Layer](../Layer/index.md)`
        -   **Throws:** `[Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang")`

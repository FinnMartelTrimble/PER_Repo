---
title: "Class TileServerOptions"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/util/TileServerOptions.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:37.682Z"
---
Package [com.trimblemaps.mapsdk.util](../package-summary/index.md)

# Class TileServerOptions

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.util.TileServerOptions

-   **All Implemented Interfaces:** `android.os.Parcelable`

* * *

public class TileServerOptions extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") implements android.os.Parcelable

Tile server options - baseUrl and similar properties

-   ## Nested Class Summary

    ## Nested classes/interfaces inherited from interface android.os.Parcelable

    `android.os.Parcelable.ClassLoaderCreator<T extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")>, android.os.Parcelable.Creator<T extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")>`

-   ## Field Summary

    Fields

    | Modifier and Type | Field | Description |
    | --- | --- | --- |
    | `static final android.os.Parcelable.Creator<[TileServerOptions](./index.md)>` | `[CREATOR](./index.md#CREATOR)` |
    Inner class responsible for recreating Parcels into objects.

     |

    ### Fields inherited from interface android.os.Parcelable

    `CONTENTS_FILE_DESCRIPTOR, PARCELABLE_WRITE_RETURN_VALUE`

-   ## Constructor Summary

    Constructors

    | Modifier | Constructor | Description |
    | --- | --- | --- |
    | `protected` | `[TileServerOptions](./index.md#%3Cinit%3E\(android.os.Parcel\))(android.os.Parcel in)` |
    Constructs a new tile server options tuple given a parcel.

     |
    |   | `[TileServerOptions](./index.md#%3Cinit%3E\(java.lang.String,java.lang.String,java.lang.String,java.lang.String,java.lang.String,java.lang.String,java.lang.String,java.lang.String,java.lang.String,java.lang.String,java.lang.String,java.lang.String,java.lang.String,java.lang.String,java.lang.String,java.lang.String,java.lang.String,java.lang.String,boolean,java.lang.String,com.trimblemaps.mapsdk.util.DefaultStyle%5B%5D\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") baseURL, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") uriSchemeAlias, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceTemplate, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceDomainName, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceVersionPrefix, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") styleTemplate, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") styleDomainName, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") styleVersionPrefix, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") spritesTemplate, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") spritesDomainName, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") spritesVersionPrefix, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") glyphsTemplate, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") glyphsDomainName, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") glyphsVersionPrefix, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tileTemplate, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tileDomainName, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tileVersionPrefix, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") apiKeyParameterName, boolean apiKeyRequired, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") defaultStyle, [DefaultStyle](../DefaultStyle/index.md)[] defaultStyles)` |

    Construct a new TileServerOptions given string arguments

     |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `int` | `[describeContents](./index.md#describeContents\(\))()` |
    Describe the kinds of special objects contained in this Parcelable instance's marshaled representation.

     |
    | `static [TileServerOptions](./index.md)` | `[get](./index.md#get\(com.trimblemaps.mapsdk.WellKnownTileServer\))([WellKnownTileServer](../../WellKnownTileServer/index.md) tileServer)` |   |
    | `static [TileServerOptions](./index.md)` | `[get](./index.md#get\(com.trimblemaps.mapsdk.WellKnownTileServer,java.lang.String\))([WellKnownTileServer](../../WellKnownTileServer/index.md) tileServer, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") region)` |

    Internal region-aware method that uses TrimbleTileServerOptions factory for Trimble servers while maintaining backward compatibility for other tile servers.

     |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getApiKeyParameterName](./index.md#getApiKeyParameterName\(\))()` |   |
    | `boolean` | `[getApiKeyRequired](./index.md#getApiKeyRequired\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getBaseURL](./index.md#getBaseURL\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getDefaultStyle](./index.md#getDefaultStyle\(\))()` |   |
    | `[DefaultStyle](../DefaultStyle/index.md)[]` | `[getDefaultStyles](./index.md#getDefaultStyles\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getGlyphsDomainName](./index.md#getGlyphsDomainName\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getGlyphsTemplate](./index.md#getGlyphsTemplate\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getGlyphsVersionPrefix](./index.md#getGlyphsVersionPrefix\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getSourceDomainName](./index.md#getSourceDomainName\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getSourceTemplate](./index.md#getSourceTemplate\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getSourceVersionPrefix](./index.md#getSourceVersionPrefix\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getSpritesDomainName](./index.md#getSpritesDomainName\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getSpritesTemplate](./index.md#getSpritesTemplate\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getSpritesVersionPrefix](./index.md#getSpritesVersionPrefix\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getStyleDomainName](./index.md#getStyleDomainName\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getStyleTemplate](./index.md#getStyleTemplate\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getStyleVersionPrefix](./index.md#getStyleVersionPrefix\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getTileDomainName](./index.md#getTileDomainName\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getTileTemplate](./index.md#getTileTemplate\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getTileVersionPrefix](./index.md#getTileVersionPrefix\(\))()` |   |
    | `[String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang")` | `[getUriSchemeAlias](./index.md#getUriSchemeAlias\(\))()` |   |
    | `void` | `[setApiKeyParameterName](./index.md#setApiKeyParameterName\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") apiKeyParameterName)` |   |
    | `void` | `[setApiKeyRequired](./index.md#setApiKeyRequired\(boolean\))(boolean isRequired)` |   |
    | `void` | `[setBaseURL](./index.md#setBaseURL\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") baseURL)` |   |
    | `void` | `[setDefaultStyle](./index.md#setDefaultStyle\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") defaultStyleName)` |   |
    | `void` | `[setDefaultStyles](./index.md#setDefaultStyles\(com.trimblemaps.mapsdk.util.DefaultStyle%5B%5D\))([DefaultStyle](../DefaultStyle/index.md)[] defaultStyles)` |   |
    | `void` | `[setGlyphsDomainName](./index.md#setGlyphsDomainName\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") glyphsDomainName)` |   |
    | `void` | `[setGlyphsTemplate](./index.md#setGlyphsTemplate\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") glyphsTemplate)` |   |
    | `void` | `[setGlyphsVersionPrefix](./index.md#setGlyphsVersionPrefix\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") glyphsVersionPrefix)` |   |
    | `void` | `[setSourceDomainName](./index.md#setSourceDomainName\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") domainName)` |   |
    | `void` | `[setSourceTemplate](./index.md#setSourceTemplate\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceTemplate)` |   |
    | `void` | `[setSourceVersionPrefix](./index.md#setSourceVersionPrefix\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") sourceVersionPrefix)` |   |
    | `void` | `[setSpritesDomainName](./index.md#setSpritesDomainName\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") spritesDomainName)` |   |
    | `void` | `[setSpritesTemplate](./index.md#setSpritesTemplate\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") spritesTemplate)` |   |
    | `void` | `[setSpritesVersionPrefix](./index.md#setSpritesVersionPrefix\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") spritesVersionPrefix)` |   |
    | `void` | `[setStyleDomainName](./index.md#setStyleDomainName\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") styleDomainName)` |   |
    | `void` | `[setStyleTemplate](./index.md#setStyleTemplate\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") styleTemplate)` |   |
    | `void` | `[setStyleVersionPrefix](./index.md#setStyleVersionPrefix\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") styleVersionPrefix)` |   |
    | `void` | `[setTileDomainName](./index.md#setTileDomainName\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tileDomainName)` |   |
    | `void` | `[setTileTemplate](./index.md#setTileTemplate\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tileTemplate)` |   |
    | `void` | `[setTileVersionPrefix](./index.md#setTileVersionPrefix\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tileVersionPrefix)` |   |
    | `void` | `[setUriSchemeAlias](./index.md#setUriSchemeAlias\(java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") uriSchemeAlias)` |   |
    | `void` | `[writeToParcel](./index.md#writeToParcel\(android.os.Parcel,int\))(android.os.Parcel out, int flags)` |

    Flatten this object in to a Parcel.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details

    -   ### CREATOR

        ```
        public static final android.os.Parcelable.Creator<TileServerOptions> CREATOR
        ```

        Inner class responsible for recreating Parcels into objects.

-   ## Constructor Details

    -   ### TileServerOptions

        ```
        public TileServerOptions(String baseURL, String uriSchemeAlias, String sourceTemplate, String sourceDomainName, @Nullable String sourceVersionPrefix, String styleTemplate, String styleDomainName, @Nullable String styleVersionPrefix, String spritesTemplate, String spritesDomainName, @Nullable String spritesVersionPrefix, String glyphsTemplate, String glyphsDomainName, @Nullable String glyphsVersionPrefix, String tileTemplate, String tileDomainName, @Nullable String tileVersionPrefix, String apiKeyParameterName, boolean apiKeyRequired, String defaultStyle, DefaultStyle[] defaultStyles)
        ```

        Construct a new TileServerOptions given string arguments

        -   **Parameters:** `baseURL` - tile server base url

    -   ### TileServerOptions

        ```
        protected TileServerOptions(android.os.Parcel in)
        ```

        Constructs a new tile server options tuple given a parcel.

        -   **Parameters:** `in` - the parcel containing the tile server options values

-   ## Method Details

    -   ### setBaseURL

        ```
        public void setBaseURL(String baseURL)
        ```

    -   ### getBaseURL

        ```
        public String getBaseURL()
        ```

    -   ### setUriSchemeAlias

        ```
        public void setUriSchemeAlias(String uriSchemeAlias)
        ```

    -   ### getUriSchemeAlias

        ```
        public String getUriSchemeAlias()
        ```

    -   ### setSourceTemplate

        ```
        public void setSourceTemplate(String sourceTemplate)
        ```

    -   ### getSourceTemplate

        ```
        public String getSourceTemplate()
        ```

    -   ### setSourceDomainName

        ```
        public void setSourceDomainName(String domainName)
        ```

    -   ### getSourceDomainName

        ```
        public String getSourceDomainName()
        ```

    -   ### setSourceVersionPrefix

        ```
        public void setSourceVersionPrefix(String sourceVersionPrefix)
        ```

    -   ### getSourceVersionPrefix

        ```
        public String getSourceVersionPrefix()
        ```

    -   ### setStyleTemplate

        ```
        public void setStyleTemplate(String styleTemplate)
        ```

    -   ### getStyleTemplate

        ```
        public String getStyleTemplate()
        ```

    -   ### setStyleDomainName

        ```
        public void setStyleDomainName(String styleDomainName)
        ```

    -   ### getStyleDomainName

        ```
        public String getStyleDomainName()
        ```

    -   ### setStyleVersionPrefix

        ```
        public void setStyleVersionPrefix(String styleVersionPrefix)
        ```

    -   ### getStyleVersionPrefix

        ```
        public String getStyleVersionPrefix()
        ```

    -   ### setSpritesTemplate

        ```
        public void setSpritesTemplate(String spritesTemplate)
        ```

    -   ### getSpritesTemplate

        ```
        public String getSpritesTemplate()
        ```

    -   ### setSpritesDomainName

        ```
        public void setSpritesDomainName(String spritesDomainName)
        ```

    -   ### getSpritesDomainName

        ```
        public String getSpritesDomainName()
        ```

    -   ### setSpritesVersionPrefix

        ```
        public void setSpritesVersionPrefix(String spritesVersionPrefix)
        ```

    -   ### getSpritesVersionPrefix

        ```
        public String getSpritesVersionPrefix()
        ```

    -   ### setGlyphsTemplate

        ```
        public void setGlyphsTemplate(String glyphsTemplate)
        ```

    -   ### getGlyphsTemplate

        ```
        public String getGlyphsTemplate()
        ```

    -   ### setGlyphsDomainName

        ```
        public void setGlyphsDomainName(String glyphsDomainName)
        ```

    -   ### getGlyphsDomainName

        ```
        public String getGlyphsDomainName()
        ```

    -   ### setGlyphsVersionPrefix

        ```
        public void setGlyphsVersionPrefix(String glyphsVersionPrefix)
        ```

    -   ### getGlyphsVersionPrefix

        ```
        public String getGlyphsVersionPrefix()
        ```

    -   ### setTileTemplate

        ```
        public void setTileTemplate(String tileTemplate)
        ```

    -   ### getTileTemplate

        ```
        public String getTileTemplate()
        ```

    -   ### setTileDomainName

        ```
        public void setTileDomainName(String tileDomainName)
        ```

    -   ### getTileDomainName

        ```
        public String getTileDomainName()
        ```

    -   ### setTileVersionPrefix

        ```
        public void setTileVersionPrefix(String tileVersionPrefix)
        ```

    -   ### getTileVersionPrefix

        ```
        public String getTileVersionPrefix()
        ```

    -   ### setApiKeyParameterName

        ```
        public void setApiKeyParameterName(String apiKeyParameterName)
        ```

    -   ### getApiKeyParameterName

        ```
        public String getApiKeyParameterName()
        ```

    -   ### setApiKeyRequired

        ```
        public void setApiKeyRequired(boolean isRequired)
        ```

    -   ### getApiKeyRequired

        ```
        public boolean getApiKeyRequired()
        ```

    -   ### setDefaultStyles

        ```
        public void setDefaultStyles(DefaultStyle[] defaultStyles)
        ```

    -   ### getDefaultStyles

        ```
        public DefaultStyle[] getDefaultStyles()
        ```

    -   ### setDefaultStyle

        ```
        public void setDefaultStyle(String defaultStyleName)
        ```

    -   ### getDefaultStyle

        ```
        public String getDefaultStyle()
        ```

    -   ### describeContents

        ```
        public int describeContents()
        ```

        Describe the kinds of special objects contained in this Parcelable instance's marshaled representation.

        -   **Specified by:** `describeContents` in interface `android.os.Parcelable`
        -   **Returns:** a bitmask indicating the set of special object types marshaled by this Parcelable object instance.

    -   ### writeToParcel

        ```
        public void writeToParcel(@NonNull android.os.Parcel out, int flags)
        ```

        Flatten this object in to a Parcel.

        -   **Specified by:** `writeToParcel` in interface `android.os.Parcelable`
        -   **Parameters:** `out` - The Parcel in which the object should be written.

    -   ### get

        ```
        public static TileServerOptions get(WellKnownTileServer tileServer)
        ```

    -   ### get

        ```
        public static TileServerOptions get(WellKnownTileServer tileServer, String region)
        ```

        Internal region-aware method that uses TrimbleTileServerOptions factory for Trimble servers while maintaining backward compatibility for other tile servers.

        -   **Parameters:** `tileServer` - the tile server type
        -   **Returns:** TileServerOptions configured for the specified server and region

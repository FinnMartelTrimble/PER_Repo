---
title: "@trimblemaps/trimblemaps-singlesearch 1.0.0 | Documentation"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/single-search/"
section: "api-reference"
api_category: "other"
sdk_version: null
fetched_at: "2026-11-03T23:51:32.641Z"
---
[JavaScript Maps SDK](https://developer.trimblemaps.com/maps-sdk/guide/)

-   [Developer Guide](https://developer.trimblemaps.com/maps-sdk/guide/)
-   [API](../other-maps-sdk-api/index.md)
-   [Examples](../../examples/pages/index.md)
-   [Style Specification](https://developer.trimblemaps.com/maps-sdk/style-spec/)
-   [Release Notes](https://developer.trimblemaps.com/maps-sdk/release-notes/)

[Trimble MAPS JavaScript 1.0.0](https://developer.trimblemaps.com/trimble-maps/2.0/api/)

-   [Single Search Add-on](#single-search-add-on)
-   [SingleSearch ▸](#singlesearch)

    -   Instance members
    -   [#setSearchOption](#singlesearchsetsearchoption)
    -   [#setMarkerStyle](#singlesearchsetmarkerstyle)
    -   [#setMarkerConfig](#singlesearchsetmarkerconfig)
    -   [#setPopupConfig](#singlesearchsetpopupconfig)
    -   [#removeMarker](#singlesearchremovemarker)

    -   Events
    -   [inputfocus ⓔ](#singlesearcheventinputfocus)
    -   [inputblur ⓔ](#singlesearcheventinputblur)
    -   [locationselected ⓔ](#singlesearcheventlocationselected)
    -   [searchcomplete ⓔ](#singlesearcheventsearchcomplete)
    -   [geolocationfailed ⓔ](#singlesearcheventgeolocationfailed)
    -   [popupClosed ⓔ](#singlesearcheventpopupclosed)

-   [Option Types](#option-types)
-   [SearchOption](#searchoption)
-   [MarkerConfig](#markerconfig)
-   [MarkerStyle](#markerstyle)
-   [PopupConfig](#popupconfig)

## Single Search Add-on

Single Search addon control provides a single box for all search types.

### SingleSearch[](#singlesearch)

Single Search Addon

```
new SingleSearch(options: Object)
```

Extends TrimbleMaps.Evented

###### Parameters

`options` `([Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object))`

| Name | Type | Description |
| --- | --- | --- |
| `options.placeholderText` | `[string](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String)` (default: `'Address...'`) | Placeholder text for the search box. |
| `options.doneTypingInterval` | `[number](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Number)` (default: `700`) | The debounce value in milliseconds. The search web service request fire rate limit to this value. |
| `options.minSearchTextLength` | `[number](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Number)` (default: `3`) | If search text is longer than this value, then search can be started. |
| `options.locationRelevance` | `[string](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String)` (default: `null`) | Available values are “mapCenter”, “device”, or null. If it is set, map view center or device location will be used to assist search. |
| `options.hideResults` | `[boolean](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Boolean)` (default: `false`) | Hide results list or not when a result item is clicked on or enter key is pressed on a focused item. |
| `options.searchOption` | `[SearchOption](#searchoption)` | Optional. See the section below. |
| `options.markerStyle` | `[MarkerStyle](#markerstyle)` | Optional. See the section below. |
| `options.markerConfig` | `[MarkerConfig](#markerconfig)` | Optional. See the section below. |
| `options.popupConfig` | `[PopupConfig](#popupconfig)` | Optional. See the section below. |

###### Instance Members

▸ setSearchOption(key, value)

Sets a value for a property of the searchOption.

```
setSearchOption(key: ("query" | "maxResults" | "currentLonLat" | "excludedSearchTypes" | "poiCategories" | "countries" | "countryType" | "states" | "region" | "success" | "failure"), value: any)
```

###### Parameters

`key` ``((`"query"` | `"maxResults"` | `"currentLonLat"` | `"excludedSearchTypes"` | `"poiCategories"` | `"countries"` | `"countryType"` | `"states"` | `"region"` | `"success"` | `"failure"`))``

`value` `(any)`

▸ setMarkerStyle(key, value)

Sets a value for a property of the markerStyle.

```
setMarkerStyle(key: ("externalGraphic" | "graphicHeight" | "graphicWidth" | "graphicXOffset" | "graphicYOffset"), value: any)
```

###### Parameters

`key` ``((`"externalGraphic"` | `"graphicHeight"` | `"graphicWidth"` | `"graphicXOffset"` | `"graphicYOffset"`))``

`value` `(any)`

▸ setMarkerConfig(key, value)

Sets a value for a property of the markerConfig.

```
setMarkerConfig(key: ("exclusive" | "centerOnMap" | "zoomLevel"), value: any)
```

###### Parameters

`key` ``((`"exclusive"` | `"centerOnMap"` | `"zoomLevel"`))``

`value` `(any)`

▸ setPopupConfig(key, value)

Sets a value for a property of the popupConfig.

```
setPopupConfig(key: ("show" | "className" | "size" | "offset" | "closeBox"), value: any)
```

###### Parameters

`key` ``((`"show"` | `"className"` | `"size"` | `"offset"` | `"closeBox"`))``

`value` `(any)`

▸ removeMarker()

Remove the marker (and popup) from the map

```
removeMarker()
```

###### Example

```

    // Initialize the control
var singleSearchControl = new TrimbleMapsControl.SingleSearch({ // options }).addTo(map);
// After a search has been performed and the marker is no longer needed
singleSearchControl.removeMarker();
```

###### Events

▸ inputfocus

Fired when the input of the control gets focus.

```
inputfocus
```

Type: [Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object)

###### Example

```

    // Initialize the control
var singleSearchControl = new TrimbleMapsControl.SingleSearch({ // options });
// Listen for the event
singleSearchControl.on('inputfocus', function(){
  console.log('Control input focused');
});
```

▸ inputblur

Fired when the input of the control loses focus.

```
inputblur
```

Type: [Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object)

###### Example

```

    // Initialize the control
var singleSearchControl = new TrimbleMapsControl.SingleSearch({ // options });
// Listen for the event
singleSearchControl.on('inputblur', function(){
  console.log('Control input blurred');
});
```

▸ locationselected

Fired when a location is selected from the list.

```
locationselected
```

Type: [Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object)

###### Properties

`location` `([Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object))` : object that has the location information.

###### Example

```

    // Initialize the control
var singleSearchControl = new TrimbleMapsControl.SingleSearch({ // options });
// Listen for the event
singleSearchControl.on('locationselected', function(evt){
  console.log(evt.location);
});
```

▸ searchcomplete

Fired when a the search results are returned.

```
searchcomplete
```

Type: [Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object)

###### Properties

`locations` `([Array](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array))` : array of location information matching the search term.

###### Example

```

    // Initialize the control
var singleSearchControl = new TrimbleMapsControl.SingleSearch({ // options });
// Listen for the event
singleSearchControl.on('searchcomplete', function(evt){
  console.log(evt.locations);
});
```

▸ geolocationfailed

Fired when the browser's geolocation call fails.

```
geolocationfailed
```

Type: [Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object)

###### Properties

`error` `([Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object))` : error returned from the browser.

###### Example

```

    // Initialize the control
var singleSearchControl = new TrimbleMapsControl.SingleSearch({ // options });
// Listen for the event
singleSearchControl.on('geolocationfailed', function(evt){
  console.log(evt.error);
});
```

▸ popupClosed

Fired when the location popup closes.

```
popupClosed
```

Type: [Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object)

###### Properties

`popup` `(Popup)` : the popup being closed.

###### Example

```

    // Initialize the control
var singleSearchControl = new TrimbleMapsControl.SingleSearch({ // options });
// Listen for the event
singleSearchControl.on('popupClosed', function(evt){
  console.log('Popup closed');
});
```

## Option Types

Types used in the options property of the add-on

### SearchOption[](#searchoption)

```
SearchOption
```

Type: [Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object)

###### Properties

`query` `([string](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String)?)` : If it is not null, the search input box value will be ignored by the control. It is optional.

`maxResults` `([number](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Number)?)` : Maximum returned results.

`currentLonLat` `(LngLat?)` : Search near the location provided. Latitude and longitude values are in degrees. It is optional. The control can set current location based on navigator.geolocation location or map view center. They are optional too.

`excludedSearchTypes` `([string](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String)?)` : Comma-separated list of types to exclude from the search.

`poiCategories` `([string](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String)?)` : Comma-separated list of POI category names by which you want to filter all POI results.

`countries` `([string](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String)?)` : Comma-separated list of country abbreviations by which you want to filter all results.

`countryType` ``((`"ISO"` | `"FIPS"` | `"GENC2"` | `"GENC3"`)?)``

`states` `([string](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String)?)` : Comma-separated list of state abbreviations by which you want to filter all results.

`region` `((Common.Region.NA | Common.Region.EU | Common.Region.WW))` : Required.

`success` `([Function](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/function))` : If it is provided, it will replace the control built-in handler method.

`failure` `([Function](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/function))` : If it is provided, it will replace the control built-in handler method.

### MarkerConfig[](#markerconfig)

```
MarkerConfig
```

Type: [Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object)

###### Properties

`exclusive` `([boolean](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Boolean)?)` : If true, erases all other makers first.

`centerOnMap` `([boolean](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Boolean)?)` : Center the marker on the map.

`zoomLevel` `([number](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Number)?)` : Centers the marker at the zoom level.

### MarkerStyle[](#markerstyle)

```
MarkerStyle
```

Type: [Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object)

###### Properties

`externalGraphic` `([string](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String)?)` : If the URL is supplied, it will replace the default icon. If null, the control will choose icon for the marker based on result type.

`graphicHeight` `([number](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Number)?)` : Marker height in pixels.

`graphicWidth` `([number](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Number)?)` : Marker width in pixels.

`graphicXOffset` `([number](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Number)?)` : Marker x-direction offset.

`graphicYOffset` `([number](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Number)?)` : Marker y-direction offset.

### PopupConfig[](#popupconfig)

```
PopupConfig
```

Type: [Object](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object)

###### Properties

`show` `([boolean](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Boolean)?)` : If true, shows popup with the marker.

`className` `([string](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String)?)` : CSS class name. If you change this value, you need to add your CSS class to your style file.

`offset` `([number](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Number)?)` : Popup location offset.

`closeBox` `([boolean](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Boolean)?)` : If true, shows the close button on the popup.

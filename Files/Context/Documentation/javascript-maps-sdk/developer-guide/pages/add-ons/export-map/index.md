---
title: "Export Map Add-on"
source_url: "https://developer.trimblemaps.com/maps-sdk/guide/add-ons/export-map/"
section: "developer-guide"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:35:58.111Z"
---
# Export Map Add-on

The Export Map add-on allows printing of the map

### Example setup

[View a working demo](../../../../examples/pages/export-map-addon/index.md) and follow the steps below to create your own

```html
<link href="https://maps-sdk.trimblemaps.com/addon/trimblemaps-exportmap-2.1.0.css" rel="stylesheet">
<!-- Export Map addon reference css -->
```

```html
<script src="https://maps-sdk.trimblemaps.com/addon/trimblemaps-exportmap-2.1.0.js"></script>
<!-- Export Map addon reference js -->
```

```js
TrimbleMaps.setAPIKey("YOUR_ACCESS_TOKEN");

var map = (window.map = new TrimbleMaps.Map({
  container: "map",
  style: TrimbleMaps.Common.Style.TRANSPORTATION,
  zoom: 12.5,
  center: [-77.01866, 38.888],
  region: TrimbleMaps.Common.Region.NA,
  //printing requires that the renderer preserve the drawing buffer
  preserveDrawingBuffer: true
}));

// capture the dimensions of the map element
const clientHeight = document.getElementById('map').clientHeight;
const clientWidth = document.getElementById('map').clientWidth;

// setup the export map control
const exportMap = new TrimbleMapsControl.ExportMap(
{
    pageTitle: 'Printed Map',
    top: 0,
    left: 0,
    height: clientHeight,
    width: clientWidth,
    addButton: true
});

// add control to map
map.addControl(exportMap);
```

### Customization Options

| Parameter | Type/Values | Description |
| --- | --- | --- |
| `pageTitle` |
```
String
```

 | Default: Trimble Maps
The title of the print preview window |
| `top` |

```
Number
```

 | Specifies the distance in pixels from the top side of the work area where the new window will be generated. |
| `left` |  | Specifies the distance in pixels from the left side of the work area where the new window will be generated. |
| `height` |  | Specifies the height in pixels of the print preview window. |
| `width` |  | Specifies the width in pixels of the print preview window. |
| `addButton` |

```
Boolean
```

 | Indicates if there should be a button added to the map. |
| `attributionPosition` |  | Indicates the location on the map to place the attribution. Valid values include ‘bottom-right’, ‘bottom-left’, ’top-right’, ’top-left’. The default is ‘bottom-right’ |

### API Documentation

[View Export Map API Documentation](../../../api/export-map)

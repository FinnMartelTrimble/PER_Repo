---
title: "Getting Started with JavaScript Maps SDK"
source_url: "https://developer.trimblemaps.com/maps-sdk/guide/getting-started/"
section: "developer-guide"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:38:13.945Z"
---
# Getting Started with JavaScript Maps SDK

The instructions below show how to quickly add a map to your application.

You will need an API key to get started. [Request a free, trial API Key](/get-an-api-key). *(Only maps of the U.S. and Canada are available with a trial key.)*

After that, it is just a few lines of code to show a map.

### CDN Example

> **Note**
>
> We recommend using a localhost server when testing map display, routing, or geocoding features. Running your code from a local server helps avoid Cross-Origin Resource Sharing (CORS) errors and other common development issues.

Include the JavaScript and CSS files in the `<head>` of your HTML file.

```html
<link href="https://maps-sdk.trimblemaps.com/v4/trimblemaps-4.2.10.css" rel="stylesheet">
<script src="https://maps-sdk.trimblemaps.com/v4/trimblemaps-4.2.10.js"></script>
```

Include the following code in the `<body>` of your HTML file. This code instantiates a new [Map](../../../api-reference/other-maps-sdk-api/index.md#map) object and defines the HTML element that will contain it.

```html
<script>
  TrimbleMaps.setAPIKey("YOUR_KEY_HERE");

  var myMap = new TrimbleMaps.Map({
    container: "myMap",
    center: new TrimbleMaps.LngLat(-96, 35),
    zoom: 3
  });

myMap.on('load', function() {
  // customize your map once loaded
});
</script>
```

### Module Bundler Example

Install the [npm package](https://www.npmjs.com/package/@trimblemaps/trimblemaps-js).

```bash
npm install --save @trimblemaps/trimblemaps-js
```

For module bundlers, include only the CSS file in the `<head>` of your HTML file. The JavaScript is imported in your module code. This code instantiates a new [Map](../../../maps-sdk/api/#map) object. Update the code to include the ID for the div you would like the map rendered inside of.

```html
<link href="https://maps-sdk.trimblemaps.com/v4/trimblemaps-4.2.10.css" rel="stylesheet">
```

```js
import TrimbleMaps from "@trimblemaps/trimblemaps-js";

TrimbleMaps.setAPIKey("YOUR_KEY_HERE");

const myMap = new TrimbleMaps.Map({
  container: "myMap",
  center: new TrimbleMaps.LngLat(-96, 35),
  zoom: 3
});

myMap.on('load', function() {
  // customize your map once loaded
});
```

The Map constructor takes an [options](../../../maps-sdk/api/#map) object. The only required option attribute is the container.

The preceding example assumes that your HTML document contains an element with the id “myMap” as follows:

```html
<div id="myMap" style="height: 600px; width: 800px;"></div>
```

#### Dark Mode

The Maps SDK also supports a dark-mode UI (opt-in, not automatic) by adding `class="trimblemaps-dark"` to the map div.

Take a look at a [dark mode example](https://developer.trimblemaps.com/maps-sdk/examples/dark-mode/).

### Strict CSP Environments

For web apps with a strict Content Security Policy (CSP), [CSP JS](https://maps-sdk.trimblemaps.com/v3/trimblemaps-3.15.0-csp.js) and [Worker JS](https://maps-sdk.trimblemaps.com/v3/trimblemaps-3.15.0-csp-worker.js) files are available.

-   The strict CSP bundle also requires manually setting the path to the TrimbleMaps worker source to use the worker.js file.
-   The CSP and worker.js must be served from the same origin as the page that loads it.

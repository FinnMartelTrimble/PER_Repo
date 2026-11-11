---
title: "Places"
source_url: "https://developer.trimblemaps.com/maps-sdk/guide/map-layers/places/"
section: "developer-guide"
api_category: null
sdk_version: null
fetched_at: "2026-11-03T23:36:43.320Z"
---
# Places

Trimble Maps maintains an ever-growing places database that includes tens of thousands of commercial locations across North America that serve the transportation industry. These places range from distribution centers and manufacturing facilities to truck stops and rest areas.

You can display those places on the map. Many places include a boundary polygon around the site and entry and exit gates for trucks.

![Places Layer](https://developer.trimblemaps.com/maps-sdk/img/guide_places.png)

Get the visibility of the places layer.

```javascript
const placesVisible = myMap.isVisible();
```

Set the visibility of the places layer.

```javascript
myMap.setPlacesVisibility(true);
```

Toggle the visibility of the places layer.

```javascript
myMap.togglePlacesVisibility();
```

Optionally enable a pop-up menu to display place details when clicked.

```javascript
const placeClickControl = new TrimbleMaps.PlaceClickControl();
myMap.addControl(placeClickControl);
```

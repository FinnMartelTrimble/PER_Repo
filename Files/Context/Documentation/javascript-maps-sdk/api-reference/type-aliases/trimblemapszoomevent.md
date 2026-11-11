---
title: "TrimbleMapsZoomEvent"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/trimblemapszoomevent/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:51:11.533Z"
---
# TrimbleMapsZoomEvent

> **TrimbleMapsZoomEvent**: `object`

A `TrimbleMapsZoomEvent` is the event type for the boxzoom-related map events emitted by the [BoxZoomHandler](../classes/boxzoomhandler.md).

## Type declaration

### originalEvent

> **originalEvent**: `MouseEvent`

The DOM event that triggered the boxzoom event. Can be a `MouseEvent` or `KeyboardEvent`

### target

> **target**: [`Map`](../classes/map.md)

The `Map` instance that triggered the event

### type

> **type**: `"boxzoomstart"` | `"boxzoomend"` | `"boxzoomcancel"`

The type of boxzoom event. One of `boxzoomstart`, `boxzoomend` or `boxzoomcancel`

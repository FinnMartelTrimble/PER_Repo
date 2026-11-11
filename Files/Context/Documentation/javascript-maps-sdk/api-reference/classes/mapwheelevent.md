---
title: "MapWheelEvent"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/mapwheelevent/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:39:28.029Z"
---
# MapWheelEvent

`MapWheelEvent` is the event type for the `wheel` map event.

## Extends

-   [`Event`](./event.md)

## Accessors

### defaultPrevented

> `get` **defaultPrevented**(): `boolean`

`true` if `preventDefault` has been called.

#### Returns

`boolean`

## Constructors

### new MapWheelEvent()

> **new MapWheelEvent**(`type`: `string`, `map`: [`Map`](./map.md), `originalEvent`: `WheelEvent`): [`MapWheelEvent`](./mapwheelevent.md)

#### Parameters

| Parameter | Type |
| --- | --- |
| `type` | `string` |
| `map` | [`Map`](./map.md) |
| `originalEvent` | `WheelEvent` |

#### Returns

[`MapWheelEvent`](./mapwheelevent.md)

#### Overrides

`Event.constructor`

## Methods

### preventDefault()

> **preventDefault**(): `void`

Prevents subsequent default processing of the event by the map.

Calling this method will prevent the behavior of [ScrollZoomHandler](./scrollzoomhandler.md).

#### Returns

`void`

## Properties

### originalEvent

> **originalEvent**: `WheelEvent`

The DOM event which caused the map event.

* * *

### target

> **target**: [`Map`](./map.md)

The `Map` object that fired the event.

* * *

### type

> **type**: `"wheel"`

The event type.

#### Overrides

`Event.type`

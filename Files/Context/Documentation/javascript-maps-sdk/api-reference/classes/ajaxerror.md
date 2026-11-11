---
title: "AJAXError"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/ajaxerror/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:31:39.368Z"
---
# AJAXError

An error thrown when a HTTP request results in an error response.

## Extends

-   `Error`

## Constructors

### new AJAXError()

> **new AJAXError**(`status`: `number`, `statusText`: `string`, `url`: `string`, `body`: `Blob`): [`AJAXError`](./ajaxerror.md)

#### Parameters

| Parameter | Type | Description |
| --- | --- | --- |
| `status` | `number` | The response’s HTTP status code. |
| `statusText` | `string` | The response’s HTTP status text. |
| `url` | `string` | The request’s URL. |
| `body` | `Blob` | The response’s body. |

#### Returns

[`AJAXError`](./ajaxerror.md)

#### Overrides

`Error.constructor`

## Properties

### body

> **body**: `Blob`

The response’s body.

* * *

### status

> **status**: `number`

The response’s HTTP status code.

* * *

### statusText

> **statusText**: `string`

The response’s HTTP status text.

* * *

### url

> **url**: `string`

The request’s URL.

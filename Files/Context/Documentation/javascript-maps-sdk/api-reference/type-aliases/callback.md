---
title: "Callback()<T>"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/callback/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:49:26.475Z"
---
# Callback()<T>

> **Callback**<`T`\>: (`error`?: `Error` | `null`, `result`?: `T` | `null`) => `void`

A callback definition.

## Example

```ts
asyncFunction((error, result) => {
     if (error) {
         // handle error
     } else if (result) {
         // handle success
     }
});
```

## Type Parameters

| Type Parameter |
| --- |
| `T` |

## Parameters

| Parameter | Type |
| --- | --- |
| `error`? | `Error` | `null` |
| `result`? | `T` | `null` |

## Returns

`void`

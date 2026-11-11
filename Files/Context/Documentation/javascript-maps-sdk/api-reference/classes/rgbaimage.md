---
title: "RGBAImage"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/classes/rgbaimage/"
section: "api-reference"
api_category: "classes"
sdk_version: null
fetched_at: "2026-11-03T23:40:50.708Z"
---
# RGBAImage

An object to store image data not premultiplied, because ImageData is not premultiplied. UNPACK\_PREMULTIPLY\_ALPHA\_WEBGL must be used when uploading to a texture.

## Properties

### data

> **data**: `Uint8Array`

data must be a Uint8Array instead of Uint8ClampedArray because texImage2D does not support Uint8ClampedArray in all browsers.

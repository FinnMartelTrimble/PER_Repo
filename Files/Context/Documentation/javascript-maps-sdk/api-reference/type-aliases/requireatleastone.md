---
title: "RequireAtLeastOne<T>"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/requireatleastone/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:50:50.130Z"
---
# RequireAtLeastOne<T>

> **RequireAtLeastOne**<`T`\>: `{ [K in keyof T]-?: Required<Pick<T, K>> & Partial<Pick<T, Exclude<keyof T, K>>> }`\[keyof `T`\]

A helper to allow require of at least one property

## Type Parameters

| Type Parameter |
| --- |
| `T` |

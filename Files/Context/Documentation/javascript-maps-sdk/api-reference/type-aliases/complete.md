---
title: "Complete <T>"
source_url: "https://developer.trimblemaps.com/maps-sdk/api/type-aliases/complete/"
section: "api-reference"
api_category: "type-aliases"
sdk_version: null
fetched_at: "2026-11-03T23:49:34.411Z"
---
# Complete <T>

> **Complete**<`T`\>: { \[P in keyof Required<T>\]: Pick<T, P> extends Required<Pick<T, P>> ? T\[P\] : T\[P\] | undefined }

Makes optional keys required and add the the undefined type.

```ts
interface Test {
 foo: number;
 bar?: number;
 baz: number | undefined;
}

Complete<Test> {
 foo: number;
 bar: number | undefined;
 baz: number | undefined;
}
```

See [https://medium.com/terria/typescript-transforming-optional-properties-to-required-properties-that-may-be-undefined-7482cb4e1585](https://medium.com/terria/typescript-transforming-optional-properties-to-required-properties-that-may-be-undefined-7482cb4e1585)

## Type Parameters

| Type Parameter |
| --- |
| `T` |

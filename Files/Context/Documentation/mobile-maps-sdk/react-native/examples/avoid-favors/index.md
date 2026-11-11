---
title: "Avoid Favors"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/examples/react-native-maps/avoid-favors/"
platform: "react-native"
content_type: "examples"
fetched_at: "2026-11-03T23:34:16.875Z"
---
# Avoid Favors

List avoid and favor sets configured for your Trimble Maps account using the services API.

![Avoid Favors](https://developer.trimblemaps.com/mobile-maps-sdk/img/mobile-maps-avoid-favors-layer.png)

### Sample code

```tsx
import { getAvoidFavorSets } from "@trimblemaps/services-react-native";

const result = await getAvoidFavorSets({
  pageSize: 10,
  pageNumber: 1,
});

const count = result.afSets?.length ?? 0;
const total = result.totalAFSetCount ?? count;
```

Requires `@trimblemaps/services-react-native` and an initialized account. See [Avoid and favor sets](../../guides/avoid-favors/index.md).

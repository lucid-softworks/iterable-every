# `@lucid-softworks/iterable-every`

Test lazily whether every iterable value matches a predicate.

```ts
import { every } from "@lucid-softworks/iterable-every";

every([2, 4], (value) => value % 2 === 0); // true
```

See the exported types and tests for exact edge-case behavior.

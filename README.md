# ts-array-utils

Typescript array utility functions.

```ts
import { chunk, groupBy } from 'ts-array-utils';

chunk([1,2,3,4,5], 2); // [[1,2],[3,4],[5]]
groupBy(['one','two','three'], s => s.length); // {3:['one','two'],5:['three']}
```

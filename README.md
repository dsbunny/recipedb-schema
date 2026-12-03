# @dsbunny/recipedb-schema
_ZOD_ based schema for the Recipe DB service.

`MediaCanvasTranscodeHint` requires a target `mime_type` without a codecs
parameter and a `codecs` array, which may be empty. Stored templates using the
former `codec_hint` field must be migrated to these fields.
Canvas filters may be used without a hint to preserve the source asset's
container and codecs; a hint can be supplied to choose a different output.

## Dependency Installation
With NodeJS package manager of choice.
```
pnpm i
```

## Building
With NodeJS build system of choice.
```
turbo build
```

## Testing
After building workspace dependencies, run `pnpm test` in this package.

# Changelog
## v6.1.10
- Add optional `client_request_token` to the request for recipe and playlist creation.

## v6.0.9
- Convert query and path parameters to follow snake_case.
- Remove deprecated schemas.

## v5.0.8
- Add `@type` fields to all schemas to enable discovery.
- Nest schema structures to preserve `@type` values.
- Mark _optional_ schema values for HTTP requests that typically do not include a _body_.
- Move recipe template schemas into `recipedb-schema` and export them for Publisher use.
- Rename `*RequestSchema` to `*BodySchema` to add `*QuerySchema` and `*ParamsSchema`.
- Add `is_active` and `expiry_timestamp` to `PlaylistRecordSchema` to track _playlist_ usage.

## v4.2.7
- Add `@dsbunny/publisher-schema` dependency to use _recipe templates_.
- Add a `POST` endpoint to query existing playlists given a _playlist template_.

## v4.1.6
- Add Webhook schema supporting _playlist_ notifications.

## v4.0.5
- Breaking `Recipe` schemas change for `id` renames.
- Add CRUD API for _playlists_.

## v3.1.4
- Add `id` _ZOD_ metadata for schemas.

## v3.0.3
- Add `latest` and `active` validity filters for recipe input queries.
- Add per-canvas `is_latest` and `is_active` status to recipe input records.
- Add new `GetRecipeInputRequestSchema` and `ListRecipeInputsRequestSchema` for retrieving _recipe inputs_ that specify origin assets for _viewports_.
- Remove obsolete `ListRecipeLinksRequestSchema` deferring to `GetRecipeLinkRequestSchema`.
- Extend `CreateRecipeRequestSchema` and `CreateRecipeResponseSchema` for sets of _recipes_ instead of single instances.

## v2.1.2
- Extend `RecipeInput` to ignore `modify_timestamp` and `expiry_timestamp`.
- Add `IsoDateSchema` API to enable explicit SQLite timestamp setting.

## v2.0.1
- Split schema definitions to separate Schema suffix to resolve vsCode and tooling confusion.

## v1.0.0
- Initial release.

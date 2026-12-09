# Changelog

## Unreleased

### Added

- `kingminos person email --max-wait-ms` maps to the API `max_wait_ms` field (5000–30000). Out-of-range values fail client-side before the request.
- Exit code `7` when `person email` returns `result.status: provider_timeout`, with a human-mode hint to retry with a larger `--max-wait-ms` (distinct from `not_found`).
- HTTP client timeout of 35s for `person email` (and `batch person email`) so the CLI outlasts the longest vendor window.

### Links

- Linear OS-2413
- [kingminos-application#454](https://github.com/outboundsync/kingminos-application/pull/454)
import { BASE_URL_ENV, BYOK_PROVIDERS, DEFAULT_BASE_URL, TOKEN_ENV } from "./const";

export const ROOT_HELP = `King Minos CLI — KingMinos by OutboundSync

Usage:
  kingminos [--token <key>] [--base-url <url>] [--json] <command>

Auth:
  Pass a tenant Bearer with --token or ${TOKEN_ENV}.
  Tenant keys use the osr_ prefix. App-minted user tokens use km_.
  Mint a key at https://app.kingminos.com after sign-in.
  The CLI never stores or logs a key.

API:
  Default ${DEFAULT_BASE_URL}
  Override with --base-url or ${BASE_URL_ENV}

Global flags:
  --token <key>       Bearer token (overrides ${TOKEN_ENV})
  --base-url <url>    API host
  --json              Print the response body only (no human hints after it)
  --help, -h          This help

Commands (live OpenAPI only):
  health                         GET  /health
  openapi                        GET  /openapi.yaml
  pricing                        GET  /v1/pricing
  providers                      GET  /v1/providers
  capabilities                   GET  /v1/capabilities
  recipes                        GET  /v1/recipes
  recipes guidance               GET  /v1/recipes/guidance
  company resolve                POST /v1/company/resolve
  company domain                 POST /v1/company/domain
  company hierarchy              POST /v1/company/hierarchy
  company b2b-social             POST /v1/company/b2b-social
  company icon                   POST /v1/company/icon
  company description            POST /v1/company/description
  company x-account              POST /v1/company/x-account
  person verify-employment       POST /v1/person/verify-employment
  person language                POST /v1/person/language
  person phone                   POST /v1/person/phone
  person title                   POST /v1/person/title
  person name                    POST /v1/person/name
  person b2b-social              POST /v1/person/b2b-social
  person email                   POST /v1/person/email
  email verify                   POST /v1/email/verify
  runs get <id>                  GET  /v1/runs/{id}
  credentials put <provider>     PUT  /v1/credentials/{provider}
  credentials delete <provider>  DELETE /v1/credentials/{provider}
  subjects delete <subject_key>  DELETE /v1/subjects/{subject_key}
  batch <company|person|email> <cmd>  POST each JSONL/JSON-array row (requires --file --priority)

Tiers:
  --priority speed|balance|accuracy|coverage maps to routing.path.
  Ask which path before a bulk run. Max yield = coverage.
  company.resolve value is the one-step lookup, not a tier.

Credits:
  Billing is for delivered answers. Print usage.credits.spent from the response.
  The CLI does not hardcode prices: kingminos pricing prints the live table.

Your Keys providers: ${BYOK_PROVIDERS.join(", ")}
Websearch and favicon are house-only (no credentials command).
LeadMagic, Wiza, Findymail, and AI Ark are house-key vendors (managed when no key is stored).
Other Your Keys vendors stay unset until stored.
prospeo, apollo, and lemlist are off the default path (routing.only or an explicit order).
quickenrich and blitzapi join the person phone stack once a key is stored.
cognism, lusha, starbridge, clay, databar, and getleads store a key only (no routing hop).
snovio is OAuth (client id and secret) and has no routing hop.

Exit codes: 0 ok · 1 usage · 2 unauthorized (401) · 3 out of credits (402)
            4 rate limited (429) · 5 server (5xx) · 6 other HTTP error

See kingminos <command> --help for request fields on that call.
`;

export function commandHelp(command: string): string {
	switch (command) {
		case "health":
			return `kingminos health

GET /health (no auth)
`;
		case "openapi":
			return `kingminos openapi

GET /openapi.yaml (no auth)
Prints the live OpenAPI document.
`;
		case "pricing":
			return `kingminos pricing

GET /v1/pricing (no auth)
The public pricing table: credits per delivered answer for each capability
path, as a table. A miss bills 0. Every number comes from the API.
  --json   Print the API response instead (adds plans, BYOK fees and caps)
`;
		case "providers":
			return `kingminos providers

GET /v1/providers
Requires tenant Bearer (--token or ${TOKEN_ENV}).
`;
		case "capabilities":
			return `kingminos capabilities

GET /v1/capabilities
Requires tenant Bearer (--token or ${TOKEN_ENV}).
`;
		case "recipes":
			return `kingminos recipes

GET /v1/recipes
Requires tenant Bearer (--token or ${TOKEN_ENV}).
Machine-readable chaining workflows. Ask speed / balance / accuracy / coverage before a bulk run. Max yield = coverage.
`;
		case "recipes.guidance":
			return `kingminos recipes guidance

GET /v1/recipes/guidance
No auth. Confidence levels, path floors, next steps, and billing reference (same as API guide links).
`;
		case "batch":
			return `kingminos batch <company|person|email> <command> --file <path|-> --priority speed|balance|accuracy|coverage

Client-side loop over JSONL (or a JSON array) of request bodies. Not a bulk API.
Requires tenant Bearer (--token or ${TOKEN_ENV}).
Ask speed / balance / accuracy / coverage before a list run; --priority is required. Max yield = coverage.

Headers:   --explain default|full|minimal --schema 2 (every row)
No effect: --dry-run and --path (rows are sent as written; --priority sets routing.path)
`;
		case "company.resolve":
			return `kingminos company resolve

POST /v1/company/resolve
Requires tenant Bearer (--token or ${TOKEN_ENV}).

Body fields: --email --name --domain --website --dry-run --external-ref
             --min-confidence high|medium|low
             --path --preset (sent as routing.path / routing.preset)
             --priority speed|balance|accuracy|coverage
             --routing <json> --compliance <json> --schema-version 2
             --body <json|@file|->
Headers:     --idempotency-key --explain default|full|minimal --schema 2
             --max-provider-credits <n>
`;
		case "company.domain":
			return `kingminos company domain

POST /v1/company/domain
Requires tenant Bearer (--token or ${TOKEN_ENV}).

Body fields: --email --name --company-name --domain --website
             --city --state --country --postal-code --phone --linkedin-url
             --family-policy collapse_brand|separate_regional
             --path --preset --priority speed|balance|accuracy|coverage
             --min-confidence high|medium|low
             --skip-cache --dry-run --external-ref
             --routing <json> --compliance <json> --schema-version 2
             --body <json|@file|->
Headers:     --idempotency-key --explain default|full|minimal --schema 2
             --max-provider-credits <n> --cache bypass
             --cache-control no-cache|no-store
`;
		case "company.b2b_social":
			return `kingminos company b2b-social

POST /v1/company/b2b-social
Requires tenant Bearer (--token or ${TOKEN_ENV}).

Decide the company's own B2B social page URL (result.linkedin_url), or null.
Subject is --domain, --website, --email, or --name. Name-only is allowed:
name to domain runs on --path accuracy|coverage, or on any path with --hint.
--path speed is the bulk-list path (homepage-first, then ranked search).
Delivered answers are billed; misses are not. See usage.credits.spent.
Do not use company resolve for a B2B social page.

Body fields: --email --name --domain --website --linkedin-url
             --hint --country
             --path --preset --priority speed|balance|accuracy|coverage
             --min-confidence high|medium|low
             --dry-run --external-ref
             --routing <json> --compliance <json>
             --body <json|@file|->
Headers:     --idempotency-key --explain default|full|minimal --schema 2
             --max-provider-credits <n>
`;
		case "company.icon":
			return `kingminos company icon

POST /v1/company/icon
Requires tenant Bearer (--token or ${TOKEN_ENV}).

Body fields: --email --name --domain --website
             --min-confidence high|medium|low
             --dry-run --external-ref
             --compliance <json>
             --body <json|@file|->
Headers:     --idempotency-key --explain default|full|minimal --schema 2
`;
		case "company.description":
			return `kingminos company description

POST /v1/company/description
Requires tenant Bearer (--token or ${TOKEN_ENV}).

Body fields: --email --name --domain --website
             --path --preset --priority speed|balance|accuracy|coverage
             --min-confidence high|medium|low
             --max-chars <80-500> --skip-cache --dry-run --external-ref
             --routing <json> --compliance <json>
             --body <json|@file|->
Headers:     --idempotency-key --explain default|full|minimal --schema 2
             --max-provider-credits <n> --cache bypass
             --cache-control no-cache|no-store
`;
		case "company.x_account":
			return `kingminos company x-account

POST /v1/company/x-account
Requires tenant Bearer (--token or ${TOKEN_ENV}).

Decide the company's own X account URL (result.x_url), or null.
Subject is --domain, --website, --email, or --name. Name-only is allowed,
but name to domain runs on --path accuracy|coverage only.
--x-url is an agree-check on the decided handle, not a lookup input.
Only a delivered floor-passing hit is billed; below-floor withholds and misses are not.
See usage.credits.spent.

Body fields: --email --name --domain --website --x-url
             --hint --country
             --path --preset --priority speed|balance|accuracy|coverage
             --min-confidence high|medium|low
             --dry-run --external-ref
             --routing <json> --compliance <json>
             --body <json|@file|->
Headers:     --idempotency-key --explain default|full|minimal --schema 2
             --max-provider-credits <n>
`;
		case "company.hierarchy":
			return `kingminos company hierarchy

POST /v1/company/hierarchy
Requires tenant Bearer (--token or ${TOKEN_ENV}).

Body fields: --email --name --domain --website --country
             --path --preset --priority speed|balance|accuracy
             (coverage is invalid_routing)
             --dry-run --external-ref
             --routing <json> --compliance <json>
             --body <json|@file|->
Headers:     --idempotency-key --explain default|full|minimal --schema 2
             --max-provider-credits <n>
`;
		case "person.verify_employment":
			return `kingminos person verify-employment

POST /v1/person/verify-employment
Requires tenant Bearer (--token or ${TOKEN_ENV}).

Body fields: --email --first-name --last-name --linkedin-url
             --expected-company <json>
             --expected-company-domain --expected-company-name
             --expected-company-website --priority speed|balance|accuracy
             (coverage, value, auto, fast, and name_only are invalid_routing)
             --dry-run --external-ref --routing <json> --compliance <json>
             --body <json|@file|->
Headers:     --idempotency-key --explain default|full|minimal --schema 2
             --max-provider-credits <n>
`;
		case "person.language":
			return `kingminos person language

POST /v1/person/language
Can we engage this person in English, and if not, in what language?
Requires tenant Bearer (--token or ${TOKEN_ENV}).

Body fields: --email | --linkedin-url (one required)
             --first-name --last-name (match-only: rejects a mismatched profile)
             --path speed|balance|accuracy
             --priority speed|balance|accuracy
             --routing <json>
             --min-confidence high|medium|low
             --skip-cache --dry-run --external-ref --compliance <json>
             --body <json|@file|->
Headers:     --idempotency-key --explain default|full|minimal --schema 2
             --cache bypass --cache-control no-cache|no-store
`;
		case "person.phone":
			return `kingminos person phone

POST /v1/person/phone
One dialable phone number for a person, plus the ranked rest.
Requires tenant Bearer (--token or ${TOKEN_ENV}).

Body fields: --email | --linkedin-url (one required)
             --first-name --last-name (match-only: rejects a mismatched profile)
             --domain
             --phone-types mobile,landline,other,unknown (omit = any)
             --max-results <1-10> (default 3)
             --format e164|international|national|digits|digits_national
                      (fills \`number\`; default e164; every phone also has \`formats\`)
             --path speed|balance|accuracy|coverage
             --priority speed|balance|accuracy|coverage
             --routing <json> (only / ignore)
             --min-confidence high|medium|low
             --skip-cache --dry-run --external-ref --compliance <json>
             --body <json|@file|->
Headers:     --idempotency-key --explain default|full|minimal --schema 2
             --cache bypass --cache-control no-cache|no-store
`;
		case "person.title":
			return `kingminos person title

POST /v1/person/title
A person's current job title, seniority and function.
Requires tenant Bearer (--token or ${TOKEN_ENV}).

Body fields: --email | --linkedin-url (one required)
             --first-name --last-name (match-only: rejects a mismatched profile)
             --company-domain (match-only current employer)
             --fields title,seniority,function (omit = all three)
             --path speed|balance|accuracy|coverage
             --priority speed|balance|accuracy|coverage
             --routing <json> (only / ignore)
             --min-confidence high|medium|low
             --skip-cache --dry-run --external-ref --compliance <json>
             --body <json|@file|->
Headers:     --idempotency-key --explain default|full|minimal --schema 2
             --max-provider-credits <n> --cache bypass
             --cache-control no-cache|no-store
Delivered answers are billed; misses are not. See usage.credits.spent.
`;
		case "person.name":
			return `kingminos person name

POST /v1/person/name
A person's proper-cased first, last and full name.
Requires tenant Bearer (--token or ${TOKEN_ENV}).

Body fields: --email | --linkedin-url (one required)
             --phone --x-handle (accepted, never looked up)
             --last-name-fallback <string>
             --output <json> (salesforce_safe)
             --path speed|balance|accuracy|coverage
             --priority speed|balance|accuracy|coverage
             --routing <json> (only / ignore)
             --min-confidence high|medium|low
             --skip-cache --dry-run --external-ref --compliance <json>
             --body <json|@file|->
Headers:     --idempotency-key --explain default|full|minimal --schema 2
             --max-provider-credits <n> --cache bypass
             --cache-control no-cache|no-store
Delivered answers are billed; misses are not. See usage.credits.spent.
Human output after the JSON also prints options[], quality_flags warnings, next_steps[], and agent_guidance when the API returns them.
`;
		case "person.b2b_social":
			return `kingminos person b2b-social

POST /v1/person/b2b-social
A person's B2B social profile URL (result.linkedin_url) from their email.
Requires tenant Bearer (--token or ${TOKEN_ENV}).

Body fields: --email (required)
             --linkedin-url --first-name --last-name (match-only: rejects a mismatched profile)
             --company-domain (match-only employer)
             --path speed|balance|accuracy|coverage
             --priority speed|balance|accuracy|coverage
             --routing <json> (only / ignore)
             --min-confidence high|medium|low
             --skip-cache --dry-run --external-ref --compliance <json>
             --body <json|@file|->
Headers:     --idempotency-key --explain default|full|minimal --schema 2
             --max-provider-credits <n> --cache bypass
             --cache-control no-cache|no-store
Delivered answers are billed; misses are not. See usage.credits.spent.
`;
		case "person.email":
			return `kingminos person email

POST /v1/person/email
A person's verified work email (result.email).
Requires tenant Bearer (--token or ${TOKEN_ENV}).

Body fields: --first-name --last-name --company-domain (the name route)
             and/or --linkedin-url (the LinkedIn route); at least one route
             --max-wait-ms 5000-30000 (vendor-call window; path defaults 12000/15000)
             --path speed|balance|accuracy|coverage
             --priority speed|balance|accuracy|coverage
             --routing <json> (only / ignore)
             --min-confidence high|medium|low
             --skip-cache --dry-run --external-ref --compliance <json>
             --body <json|@file|->
Headers:     --idempotency-key --explain default|full|minimal --schema 2
             --max-provider-credits <n> --cache bypass
             --cache-control no-cache|no-store
Only a delivered email is billed; misses, conflicts, catch-alls and provider_timeout are not.
result.status provider_timeout bills 0 and exits 7 — retry with a larger --max-wait-ms (not not_found).
The HTTP client aborts after 45s (max_wait_ms plus server pre-call and post-call work).
See usage.credits.spent.
`;
		case "email.verify":
			return `kingminos email verify

POST /v1/email/verify
Is this mailbox deliverable? (result.status: valid | invalid | catch_all | unknown)
Requires tenant Bearer (--token or ${TOKEN_ENV}).

Body fields: --email (required)
             --path speed|balance|accuracy|coverage
             --priority speed|balance|accuracy|coverage
             --routing <json> (only / ignore)
             --min-confidence high|medium|low
             --dry-run --external-ref --compliance <json>
             --body <json|@file|->
Headers:     --idempotency-key --explain default|full|minimal --schema 2
             --max-provider-credits <n>
Only a delivered valid or invalid is billed; catch_all and unknown are not.
See usage.credits.spent.
`;
		case "runs.get":
			return `kingminos runs get <id>

GET /v1/runs/{id}
Requires tenant Bearer (--token or ${TOKEN_ENV}).

Headers: --explain default|full|minimal --schema 2
`;
		case "credentials.put":
			return `kingminos credentials put <provider>

PUT /v1/credentials/{provider}
Requires tenant Bearer (--token or ${TOKEN_ENV}).
Providers: ${BYOK_PROVIDERS.join(", ")}
Websearch and favicon are house-only (byok_not_supported).

zoominfo, snovio: --client-id --client-secret  → { clientId, clientSecret }
others:             --api-key                    → { apiKey }
or --body <json|@file|->  (api_key alias accepted by the API)

Responses never include the raw key. This CLI does not store or log it.
`;
		case "credentials.delete":
			return `kingminos credentials delete <provider>

DELETE /v1/credentials/{provider}
Requires tenant Bearer (--token or ${TOKEN_ENV}).
Providers: ${BYOK_PROVIDERS.join(", ")}
`;
		case "subjects.delete":
			return `kingminos subjects delete <subject_key>

DELETE /v1/subjects/{subject_key}
Requires tenant Bearer with erase scope (--token or ${TOKEN_ENV}).
Company: registrable domain. Person: email:<addr> or li:<slug>.
`;
		default:
			return ROOT_HELP;
	}
}

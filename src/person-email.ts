import { EXIT, type ExitCode } from "./const";

/** Vendor-call window allowed on POST /v1/person/email (milliseconds). */
export const PERSON_EMAIL_MAX_WAIT_MS_MIN = 5000;
export const PERSON_EMAIL_MAX_WAIT_MS_MAX = 30000;

/**
 * Client HTTP timeout: max_wait_ms (up to 30s) starts after pre-call D1 (~4–5s measured)
 * and post-processing adds more — a 35s client abort can cut off real 200 responses.
 */
export const PERSON_EMAIL_HTTP_TIMEOUT_MS = 45_000;

export function personEmailHttpTimeoutMs(): number {
	return PERSON_EMAIL_HTTP_TIMEOUT_MS;
}

export function personEmailCapabilityExitCode(body: unknown): ExitCode {
	if (!body || typeof body !== "object" || Array.isArray(body)) {
		return EXIT.ok;
	}
	const status = (body as { result?: { status?: unknown } }).result?.status;
	if (status === "provider_timeout") {
		return EXIT.providerTimeout;
	}
	return EXIT.ok;
}

export function formatPersonEmailStatusHint(body: unknown): string {
	if (!body || typeof body !== "object" || Array.isArray(body)) {
		return "";
	}
	const status = (body as { result?: { status?: unknown } }).result?.status;
	if (status === "provider_timeout") {
		return (
			"\nprovider_timeout: every vendor attempt timed out (0 credits). " +
			"Retry with a larger --max-wait-ms (5000–30000), not the same as not_found.\n"
		);
	}
	return "";
}
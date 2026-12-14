# Analytics

Decision: do not load a vendor until the owner creates an account. See `docs/DECISIONS.md`.

`lib/analytics.ts` can send these events after the visitor allows analytics, and only if `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` is set:

- `tool_view`
- `file_selected` (a count, never a name or size)
- `tool_started`
- `tool_succeeded` (a duration in milliseconds, not a file size)
- `tool_failed`
- `download_clicked`
- `chain_clicked` (from tool, to tool)
- `lang_switch`
- `consent_choice`

File names, page counts, and document text are dropped even if a caller passes them.

Until a domain is set, the function does nothing. The consent banner still defaults to denied.

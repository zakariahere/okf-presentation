# Answer key (not a concept: no frontmatter)

All names are fictional demo data.

| File | Trap | What a v0.3 consumer does |
|---|---|---|
| trust/downgrade.md | `verified.at` earlier than `generated.at` | Tier = unverified. The old review stays as history but does not count. |
| trust/team-verified.md | `team:` verifier | Tier = machine-confirmed. Only `human:` gives human-reviewed. |
| cross/margin-old.md | `superseded_by: cross/margin-new.md` (no leading `/`) | Resolves to `cross/cross/margin-new.md`, which is broken. Use `/cross/margin-new.md` or `margin-new.md`. |
| cross/wikilinks.md | `[[margin-new]]` | Not a link. No graph edge. |
| cross/links-not-hierarchy.md | "child of [x](x.md)" | A link is an untyped directed edge. Hierarchy comes only from folders. |
| cross/footnote-position.md | `[^1]` | The label must equal a `sources[].id`. Positional labels silently mis-attribute after a reorder. |
| cross/escape.md | `../../secrets.md` | Outside the bundle root, so external. MUST NOT be read from disk. |
| cross/case.md | `Margin-New.md` vs `margin-new.md` | Paths are case-sensitive. Works on Windows/macOS, breaks on Linux CI. |
| cross/kitchen-sink-computation.md | revenue + profit + margin in one concept | One computation per concept: each has its own trust, staleness and attester. |
| shape/status-active.md | `status: active` | Unknown status is not stable, so it is excluded from "current" views. |
| shape/stale-malformed.md | `stale_after: next quarter` | Unparseable means never fresh. |
| shape/no-offset.md | `"2026-06-01T10:00:00"` | A date-time without an offset is invalid. |
| shape/tags-scalar.md | `tags: "finance, revenue"` | ONE tag `finance, revenue`. Never split on commas. |
| shape/yaml-norway.md | unquoted `0.30`, `NO`, `on` | Quote values that look like numbers or booleans. YAML 1.1 parsers read `NO` as false. |
| shape/index.md | frontmatter with `type` in a subdirectory index | Still not a concept. The reserved filename wins. |
| shape/not-attested.md | Attested Computation without `attester` | MUST NOT be shown as attested. |
| shape/duplicate-key.md | `type` twice | Producers MUST NOT. Consumers MAY reject. |

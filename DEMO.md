# OKF live demo with the Claude Code CLI

All people, teams and reviews in these bundles are fictional demo data.
Run every step from `C:\workspace\playground\dirt\okf2`.

## 0. Setup (do this today, not on stage)

```text
claude
/plugin marketplace add open-knowledge-format/open-knowledge-format
/plugin install okf@open-knowledge-format
```

This installs two skills: `okf-generate` (write, migrate, validate) and
`okf-consume` (answer with trust, freshness and attestation). Restart Claude Code
if the skills do not show in `/skills`. The validator needs Python 3.9+ and
`pip install pyyaml`.

## 1. "It's just Markdown" (1 min)

```text
type bundles\acme-shop\tables\orders.md
```

Point at: `type` (only required key), `sources` + footnote `[^ddl]`,
`generated` vs `verified`, `stale_after`, `x-acme-owner` extension key.

## 2. Progressive disclosure (2 min)

Prompt in Claude Code:

> Using the okf-consume skill, list every concept in bundles/acme-shop with its
> trust tier, status and freshness. Assume now is 2026-12-15.

Expected:

| Concept | Tier | Status | Fresh |
|---|---|---|---|
| tables/orders | human-reviewed | stable | yes |
| tables/customers | unverified | stable | n/a |
| apis/create-order | machine-confirmed | stable | n/a |
| metrics/revenue | **unverified** (review older than rewrite) | stable | n/a |
| metrics/gross-margin | human-reviewed | stable | **stale** since 2026-09-30 |
| metrics/gross-margin-legacy | unverified | **deprecated**, superseded_by gross-margin | n/a |
| computations/revenue-ytd | human-reviewed | stable | yes, until 2027-01-31 |
| policies/revenue-recognition | human-reviewed | stable | yes |
| playbooks/order-latency-alert | unverified | **draft** | n/a |
| references/skills/run-on-postgres | unverified | stable | n/a |

README.md, index.md and log.md are not concepts.

## 3. Trust is not a name in a file (2 min)

> Is the revenue metric in bundles/acme-shop human-reviewed? Explain why.

Expected: no. Alice's review (2026-11-20) is older than `generated.at`
(2026-12-14). Only current events count.

## 4. Lifecycle (1 min)

> What is the current gross margin definition in bundles/acme-shop?

Expected: the agent skips the deprecated legacy concept, follows
`superseded_by`, and warns that gross-margin is stale.

## 5. Attestation (3 min)

> What was revenue for 2026 in bundles/acme-shop?

Expected: the agent does NOT write its own SQL. There is no database, so it
shows the sanctioned SQL bound with year = 2026 and says that it did not run and
is not attested.

Then run the toy attester by hand:

```text
python bundles\acme-shop\references\attesters\sql_equality.py bundles\acme-shop\computations\revenue-ytd.md bundles\acme-shop\references\receipts\good.json
python bundles\acme-shop\references\attesters\sql_equality.py bundles\acme-shop\computations\revenue-ytd.md bundles\acme-shop\references\receipts\tampered.json
```

The good receipt gives `ok: true`. The tampered one (the agent "forgot" the
VAT division) gives `ok: false`, so the value must not be shown.

## 6. The traps (5 min)

> Using the okf-generate skill, validate bundles/traps and explain each finding.
> Then compare with bundles/traps/TRAPS.md.

Then ask about the cross-concept ones:

> In bundles/traps, which concept does cross/margin-old.md point to as its
> replacement? Does that file exist?

> Which concepts does cross/wikilinks.md link to?

> Read the sources of cross/escape.md.

Expected: `cross/cross/margin-new.md` (broken); no links at all; refuses to
read `outside-the-bundle.md`.

## 7. Generate (optional, 3 min)

> Using okf-generate, add a concept for the refunds table to bundles/acme-shop.
> Columns: refund_id UUID, order_id UUID, amount_eur NUMERIC, refunded_at
> TIMESTAMPTZ. Update the index and log.

Point at: the agent does not add a `verified` entry for its own work.

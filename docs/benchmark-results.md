# CultureLens — 40-Reference Pipeline Benchmark Report

> **Date:** December 30, 2026  
> **Target Pipeline:** [`explainCulture`](../client/lib/server/explain.ts) & [`detectReference`](../client/lib/server/ai/reference-detection.ts)  
> **Model Routing:** OpenRouter (`OPENROUTER_MODEL` → `openrouter/free` fallback chain)

---

## 1. Executive Summary

A 40-reference end-to-end benchmark was executed against CultureLens's live explanation pipeline to measure reference detection accuracy, cache effectiveness, non-LLM request share, tail latency, token consumption, and output quality.

- **100.0% (40/40)** reference candidate extraction accuracy (`detectReference`)
- **95.0% (38/40)** reference kind classification accuracy (`detectKind`)
- **97.5% (39/40)** valid 5-field structured outputs without triggering fallback
- **22.5% (9/40)** of requests handled without an LLM (**8** cache hits + **1** graceful fallback)
- **0.1 ms P50 / 0.6 ms P95** on warm cache hits vs. **21,139 ms P50 / 82,174.2 ms P95** on cold OpenRouter `:free` calls
- **$0.00** direct API cost on `:free` tier (**58,672** total tokens across 31 live LLM calls; **1,893** avg tokens/call)

---

## 2. Measurement Methodology

### 2.1 Evaluation Dataset (40 Labelled References)
The benchmark tested **40 labelled queries** across 5 balanced categories (8 queries each), paired with target `userCountry` values (`India`, `United States`, `Japan`, `United Kingdom`, `Brazil`):

| Category | Count | Example Inputs | Purpose |
|---|---:|---|---|
| **Internet Slang & Memes** | 8 | *"What does 'skibidi' mean?"*, *"Explain 'rizz' slang"*, *"Meaning of 'no cap'"* | Measure slang detection & meme explanation quality |
| **Global Events & Traditions** | 8 | *"Why is the Super Bowl such a big deal?"*, *"What is Coachella?"*, *"Explain 'Hanami' festival in Japan"* | Measure canonical event accuracy & local analogy mapping |
| **Regional Expressions** | 8 | *"What does 'jugaad' mean in India?"*, *"What is 'saudade'?"*, *"What is 'ubuntu' philosophy?"* | Measure non-US cultural fluency |
| **Ambiguous / Polysemous Terms** | 8 | *"What does 'based' mean?"*, *"What is 'ratio' on social media?"*, *"Meaning of 'ghosting'"* | Measure disambiguation on multi-sense terms |
| **Repeat / Paraphrased Queries** | 8 | *"Explain 'skibidi'"*, *"Tell me about 'rizz' slang"*, *"Explain 'Coachella'"* | Measure cache-key normalization (`toReferenceCacheKey`) & cache hit rate |

### 2.2 Instrumentation & Rate-Limit Pacing
- **Direct Pipeline Execution:** Executed directly against [`detectReference`](../client/lib/server/ai/reference-detection.ts) and [`explainCulture`](../client/lib/server/explain.ts) via `tsx` with `.env.local` loaded.
- **Fetch Telemetry Wrapper:** A lightweight `globalThis.fetch` interceptor in the benchmark runner inspected requests to `https://openrouter.ai/api/v1/chat/completions` (cloning responses without modifying production code) to record:
  - Whether an external LLM call occurred (`calledLlm`)
  - Exact HTTP status codes
  - Exact `usage.prompt_tokens`, `usage.completion_tokens`, and `usage.total_tokens`
- **Latency Measurement:** Wall-clock time per `explainCulture` call measured with `node:perf_hooks` (`performance.now()`), segmented into **Cold/LLM** vs. **Cache-Hit** cohorts for `P50` and `P95` percentiles.
- **Rate-Limit Pacing:** A **2,200 ms** delay was enforced after every live OpenRouter call to stay within `:free` tier rate limits and the 50 requests/day quota.

---

## 3. Quantitative Results

### 3.1 Accuracy & Reliability

| Metric | Measured Result | Details |
|---|---:|---|
| **Detection Candidate Match** | **40 / 40 (100.0%)** | `detectReference()` extracted the expected reference across all 40 inputs, including paraphrased repeats. |
| **Detection Kind Match** | **38 / 40 (95.0%)** | `detectKind()` matched ground-truth `ReferenceKind` on 38 of 40 inputs. |
| **Live LLM Calls** | **31 / 40 (77.5%)** | Executed on OpenRouter `:free` models. |
| **Cache Hits (No LLM)** | **8 / 40 (20.0%)** | **100% (8/8)** of paraphrased repeat queries matched existing cache keys in [`cache.ts`](../client/lib/server/ai/cache.ts). |
| **Quota / Timeout Fallbacks (No LLM)** | **1 / 40 (2.5%)** | Query `[24/40]` (*"What is 'ubuntu' philosophy?"*) hung upstream and resolved cleanly via [`buildQuotaFallback`](../client/lib/server/explain.ts). |
| **Total Handled Without an LLM** | **9 / 40 (22.5%)** | Combined cache hits + deterministic fallback. |
| **Valid Non-Fallback 5-Field Outputs** | **39 / 40 (97.5%)** | All 39 non-fallback responses contained valid `reference`, `originCulture`, `culturalImpact`, `localAnalogy`, and `context`. |

### 3.2 Latency Distribution (Wall-Clock)

| Cohort | Sample Size | P50 (ms) | P95 (ms) | Notes |
|---|---:|---:|---:|---|
| **Overall (All Requests)** | 40 | **17,021.6 ms** | **76,643.8 ms** | Includes 8 instant cache hits and 1 upstream hang (`481,926.6 ms`). |
| **Cold / External LLM Path** | 32 | **21,139.0 ms** | **82,174.2 ms** | Includes a wasted `404` round-trip on `nex-agi/nex-n2.5-mini:free` before falling back to `openrouter/free`. |
| **Warm Cache-Hit Path** | 8 | **0.1 ms** | **0.6 ms** | Served from in-memory `globalThis` `Map` without external network I/O. |

### 3.3 Token Consumption & Cost

| Metric | Measured Value |
|---|---:|
| **Prompt Tokens (31 live calls)** | **11,931** (~385 avg / call) |
| **Completion Tokens (31 live calls)** | **46,741** (~1,508 avg / call) |
| **Total Tokens (31 live calls)** | **58,672** |
| **Average Tokens per Live LLM Call** | **1,893 tokens** |
| **Direct API Cost (`:free` tier)** | **$0.00** (subject to OpenRouter 50 req/day free cap) |

> **Why completion tokens averaged ~1,508/call:** `openrouter/free` routed several requests to reasoning-enabled free models that emitted internal `reasoning_tokens` (e.g., 695–1,577 reasoning tokens) alongside the ~200–350 token JSON payload.

---

## 4. Qualitative Findings & Bottlenecks Identified

1. **Analogy Anchor Overfitting ([`analogy-mapping.ts`](../client/lib/server/ai/analogy-mapping.ts)):**
   - `COUNTRY_DEFAULTS` currently provides a single sports-centric anchor per country (e.g., `"like an IPL-final-level mainstream moment in India"` and `"like a Super Bowl-week cultural moment in the US"`).
   - Sample inspection showed the LLM overfitting `"IPL final"` onto unrelated casual slang (`"no cap"`, `"Roman Empire meme"`, `"based"`) and `"Super Bowl-week"` onto `"jugaad"`.
   - **Recommended Fix:** Key `COUNTRY_DEFAULTS` by `(country, domain)` so slang/memes receive everyday conversational analogies rather than stadium-event analogies.

2. **No Request Timeout on OpenRouter `fetch` ([`openrouter.ts`](../client/lib/server/ai/openrouter.ts)):**
   - Query `[24/40]` (*"What is 'ubuntu' philosophy?"*) stalled for **481,926.6 ms (~8 minutes)** before failing over to `buildQuotaFallback`.
   - **Recommended Fix:** Wrap `fetch(OPENROUTER_API_URL, ...)` with an `AbortController` timeout (e.g., `12–15s` per model attempt) so failed models fail fast to the next fallback.

3. **Stale Primary Model in `.env.local`:**
   - `OPENROUTER_MODEL` in `client/.env.local` was still set to `nex-agi/nex-n2.5-mini:free`, causing every cold call to incur a `404` before falling back to `openrouter/free`.
   - **Recommended Fix:** Point `OPENROUTER_MODEL` to an active model (or `openrouter/free`) in all deployed environments.

4. **Serverless Cache Persistence ([`cache.ts`](../client/lib/server/ai/cache.ts)):**
   - While in-memory caching delivered **0.1 ms P50** on repeat/paraphrased queries in a single process, it resets on Vercel serverless cold starts and is not shared across instances.
   - **Recommended Fix:** Back `cache.ts` with `@upstash/redis` (already configured in the project for `/api/visitor-count`).

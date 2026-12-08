import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const contributions = [
  {
    repo: 'litellm',
    org: 'BerriAI',
    stars: '65k',
    pr: '#41127',
    prUrl: 'https://github.com/BerriAI/litellm/pull/41127',
    issueUrl: 'https://github.com/BerriAI/litellm/issues/40404',
    title: 'feat(router): mid-stream fallback continuation for chat completions',
    tags: ['Router', 'Streaming', 'Fallbacks'],
    overview: `When a streaming chat completion was cut, stalled or broken mid-answer, litellm's router never reached the configured fallback: the caller was left with a truncated answer and an error (Issue #40404). This PR added an opt-in router setting, enable_mid_stream_fallback_continuation, so the fallback model finishes the answer in the same stream.

A prefill-capable fallback receives the partial answer as an assistant prefill; the join drops any text the fallback echoes back and keeps a single id, created and role, so the client sees one continuous stream ending in data: [DONE] instead of an error. Output limits are passed on minus the tokens already sent, post-call rules check the joined text, and spend counts each cut call at its own deployment's price, so budgets stay correct after any number of breaks.

The hard part was every case where continuing would be wrong. No continuation after a content-filter stop (a backup must never finish a filtered answer), merged reasoning, a request ending in the caller's own assistant turn, an output guardrail that would only see the backup's half, or a fallback that overrides request parameters the prefill relies on. Claude on Bedrock Converse and Databricks were taught to accept the prefill, and models that no longer support prefill stopped claiming it. Each design decision and its rejected alternative was documented in the PR. 39 commits, +3,211/−97 lines across 25 files, merged by mateo-berri (BerriAI) after 66 review comments.`,
    stats: { commits: 39, additions: 3211, deletions: 97, files: 25, reviews: 66, comments: 59 },
    mergedBy: 'mateo-berri',
    dateRange: 'Sep 14 – Oct 16, 2026',
  },
  {
    repo: 'litellm',
    org: 'BerriAI',
    stars: '65k',
    pr: '#26650',
    prUrl: 'https://github.com/BerriAI/litellm/pull/26650',
    issueUrl: 'https://github.com/BerriAI/litellm/issues/26212',
    title: 'fix(mcp): preserve native tools in semantic filter hook',
    tags: ['MCP', 'Tool Calling', 'Bug Fix'],
    overview: `The SemanticToolFilterHook in litellm's MCP gateway had a critical silent-failure bug (Issue #26212). When users combined MCP tools with their own native OpenAI-format tools in the same request, the hook passed ALL tools to a SemanticRouter that was built exclusively from the MCP registry. Native tools had no entry in the router's internal _tool_map, so _get_tools_by_names() silently dropped them. The LLM never received native tools — responding in prose or triggering upstream 400 errors.

The fix added a shape-based _is_mcp_tool() helper that detects native OpenAI-format dicts by structure (isinstance checks for "function" and "type" keys). A single-pass loop partitions tools into native and MCP-registered before filtering. The semantic filter runs only on MCP tools; native tools are merged back unconditionally. The MCP expansion path was also fixed — native tools were previously lost when _expand_mcp_tools internally discarded non-MCP entries.

The PR also cleaned up filter stats to report MCP-only counts (so the x-litellm-semantic-filter header shows accurate metrics), extracted _emit_filter_metadata() to stay within PLR0915 complexity limits, and added 2 regression tests. All 18 tests pass (16 existing + 2 new). Reviewed across 10 review comments over ~7 weeks, merged by Sameerlite (BerriAI maintainer). 7 commits, +589/−53 lines, 2 files changed.`,
    stats: { commits: 7, additions: 589, deletions: 53, files: 2, reviews: 10, comments: 11 },
    mergedBy: 'Sameerlite',
    dateRange: 'Apr 27 – Jun 17, 2026',
  },
  {
    repo: 'llama_index',
    org: 'run-llama',
    stars: '53k',
    pr: '#21580',
    prUrl: 'https://github.com/run-llama/llama_index/pull/21580',
    issueUrl: 'https://github.com/run-llama/llama_index/issues/21579',
    title: 'fix(bedrock-converse): parse streaming tool_kwargs from string to dict',
    tags: ['AWS Bedrock', 'Streaming', 'Tool Calling'],
    overview: `Bedrock's ConverseStream API delivers tool use input as partial JSON string chunks via ToolUseBlockDelta.input. The existing streaming code (stream_chat / astream_chat) correctly concatenated these chunks into a complete JSON string, but passed the raw string directly to ToolCallBlock.tool_kwargs instead of parsing it into a Python dict (Issue #21579).

This broke cross-provider workflows — when chat history from a Bedrock streaming session was replayed through another provider (e.g., Google GenAI), the target expected tool_kwargs to be a dict, causing pydantic ValidationError crashes. The non-streaming path worked fine because boto3 automatically deserializes ToolUseBlock.input.

The Dosu bot had suggested parsing only at the contentBlockStop event, but the codebase had no contentBlockStop handler, and intermediate yields would still emit raw strings. Instead, a _parse_tool_input() helper was applied at all 6 ToolCallBlock construction sites (3 sync + 3 async), normalizing every yield including intermediate ones — matching the existing defensive pattern in get_tool_calls_from_response(). 2 new unit tests mock the full Bedrock streaming tool-use event sequence. 83 tests pass with zero regressions. Merged by logan-markewich (LlamaIndex core maintainer) via auto-merge after LGTM. 5 commits, +847/−473 lines, 4 files changed.`,
    stats: { commits: 5, additions: 847, deletions: 473, files: 4, reviews: 3, comments: 2 },
    mergedBy: 'logan-markewich',
    dateRange: 'May 6 – May 28, 2026',
  },
  {
    repo: 'instructor',
    org: '567-labs',
    stars: '14k',
    pr: '#2299',
    prUrl: 'https://github.com/567-labs/instructor/pull/2299',
    issueUrl: 'https://github.com/567-labs/instructor/issues/2291',
    title: 'fix(streaming): surface reasoning summary events in RESPONSES_TOOLS mode',
    tags: ['Streaming', 'Reasoning', 'Callbacks'],
    overview: `When using instructor's RESPONSES_TOOLS mode with create_partial streaming, the OpenAI Responses API emits ResponseReasoningSummaryTextDeltaEvent and ResponseReasoningSummaryTextDoneEvent events for models with extended thinking (e.g., Claude with thinking enabled). These events were silently dropped (Issue #2291) because extract_json in dsl/partial.py only handled ResponseFunctionCallArgumentsDeltaEvent — there was no code path for reasoning events.

The fix added a generic on_event callback parameter threaded through the full pipeline: patch → retry → process_response → extract_json. The callback receives raw event objects so callers can isinstance-check for any event type — future-proof beyond just reasoning summaries. The async path checks asyncio.iscoroutinefunction(on_event) to support both sync and async callbacks. When on_event is not provided (default None), reasoning events are silently ignored — identical to previous behavior. on_event is popped from kwargs in patch.py using the same pattern as cache/cache_ttl to prevent it leaking to the OpenAI API.

7 new tests using mocked event types (no API key required), all 46 existing test_partial.py tests pass with zero regressions. Merged by jxnl-oai (Jason Liu, instructor creator) in 4 days. 1 commit, +268/−8 lines, 5 files changed.`,
    stats: { commits: 1, additions: 268, deletions: 8, files: 5, reviews: 0, comments: 0 },
    mergedBy: 'jxnl-oai',
    dateRange: 'May 6 – May 10, 2026',
  },
  {
    repo: 'camel',
    org: 'camel-ai',
    stars: '18k',
    pr: '#4130',
    prUrl: 'https://github.com/camel-ai/camel/pull/4130',
    issueUrl: 'https://github.com/camel-ai/camel/issues/4038',
    title: 'feat(toolkits): add optional terminal command and input approval',
    tags: ['Security', 'Human-in-the-Loop', 'Agentic Safety'],
    overview: `CAMEL's TerminalToolkit allowed AI agents to execute arbitrary terminal commands and send process input without any human oversight (related to Issue #4038). In production environments, this posed a security risk — an agent could run destructive commands (rm -rf, database drops) or inject malicious input into running processes.

The fix added an optional require_approval: Callable[[str], bool] callback to the TerminalToolkit constructor. When enabled, shell_exec checks the sanitized command before execution, and shell_write_to_process checks every input before writing to local stdin or a Docker socket. Rejected input leaves the session available for retry; callback exceptions propagate without sending the command. The default _default_console_approval helper rejects non-TTY or missing stdin without reading it.

require_approval=None is the default, preserving existing automated workflows. Services and MCP applications supply their own callback. The approval covers submitted commands and process input — it doesn't constrain actions performed internally by an approved program. 60 tests pass covering blocking/non-blocking execution, approval disabled/allowed/rejected/raising, sanitized input ordering, local/Docker process input, and TTY/non-TTY console approval. Merged by fengju0213 (CAMEL maintainer) after careful review over ~2.5 months. 2 commits, +222/−1 lines, 2 files changed.`,
    stats: { commits: 2, additions: 222, deletions: 1, files: 2, reviews: 0, comments: 2 },
    mergedBy: 'fengju0213',
    dateRange: 'Jun 24 – Sep 7, 2026',
  },
  {
    repo: 'polars',
    org: 'pola-rs',
    stars: '41k',
    pr: '#29273',
    prUrl: 'https://github.com/pola-rs/polars/pull/29273',
    issueUrl: 'https://github.com/pola-rs/polars/issues/29253',
    title: 'fix(python): apply schema_overrides in read_database for Arrow-based drivers',
    tags: ['Data Engineering', 'Regression Fix', 'Arrow'],
    overview: `read_database silently ignored schema_overrides when reading through Arrow-based drivers — ADBC, Snowflake, Databricks, arrow-odbc, turbodbc (Issue #29253). It was a regression from an earlier refactor (#28442).

Root cause: _fetch_arrow() always yields pyarrow Tables or RecordBatches, never DataFrames, so an isinstance(batch, DataFrame) check was always false and the fallback DataFrame(batch) path ran — dropping the user's overrides on the floor without any error.

The fix applies _apply_overrides on that branch too, without reverting to from_arrow, which preserves the intent of the earlier refactor. Added a parametrized regression test (4 cases covering Snowflake and Databricks, single fetch and iter_batches). Merged by alexander-beedie (Polars maintainer). 2 commits, +46/−1 lines, 2 files changed.`,
    stats: { commits: 2, additions: 46, deletions: 1, files: 2, reviews: 0, comments: 2 },
    mergedBy: 'alexander-beedie',
    dateRange: 'Sep 12 – Sep 18, 2026',
  },
];

export default function OpenSource() {
  const [expanded, setExpanded] = useState(null);
  const ref = useScrollReveal();

  return (
    <section id="opensource" className="section" ref={ref}>
      <div className="container">
        <p className="section-label">Giving back to the community</p>
        <h2 className="section-title">Major Open Source <span className="grad-text">Contributions</span></h2>
        <p className="section-subtitle">
          Merged features and fixes in major LLM-infrastructure and data repositories — litellm, llama_index, instructor, camel and polars.
        </p>

        <div className="oss-grid">
          {contributions.map((c, i) => (
            <div className="oss-card visible" key={c.pr} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="oss-card-header">
                <div className="oss-repo-info">
                  <span className="oss-repo-name">{c.org}/{c.repo}</span>
                  <span className="oss-repo-stars">⭐ {c.stars}</span>
                </div>
                <a href={c.prUrl} target="_blank" rel="noreferrer" className="oss-pr-link">
                  PR {c.pr} ↗
                </a>
              </div>

              <h3 className="oss-title">{c.title}</h3>

              <div className="oss-tags">
                {c.tags.map(t => <span key={t} className="oss-tag">{t}</span>)}
              </div>

              <div className="oss-pr-meta">
                <span>{c.dateRange}</span>
                <span>+{c.stats.additions}/−{c.stats.deletions}</span>
                <span>{c.stats.files} files</span>
                <span>merged by @{c.mergedBy}</span>
              </div>

              <button
                className={`oss-expand-btn ${expanded === c.pr ? 'oss-expand-btn-active' : ''}`}
                onClick={() => setExpanded(expanded === c.pr ? null : c.pr)}
              >
                {expanded === c.pr ? '▾ Hide overview' : '▸ Full PR Overview'}
              </button>

              {expanded === c.pr && (
                <div className="oss-details">
                  <div className="oss-overview-text">{c.overview}</div>
                  <a href={c.issueUrl} target="_blank" rel="noreferrer" className="oss-issue-link">
                    View linked issue ↗
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

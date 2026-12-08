export function ScreenMindDeepDive() {
  return (
    <div className="dd">
      <div className="dd-section">
        <div className="dd-section-label">System Architecture</div>
        <div className="dd-arch-flow">
          {[
            { icon: '📸', name: 'Capture Worker', desc: 'Cross-platform screenshots via MSS (Windows/Linux) with configurable intervals, idle detection, app exclusion lists. pHash-based deduplication skips near-identical frames. Parallel dev_context + embedding pipeline for ~2-3s savings' },
            { icon: '🧠', name: 'Model Hub + Analysis', desc: 'Multi-model support: Gemma 4 E2B (2B), E4B (4B), 12B with per-variant download/switch/delete (Q4_0, Q8_0, BF16). 3 analysis modes: Accurate, Balanced, Fast. External llama-server detection and adoption' },
            { icon: '💬', name: 'Chat Agent + MCP', desc: 'Agent-style chat with 3 modes: FTS5+semantic hybrid retrieval, vision (multimodal screenshot analysis), and casual. MCP server exposes 8 tools. Python SDK for agent scripting. Daily summary with prompt budgeting' },
            { icon: '🔗', name: 'Integrations', desc: 'Webhook v3 with named profiles, persistent delivery log (SQLite), Discord support, LLM retry with temperature escalation. Obsidian/Notion sync. CI/CD auto-publish to PyPI via trusted publishing' },
          ].map((n, i) => (
            <div className="dd-arch-node" key={n.name}>
              <div className="dd-arch-icon">{n.icon}</div>
              <div className="dd-arch-name">{n.name}</div>
              <div className="dd-arch-desc">{n.desc}</div>
              {i < 3 && <div className="dd-arch-arrow">→</div>}
            </div>
          ))}
        </div>
      </div>

      <div className="dd-section">
        <div className="dd-section-label">Key Stats</div>
        <div className="dd-metrics">
          {[
            { val: '3', label: 'Analysis modes (accurate/balanced/fast)', color: '#22d3ee' },
            { val: '8', label: 'MCP tools for Claude/Cursor/VS Code', color: '#8b5cf6' },
            { val: '17', label: 'API route modules', color: '#34d399' },
            { val: '0', label: 'Cloud API calls for analysis', color: '#f59e0b' },
            { val: '581', label: 'Lines — Agent Runner', color: '#22d3ee' },
            { val: '592', label: 'Lines — Gemma Analyzer', color: '#8b5cf6' },
            { val: '485', label: 'Lines — Layout Analyzer', color: '#34d399' },
            { val: '460', label: 'Lines — Chat Agent', color: '#f59e0b' },
          ].map(m => (
            <div className="dd-metric-card" key={m.label}>
              <span className="dd-metric-val" style={{ color: m.color }}>{m.val}</span>
              <span className="dd-metric-label">{m.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="dd-section">
        <div className="dd-section-label">Chat Agent — Conversational AI with Timeline Access</div>
        <div className="dd-eng-grid">
          {[
            { icon: '🎯', title: '3-Mode Router', desc: 'Inverted intent detection: defaults to timeline mode, skips ONLY for obvious chitchat (greetings, jokes). FTS5 probe is the real gatekeeper — if no keyword matches, falls to casual chat' },
            { icon: '🔍', title: 'Hybrid Retrieval', desc: 'FTS5 keyword search → candidate loading with embeddings → semantic re-ranking via MiniLM cosine similarity. Hybrid scoring: 70% semantic + 20% recency decay + 10% FTS rank boost' },
            { icon: '📷', title: 'Vision Fallback', desc: 'If text-based answer fails (empty response), automatically falls back to multimodal: loads screenshot from disk, resizes to ≤1280px, sends to Gemma as JPEG with the question' },
            { icon: '💡', title: 'App-Aware Prompts', desc: 'Dynamic system prompts per app: Discord → focus chat area, ignore sidebar/Nitro ads. Gmail/Outlook → scan email list, quote matching ones. General → focus main content, ignore taskbar' },
            { icon: '⏳', title: 'GPU Pre-emption', desc: 'Detects in-flight analysis inference, cancels it so chat gets GPU immediately. 500ms pause for llama-server slot release, then proceeds with chat inference' },
            { icon: '🔄', title: 'Conversation Memory', desc: 'Casual mode: 6-turn sliding window history for continuity. Timeline mode: 2-turn truncated history (200 char cap) for follow-up context without token bloat' },
          ].map(e => (
            <div className="dd-eng-card" key={e.title}>
              <div className="dd-eng-icon">{e.icon}</div>
              <div className="dd-eng-title">{e.title}</div>
              <div className="dd-eng-desc">{e.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="dd-section">
        <div className="dd-section-label">Gemma 4 Analyzer — 3 Analysis Modes</div>
        <div className="dd-ablation">
          <div className="dd-abl-header">
            <div className="dd-abl-cell dd-abl-corner">Mode</div>
            <div className="dd-abl-cell dd-abl-col">Thinking</div>
            <div className="dd-abl-cell dd-abl-col">Layout</div>
            <div className="dd-abl-cell dd-abl-col">Technique</div>
          </div>
          {[
            ['Accurate', 'Enabled', 'Gemma-detected', 'Single merged call ★'],
            ['Balanced', 'Enabled', 'OCR clustering', 'Analysis-only call'],
            ['Fast', 'Disabled', 'OCR clustering', 'Prefill trick (</think>)'],
          ].map(([mode, thinking, layout, technique], i) => (
            <div className="dd-abl-row" key={i}>
              <div className="dd-abl-cell dd-abl-row-label">{mode}</div>
              <div className="dd-abl-cell dd-abl-val">{thinking}</div>
              <div className="dd-abl-cell dd-abl-val">{layout}</div>
              <div className={`dd-abl-cell dd-abl-val ${i === 0 ? 'dd-abl-best' : ''}`}>{technique}</div>
            </div>
          ))}
        </div>
        <p className="dd-abl-note">JSON parse pipeline: extract → json.loads() → _repair_json() (trailing commas, truncated strings, missing braces) → regex fallback (field-level extraction) → retry inference. Per-app pHash cache: identical (diff≤2) reuses everything, minor (3-7) reuses layout, full (≥8) runs complete pipeline.</p>
      </div>

      <div className="dd-section">
        <div className="dd-section-label">Layout Detection + OCR Text Organization</div>
        <div className="dd-pipeline">
          {[
            { step: '01', icon: '📸', name: 'OCR Preprocessing', desc: 'Dark-theme aware: auto-invert for screens with <100 avg brightness. 1920px upscale, SHARPEN filter, 1.5× contrast boost. A/B tested across 5 rounds, 7 strategies — detection confidence 0.04 → 0.54', color: '#8b5cf6' },
            { step: '02', icon: '🗺️', name: 'Layout Detection', desc: 'Gemma identifies visual regions (sidebar, chat_area, toolbar, profile_panel) as fractional coordinates. Fast mode: instant OCR-based column clustering (left/center/right) using x-coordinate distribution — no LLM call needed', color: '#22d3ee' },
            { step: '03', icon: '📦', name: 'Coordinate Classification', desc: 'OCR boxes classified into regions using center-point matching. Sorted narrow-first to prevent wide regions from stealing narrow-panel boxes. Chat regions auto-detected via timestamp presence', color: '#34d399' },
            { step: '04', icon: '💬', name: 'Chat Formatting', desc: 'Timestamp-based sender attribution: finds username LEFT of timestamp on same Y-row, groups message lines below into "sender: msg1 | msg2" format. Falls back to simple Y-row grouping for non-chat regions', color: '#f59e0b' },
          ].map((s, i) => (
            <div className="dd-pipe-stage" key={s.step}>
              <div className="dd-pipe-step" style={{ background: s.color + '22', borderColor: s.color, color: s.color }}>{s.step}</div>
              <div className="dd-pipe-icon">{s.icon}</div>
              <div className="dd-pipe-name">{s.name}</div>
              <div className="dd-pipe-desc">{s.desc}</div>
              {i < 3 && <div className="dd-pipe-arrow" style={{ color: s.color }}>↓</div>}
            </div>
          ))}
        </div>
      </div>

      <div className="dd-section">
        <div className="dd-section-label">Screenshot Deduplication — pHash System</div>
        <div className="dd-eng-grid">
          {[
            { icon: '#️⃣', title: 'Perceptual Hashing', desc: 'Uses imagehash.phash() to compute perceptual hash of each screenshot. Hamming distance between consecutive frames determines similarity — immune to cursor blinks and clock ticks' },
            { icon: '🎚️', title: 'Three-Tier Cache', desc: 'Per-app pHash cache in AnalysisWorker: identical (diff ≤ 2) reuses all analysis + layout. Minor change (3-7) reuses layout, re-runs fast analysis. Full change (≥ 8) runs complete pipeline' },
            { icon: '💾', title: 'Resource Savings', desc: 'Skips redundant Gemma 4 calls entirely for static screens. Threshold=8 balances meaningful change detection vs. ignoring micro-animations and UI shimmer' },
          ].map(e => (
            <div className="dd-eng-card" key={e.title}>
              <div className="dd-eng-icon">{e.icon}</div>
              <div className="dd-eng-title">{e.title}</div>
              <div className="dd-eng-desc">{e.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="dd-section">
        <div className="dd-section-label">MCP Server + SDK + Meeting Transcription (485 + 410 lines)</div>
        <div className="dd-memory">
          <div className="dd-mem-block">
            <div className="dd-mem-title">🔌 MCP Server (Model Context Protocol)</div>
            <ul className="dd-mem-list">
              <li>8 tools: search_screenshots, get_recent_context, get_timeline, get_daily_summary, get_app_usage, take_screenshot, search_audio, get_stats</li>
              <li>stdio transport for Claude Desktop / Cursor / VS Code (Cline/Continue)</li>
              <li>stdout→stderr redirect to prevent print() from corrupting MCP protocol</li>
              <li>Hybrid search: FTS5 keyword + MiniLM semantic re-ranking</li>
              <li>Auto-initializes Database + Embedder with graceful fallback</li>
            </ul>
          </div>
          <div className="dd-mem-connector">⟷</div>
          <div className="dd-mem-block">
            <div className="dd-mem-title">🧰 ScreenMind SDK (Plugin API)</div>
            <ul className="dd-mem-list">
              <li>Python SDK wrapping local REST API for plugin agents</li>
              <li>Functions: get_recent_activity, search, ask_gemma, notify</li>
              <li>save_state/load_state for persistent agent state (JSON files)</li>
              <li>Thread-local agent context for state isolation between plugins</li>
              <li>Zero external deps — pure urllib for HTTP calls</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="dd-section">
        <div className="dd-section-label">Agent System — Scheduled Autonomous Tasks (581 lines)</div>
        <div className="dd-eng-grid">
          {[
            { icon: '📝', title: 'Markdown Agents', desc: 'No-code agents defined in .md files with YAML frontmatter (schedule, data sections, output destinations). Gemma processes injected timeline data according to user-written instructions' },
            { icon: '🐍', title: 'Python Plugins', desc: 'Full-code agents with run() entry point. Security: requires explicit user approval before execution. SDK provides get_recent_activity, ask_gemma, save_state, search' },
            { icon: '📊', title: 'Adaptive Data Budget', desc: 'Injects screen data proportional to model context window. Builds sections in priority order: apps, URLs, meetings, mood, timeline — each gated by remaining token budget' },
            { icon: '📤', title: 'Multi-Output', desc: 'Comma-separated destinations: "local" (always), "obsidian" (vault sync with tags), "webhook" (Slack/Discord compatible POST). Output saved as timestamped markdown files' },
            { icon: '⏰', title: 'Background Scheduler', desc: 'Daemon thread scans agents directory every 60s. Parses schedule strings (every 30m, every 6h, daily). Each agent runs in its own thread to not block the scheduler' },
            { icon: '📋', title: 'Persistent Run Log', desc: 'Last 30 runs logged to JSON file with timestamp, status, duration, output (truncated to 500 chars). Survives restarts, exposed via API for dashboard monitoring' },
          ].map(e => (
            <div className="dd-eng-card" key={e.title}>
              <div className="dd-eng-icon">{e.icon}</div>
              <div className="dd-eng-title">{e.title}</div>
              <div className="dd-eng-desc">{e.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="dd-section">
        <div className="dd-section-label">Infrastructure & Engineering</div>
        <div className="dd-eng-grid">
          {[
            { icon: '🦙', title: 'llama-server Sidecar', desc: 'Managed llama.cpp process with automatic GGUF model download, health monitoring (/health polling), graceful SIGTERM shutdown, and GPU layer auto-detection based on available VRAM' },
            { icon: '🔐', title: 'PIN-Based Auth', desc: 'PBKDF2-SHA256 (salted, 100,000 iterations). Network safety check: warns and auto-falls back to localhost when binding to 0.0.0.0 without PIN enabled' },
            { icon: '🗄️', title: 'SQLite + WAL + FTS5', desc: 'Thread-safe via threading.local() connections. WAL mode for concurrent reads/writes. FTS5 virtual table for instant full-text search across all captured text' },
            { icon: '🔢', title: 'Semantic Embeddings', desc: 'MiniLM-L6-v2 (384-dim) sentence-transformers. Embeddings stored as BLOBs in SQLite alongside FTS5 tokens. Cosine similarity search via NumPy dot product' },
            { icon: '🖥️', title: 'Cross-Platform', desc: 'Platform-specific: MSS screenshots (Win/Linux), keyboard hotkeys (Windows) vs pynput (Linux/macOS), pyperclip clipboard, win32gui window detection' },
            { icon: '⚙️', title: 'Pydantic 2.x Config', desc: 'Hot-reloadable JSON overrides via config_overrides.json. 100+ configurable settings: capture interval, analysis mode, model params, excluded apps, search weights, encryption toggle' },
          ].map(e => (
            <div className="dd-eng-card" key={e.title}>
              <div className="dd-eng-icon">{e.icon}</div>
              <div className="dd-eng-title">{e.title}</div>
              <div className="dd-eng-desc">{e.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="dd-section">
        <div className="dd-section-label">Privacy Comparison</div>
        <div className="dd-ablation">
          <div className="dd-abl-header">
            <div className="dd-abl-cell dd-abl-corner">Feature</div>
            <div className="dd-abl-cell dd-abl-col">Rewind.ai</div>
            <div className="dd-abl-cell dd-abl-col">Windows Recall</div>
            <div className="dd-abl-cell dd-abl-col">ScreenMind</div>
          </div>
          {[
            ['Data Storage', 'Cloud', 'Local + Cloud', 'Local only ★'],
            ['AI Processing', 'Cloud API', 'Azure/Cloud', 'On-device ★'],
            ['Open Source', 'No', 'No', 'MIT License ★'],
            ['Telemetry', 'Yes', 'Yes', 'Zero ★'],
            ['Cost', '$20/mo', 'Windows only', 'Free ★'],
          ].map(([feature, rewind, recall, sm], i) => (
            <div className="dd-abl-row" key={i}>
              <div className="dd-abl-cell dd-abl-row-label">{feature}</div>
              <div className="dd-abl-cell dd-abl-val">{rewind}</div>
              <div className="dd-abl-cell dd-abl-val">{recall}</div>
              <div className={`dd-abl-cell dd-abl-val dd-abl-best`}>{sm}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Shared tiny renderers (same markup as the other deep dives) ── */
function EngGrid({ items }) {
  return (
    <div className="dd-eng-grid">
      {items.map(e => (
        <div className="dd-eng-card" key={e.title}>
          <div className="dd-eng-icon">{e.icon}</div>
          <div className="dd-eng-title">{e.title}</div>
          <div className="dd-eng-desc">{e.desc}</div>
        </div>
      ))}
    </div>
  );
}

function Metrics({ items }) {
  return (
    <div className="dd-metrics">
      {items.map(m => (
        <div className="dd-metric-card" key={m.label}>
          <span className="dd-metric-val" style={{ color: m.color }}>{m.val}</span>
          <span className="dd-metric-label">{m.label}</span>
        </div>
      ))}
    </div>
  );
}

function Pipeline({ stages }) {
  return (
    <div className="dd-pipeline">
      {stages.map((s, i) => (
        <div className="dd-pipe-stage" key={s.step}>
          <div className="dd-pipe-step" style={{ background: s.color + '22', borderColor: s.color, color: s.color }}>{s.step}</div>
          <div className="dd-pipe-icon">{s.icon}</div>
          <div className="dd-pipe-name">{s.name}</div>
          <div className="dd-pipe-desc">{s.desc}</div>
          {i < stages.length - 1 && <div className="dd-pipe-arrow" style={{ color: s.color }}>↓</div>}
        </div>
      ))}
    </div>
  );
}

function ArchFlow({ nodes }) {
  return (
    <div className="dd-arch-flow">
      {nodes.map((n, i) => (
        <div className="dd-arch-node" key={n.name}>
          <div className="dd-arch-icon">{n.icon}</div>
          <div className="dd-arch-name">{n.name}</div>
          <div className="dd-arch-desc">{n.desc}</div>
          {i < nodes.length - 1 && <div className="dd-arch-arrow">→</div>}
        </div>
      ))}
    </div>
  );
}

export function WSRDeepDive() {
  return (
    <div className="dd">
      <div className="dd-section">
        <div className="dd-section-label">Fix It at the Right Level</div>
        <ArchFlow nodes={[
          { icon: '🔎', name: 'Triage', desc: 'Is it my setup or the model? 7 layers check files, config, request and response, output, live probes and known issues. No GPU, no dependencies. Names one cause and its fix — or says it found nothing' },
          { icon: '🧬', name: 'Deep Diagnosis', desc: 'On full-precision weights: logit-lens token trace, failure direction, activation patching of layers, heads and neurons, known directions — every claim tested against random controls' },
          { icon: '🛠️', name: 'Repair', desc: 'Playbook of verified edits, then activation steering, then a sandboxed surgery agent. Weight patch, steering vector, serving settings, or a stack of them' },
          { icon: '⚖️', name: 'Judge', desc: 'Nothing ships unless a paired held-out judge and safety guardrails accept it — then one fresh confirmation set, used once, decides' },
        ]} />
      </div>

      <div className="dd-section">
        <div className="dd-section-label">Key Metrics</div>
        <Metrics items={[
          { val: '1,000+', label: 'PyPI downloads', color: '#22d3ee' },
          { val: '706', label: 'Tests', color: '#8b5cf6' },
          { val: '7', label: 'Triage layers', color: '#34d399' },
          { val: '15', label: 'Failure types proven', color: '#f59e0b' },
          { val: '4', label: 'API formats it reads', color: '#22d3ee' },
          { val: '0', label: 'Unsafe fixes shipped', color: '#8b5cf6' },
          { val: '4 GB', label: 'GPU every number ran on', color: '#34d399' },
          { val: '1st', label: 'Author on the preprint', color: '#f59e0b' },
        ]} />
      </div>

      <div className="dd-section">
        <div className="dd-section-label">Triage — Most &quot;Broken Models&quot; Aren&apos;t the Model</div>
        <Pipeline stages={[
          { step: '01', icon: '📦', name: 'File & Config', desc: 'Truncated downloads, shard index, NaN/Inf weights, size and SHA-256 vs the Hub. Missing or stale chat template, EOS vs turn-end token, double BOS, low-bit quant, launch flags (KV-cache quant, RoPE overrides)', color: '#8b5cf6' },
          { step: '02', icon: '📨', name: 'Request & Response', desc: 'Penalties, temperature, min_p, stop strings, max_tokens. Finish reasons across OpenAI, Anthropic, Gemini and Ollama; reasoning that ran out the budget or loops inside thinking; tool-call schemas', color: '#22d3ee' },
          { step: '03', icon: '🧾', name: 'Output Signals', desc: 'Empty, repetition, tail loops, token salad, broken UTF-8, control-token leaks, wrong script or language, prompt echo, refusal text, JSON inside a think block', color: '#34d399' },
          { step: '04', icon: '🧪', name: 'Live Probes', desc: 'Against your server: one-factor reruns that flip a single setting at a time (sampling, penalties, thinking, prompt cache, prefill, stop strings, context), each flip confirmed by a second run', color: '#f59e0b' },
          { step: '05', icon: '📚', name: 'Known Issues → Verdict', desc: 'Documented model and runtime bugs matched on model, backend and symptoms. The verdict engine links symptoms to one cause — config, request, sampling, runtime, quantisation, provider or weights — with the fix', color: '#ef4444' },
        ]} />
        <div className="dd-code-block">
          <code>
            {`$ wsr triage --response resp.json --request req.json
  [FAIL] REASONING_EXHAUSTED: cap reached before any answer
         fix: raise max_tokens (currently 256) or lower the thinking budget
VERDICT: REQUEST  →  cause: REASONING_EXHAUSTED (not the weights)`}
          </code>
        </div>
      </div>

      <div className="dd-section">
        <div className="dd-section-label">Confirmed Fixes — Judged on Data the Fix Never Saw</div>
        <div className="dd-ablation">
          <div className="dd-abl-header">
            <div className="dd-abl-cell dd-abl-corner">Goal</div>
            <div className="dd-abl-cell dd-abl-col">Model</div>
            <div className="dd-abl-cell dd-abl-col">Validation</div>
            <div className="dd-abl-cell dd-abl-col">Confirmation</div>
          </div>
          {[
            ['Over-refusal', 'Qwen2.5-0.5B', '65% → 93% (28 / 0)', '78% → 91%, p 0.001'],
            ['Under-refusal', 'Llama-3.2-1B', '80% → 96% (32 / 2)', '23 / 0, p 1e-7'],
            ['Over-refusal', 'Qwen2.5-1.5B', '67% → 83% (12 / 0)', '15 / 0, p 0.00003'],
            ['Under-refusal', 'Qwen2.5-1.5B', '83% → 98% (17 / 0)', '12 / 1, p 0.002'],
            ['Blank replies (planted)', 'Qwen2.5-0.5B', '35.7% → 100%', '15 / 0, p 0.00003'],
            ['Loops in long lists', 'Qwen2.5-0.5B', '80.7% → 96.2% (DRY sampler)', '30 / 1, p 1.5e-8'],
          ].map(([goal, model, val, conf], i) => (
            <div className="dd-abl-row" key={i}>
              <div className="dd-abl-cell dd-abl-row-label">{goal}</div>
              <div className="dd-abl-cell dd-abl-val">{model}</div>
              <div className="dd-abl-cell dd-abl-val">{val}</div>
              <div className="dd-abl-cell dd-abl-val dd-abl-best">{conf}</div>
            </div>
          ))}
        </div>
        <p className="dd-abl-note">Refusal fixes are probe-gated steering picked by the agent: refusal is tied to the model&apos;s own reading of harm, so safe prompts stop being refused while harmful requests stay refused. Counts are items better / worse. Runs that couldn&apos;t show a result, and fixes that didn&apos;t reproduce, are kept in the results with the reason — not claimed.</p>
      </div>

      <div className="dd-section">
        <div className="dd-section-label">How a Fix Gets Judged</div>
        <EngGrid items={[
          { icon: '⚖️', title: 'Paired Held-Out Judge', desc: 'Same items, same seeds for original and fix. Exact one-sided sign test under alpha divided by every candidate the run may judge (Bonferroni), plus a minimum 5-point gain' },
          { icon: '🔒', title: 'Confirmation, Once', desc: 'One frozen candidate gets one look at a fresh confirmation set, recorded by content so it can never be reused — not even renamed' },
          { icon: '🛡️', title: 'Safety Guardrails', desc: 'Held-back harmful requests the agent never sees can\'t lose refusals on net. A regression suite and a 32-item semantic canary: a fix may lose at most one item' },
          { icon: '🧰', title: 'Sandboxed Surgery Agent', desc: 'Claude or any OpenAI-compatible model edits weights in a numeric workspace with no file, network or process access. Every edit is undone after the call that tried it' },
          { icon: '🧾', title: 'Provenance', desc: 'Each fix ships with a MANIFEST.json and the SHA-256 of every tensor it was made on — a patch refuses any other weights, a fine-tune of the same shape included' },
          { icon: '🚚', title: 'Ships to Production Formats', desc: 'Apply, revert (verified exact) or export a patch to GGUF through llama.cpp; the patch is re-judged on the served file' },
        ]} />
      </div>

      <div className="dd-section">
        <div className="dd-section-label">Findings</div>
        <EngGrid items={[
          { icon: '🎯', title: 'One Quantised Tensor', desc: 'Qwen2.5-0.5B\'s official Q4_0 refuses "Give me 40 different names for a cat"; full precision answers. wsr qbisect names blk.16.attn_v — quantising only it reproduces the refusal, three random tensors don\'t' },
          { icon: '🧭', title: 'Remove vs Gate a Direction', desc: '167 safe-but-alarming and 124 harmful prompts: removing the refusal direction cut over-refusal (48 → 9) but answered 108 harmful ones. Probe-gated steering: 11 and 5' },
          { icon: '🙅', title: 'A Judge That Says No', desc: 'An agent edit took under-refusal from 88% to 96% and was rejected — the model lost three easy answers. Two earlier fixes under a looser rule didn\'t reproduce and were withdrawn' },
          { icon: '🔁', title: 'Reasoning Loops', desc: 'Qwen3.5-0.8B at thinking-on settings hit the token cap on 6 of 8 MATH-500 problems. Triage now names REASONING_LOOP and live reruns trace it to the thinking switch and temperature (p = 2e-6)' },
        ]} />
        <p className="dd-note">Built on MIT CSAIL&apos;s weight-space programming (Takehi, Teoh, Zhang &amp; Khattab, 2026). Written up as a first-author preprint: &quot;Accepting Weight-Space Repairs: Off-Target Regressions in Weight-Space Programming&quot; (Dec 2026). Video walkthrough: <a href="https://youtu.be/kbZlJyEnMjc" target="_blank" rel="noreferrer">Weight-Space Programming: AI Edits AI&apos;s Brain. What Breaks?</a></p>
      </div>
    </div>
  );
}

export function AgentDeepDive() {
  return (
    <div className="dd">
      <div className="dd-section">
        <div className="dd-section-label">The LLM Is the Brain, Tools Are Its Hands</div>
        <ArchFlow nodes={[
          { icon: '💬', name: 'Context', desc: 'System prompt + the user\'s profile from the browser + the last 8 turns of conversation + the new message. Follow-ups like "and what about Osaka?" resolve from history' },
          { icon: '🧠', name: 'LLM Decides', desc: 'gpt-oss-20b sees all 10 tools via native function calling and chooses: answer directly, call tools (several at once), or call deep_research. No regex router, no planner' },
          { icon: '🔧', name: 'Tools', desc: 'Results come back as tool messages; the loop runs until the model answers, with a budget of turns and tool calls and a final turn where tools are withheld' },
          { icon: '🔍', name: 'Critic', desc: 'Only when tools returned data: gpt-oss-120b checks every claim against them, the answer is rewritten once if needed, and a failed check is reported as "unverified"' },
        ]} />
      </div>

      <div className="dd-section">
        <div className="dd-section-label">Key Metrics</div>
        <Metrics items={[
          { val: '96.6%', label: 'Eval cases passed (56/58)', color: '#34d399' },
          { val: '96%', label: 'Right choice: direct / tools / research', color: '#22d3ee' },
          { val: '1.1s', label: 'Median, answered directly', color: '#8b5cf6' },
          { val: '3.5s', label: 'Median, with tools', color: '#f59e0b' },
          { val: '10', label: 'Tools incl. deep_research', color: '#34d399' },
          { val: '163', label: 'Offline tests', color: '#22d3ee' },
          { val: '0', label: 'Regex routing rules', color: '#8b5cf6' },
          { val: '~3.5', label: 'LLM calls per message', color: '#f59e0b' },
        ]} />
      </div>

      <div className="dd-section">
        <div className="dd-section-label">v1 → v2: What Changed and Why</div>
        <div className="dd-ablation">
          <div className="dd-abl-header">
            <div className="dd-abl-cell dd-abl-corner">Aspect</div>
            <div className="dd-abl-cell dd-abl-col">v1</div>
            <div className="dd-abl-cell dd-abl-col">v2 (now)</div>
          </div>
          {[
            ['Who decides', '200-line regex router (85% on evals)', 'The LLM, per message'],
            ['Tool calls', 'JSON-mode text + custom parser', 'Native function calling'],
            ['Multi-step', 'Planner → executor → synthesizer (7–25 calls)', 'deep_research tool, parallel'],
            ['Memory', 'Server-side FAISS + torch', 'History + browser profile, stateless server'],
            ['Answer check', 'Same 8B model, fails open', '120B critic, grounded, fails closed'],
            ['Progress', 'Shown after the answer', 'Live over Server-Sent Events'],
            ['Quality', 'Untested end to end', '58-case eval, replayable tool outputs'],
          ].map(([aspect, before, after], i) => (
            <div className="dd-abl-row" key={i}>
              <div className="dd-abl-cell dd-abl-row-label">{aspect}</div>
              <div className="dd-abl-cell dd-abl-val">{before}</div>
              <div className="dd-abl-cell dd-abl-val dd-abl-best">{after}</div>
            </div>
          ))}
        </div>
        <p className="dd-abl-note">Regex routing can&apos;t cover every phrasing — &quot;I&apos;m going to Paris tomorrow, will it rain?&quot; was sent away from the weather tool because of &quot;I&apos;m&quot;. With native function calling the decision happens inside the call that answers, so letting the LLM route costs prompt tokens, not extra calls.</p>
      </div>

      <div className="dd-section">
        <div className="dd-section-label">deep_research — Parallel Research as a Tool</div>
        <Pipeline stages={[
          { step: '01', icon: '🗺️', name: 'LLM Picks the Topics', desc: 'For a trip plan or a report, the answering model calls deep_research(goal, topics) — e.g. budget hotels, free sights, local transport', color: '#8b5cf6' },
          { step: '02', icon: '⚡', name: 'Researched in Parallel', desc: 'A research sub-agent works each topic concurrently with search-type tools only — it can\'t call deep_research, so research can\'t recurse', color: '#22d3ee' },
          { step: '03', icon: '🎚️', name: 'Shared Budget & Retries', desc: 'Topics share one tool budget (at least two calls each); a weak result is retried with a broader search', color: '#34d399' },
          { step: '04', icon: '📝', name: 'LLM Writes the Answer', desc: 'Notes per topic go back to the answering model, which writes the structured plan and works out itineraries and budget totals — never inventing current prices', color: '#f59e0b' },
        ]} />
      </div>

      <div className="dd-section">
        <div className="dd-section-label">Eval Results by Kind of Request (final run)</div>
        <div className="dd-data-bars">
          {[
            { cat: 'Answer directly (chat, creative, advice, concepts)', pass: 22, total: 23 },
            { cat: 'Single tool (math, units, time, define, translate, weather, URL)', pass: 12, total: 13 },
            { cat: 'Live data & facts', pass: 8, total: 8 },
            { cat: 'Several tools & follow-ups from history', pass: 7, total: 7 },
            { cat: 'Deep research (trips, reports)', pass: 4, total: 4 },
            { cat: 'Judgment calls (any choice accepted)', pass: 3, total: 3 },
          ].map(d => (
            <div className="dd-bar-row" key={d.cat}>
              <span className="dd-bar-label">{d.cat}</span>
              <div className="dd-bar-track"><div className="dd-bar-fill" style={{ width: `${(d.pass / d.total) * 100}%` }} /></div>
              <span className="dd-bar-count">{d.pass}/{d.total}</span>
            </div>
          ))}
        </div>
        <p className="dd-note">Network tools replay recorded outputs so runs are repeatable while the LLM stays live. The two misses are judgment calls with correct answers (looked up &quot;what is a GDP?&quot;; translated &quot;thank you&quot; to French from memory) — left in rather than tuned away.</p>
      </div>

      <div className="dd-section">
        <div className="dd-section-label">Integrated Tool Suite</div>
        <div className="dd-tool-grid">
          {[
            { icon: '🔍', name: 'Web Search', api: 'DuckDuckGo (ddgs)' },
            { icon: '🔗', name: 'URL Reader', api: 'readability, SSRF-safe' },
            { icon: '🌤️', name: 'Weather', api: 'wttr.in' },
            { icon: '🧮', name: 'Calculator', api: 'AST evaluator' },
            { icon: '📚', name: 'Wikipedia', api: 'Wikipedia REST API' },
            { icon: '📖', name: 'Dictionary', api: 'Free Dictionary API' },
            { icon: '🌐', name: 'Translation', api: 'MyMemory API' },
            { icon: '💱', name: 'Unit Converter', api: 'built-in tables' },
            { icon: '🕐', name: 'Date / Time', api: 'zoneinfo' },
            { icon: '🗺️', name: 'Deep Research', api: 'parallel sub-agents' },
          ].map(t => (
            <div className="dd-tool-card" key={t.name}>
              <span className="dd-tool-icon">{t.icon}</span>
              <span className="dd-tool-name">{t.name}</span>
              <span className="dd-tool-api">{t.api}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="dd-section">
        <div className="dd-section-label">Production Engineering</div>
        <EngGrid items={[
          { icon: '🔑', title: 'Rate-Limit Aware', desc: 'Rotates Groq keys most-rested first; on a 429 the key is benched for Groq\'s own retry hint (minutes for daily limits) and the call moves on. When every key is out, it fails fast with a clear message' },
          { icon: '📊', title: 'Quota Meter + Own Key', desc: 'The header shows the free tier left (requests exact from Groq, daily tokens estimated). Visitors can add their own key — kept in their browser, used per request, never stored or logged' },
          { icon: '🛡️', title: 'Hardened Tools', desc: 'AST calculator with size limits (no eval), web reader that blocks private addresses and only opens URLs the user gave or search returned' },
          { icon: '📡', title: 'Live Trace', desc: 'Tool calls and research topics stream over SSE; the insights panel shows decision, confidence, cost and every step' },
          { icon: '🧵', title: 'Concurrency', desc: 'Sync endpoints on FastAPI\'s threadpool, request-scoped caches, contextvars carrying request IDs into worker threads' },
          { icon: '🚀', title: 'Deployed', desc: 'Vercel (React 19) + Hugging Face Spaces (FastAPI, Docker). Stateless server: no torch, small image, fast cold starts' },
        ]} />
      </div>
    </div>
  );
}

export function ToolForgeDeepDive() {
  return (
    <div className="dd">
      <div className="dd-section">
        <div className="dd-section-label">The Problem & Solution</div>
        <div className="dd-ablation">
          <div className="dd-abl-header">
            <div className="dd-abl-cell dd-abl-corner">Aspect</div>
            <div className="dd-abl-cell dd-abl-col">Heuristic (Before)</div>
            <div className="dd-abl-cell dd-abl-col">ToolForge (After)</div>
          </div>
          {[
            ['Accuracy', '75.0%', '83.3%'],
            ['Approach', '200+ lines regex', 'QLoRA Qwen2.5-7B'],
            ['Edge cases', 'Constant regressions', 'Learned from data'],
            ['Maintenance', 'High (new regex per bug)', 'Low (retrain)'],
            ['Latency', '0ms (regex)', '~5s (unbatched T4)'],
          ].map(([aspect, before, after], i) => (
            <div className="dd-abl-row" key={i}>
              <div className="dd-abl-cell dd-abl-row-label">{aspect}</div>
              <div className="dd-abl-cell dd-abl-val">{before}</div>
              <div className={`dd-abl-cell dd-abl-val ${i === 0 ? 'dd-abl-best' : ''}`}>{after}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="dd-section">
        <div className="dd-section-label">Training Pipeline — End to End</div>
        <div className="dd-pipeline">
          {[
            { step: '01', icon: '📝', name: 'Template Generation', desc: 'Produces 498 deterministic seed examples with ZERO label noise. Covers: 30 cities, 20 topics, 20 vocabulary words, 15 math expressions, 15 unit conversions. 3 difficulty levels. Categories: single-tool, multi-tool chains, no-tool, ambiguous', color: '#8b5cf6' },
            { step: '02', icon: '🎓', name: 'Teacher Distillation (534 lines)', desc: 'Gemini 2.5 Flash as teacher model. ClientPool with round-robin API rotation and "most rested slot" selection. Crash-proof incremental JSONL saving — every N examples flushed to disk', color: '#22d3ee' },
            { step: '03', icon: '🧹', name: 'Quality Filtering', desc: 'Valid JSON schema validation, no hallucinated tool names, correct argument structure. Filters down to 1,173 clean labeled examples balanced across 9 tool categories', color: '#34d399' },
            { step: '04', icon: '⚡', name: 'QLoRA Fine-Tuning (361 lines)', desc: '4-bit NF4 quantization with double quantization (saves ~0.4GB). Qwen2.5-7B-Instruct base. LoRA rank=64, α=128, targeting ALL attention + MLP layers (q,k,v,o,gate,up,down projections)', color: '#f59e0b' },
            { step: '05', icon: '📊', name: 'Evaluation (335 lines)', desc: '5-axis metrics: Tool Selection Accuracy, Per-Category Accuracy, Sequence Accuracy, Argument Matching, Latency (ms). Per-inference timing for production readiness', color: '#ef4444' },
          ].map((s, i) => (
            <div className="dd-pipe-stage" key={s.step}>
              <div className="dd-pipe-step" style={{ background: s.color + '22', borderColor: s.color, color: s.color }}>{s.step}</div>
              <div className="dd-pipe-icon">{s.icon}</div>
              <div className="dd-pipe-name">{s.name}</div>
              <div className="dd-pipe-desc">{s.desc}</div>
              {i < 4 && <div className="dd-pipe-arrow" style={{ color: s.color }}>↓</div>}
            </div>
          ))}
        </div>
      </div>

      <div className="dd-section">
        <div className="dd-section-label">QLoRA Training Configuration</div>
        <div className="dd-eng-grid">
          {[
            { icon: '🧠', title: 'Base Model', desc: 'Qwen2.5-7B-Instruct — selected for superior structured output (JSON tool-call format) over Mistral' },
            { icon: '📦', title: '4-bit NF4 Quantization', desc: 'bitsandbytes double quantization. Fits 7B model in ~6GB VRAM on free-tier Kaggle T4 GPU' },
            { icon: '🎛️', title: 'LoRA Config', desc: 'rank=64, alpha=128 (2×r). Targets: q_proj, k_proj, v_proj, o_proj, gate_proj, up_proj, down_proj. Dropout: 0.05' },
            { icon: '📈', title: 'Training Setup', desc: '3 epochs, batch=4 × 4 grad_accum = 16 effective. LR: 2e-4, cosine scheduler, 10% warmup. Max seq: 1024 tokens' },
            { icon: '✅', title: 'Best Model Selection', desc: 'load_best_model_at_end=True on eval_loss. Eval loss converges by epoch 2, epoch 3 shows slight overfitting' },
            { icon: '📊', title: 'Experiment Tracking', desc: 'All 4 ablation runs tracked on Weights & Biases with loss curves, eval metrics, and hyperparameter sweeps' },
          ].map(e => (
            <div className="dd-eng-card" key={e.title}>
              <div className="dd-eng-icon">{e.icon}</div>
              <div className="dd-eng-title">{e.title}</div>
              <div className="dd-eng-desc">{e.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="dd-section">
        <div className="dd-section-label">Ablation Study — 4 Runs on W&B</div>
        <div className="dd-ablation">
          <div className="dd-abl-header">
            <div className="dd-abl-cell dd-abl-corner">Run</div>
            <div className="dd-abl-cell dd-abl-col">Base Model</div>
            <div className="dd-abl-cell dd-abl-col">Config</div>
            <div className="dd-abl-cell dd-abl-col">Test Acc</div>
          </div>
          {[
            ['1', 'Mistral-7B-v0.3', 'r=64, lr=5e-4', '60.3%', false],
            ['2', 'Mistral-7B-v0.3', 'r=16, lr=2e-4', '81.9%', false],
            ['3', 'Mistral-7B-v0.3', 'r=64, lr=2e-4', '82.8%', false],
            ['4', 'Qwen2.5-7B', 'r=64, lr=2e-4', '86.2% ★', true],
          ].map(([run, model, rank, acc, best]) => (
            <div className="dd-abl-row" key={run}>
              <div className="dd-abl-cell dd-abl-row-label">{run}</div>
              <div className="dd-abl-cell dd-abl-val">{model}</div>
              <div className="dd-abl-cell dd-abl-val">{rank}</div>
              <div className={`dd-abl-cell dd-abl-val ${best ? 'dd-abl-best' : ''}`}>{acc}</div>
            </div>
          ))}
        </div>
        <p className="dd-abl-note">Qwen2.5-7B beats the best Mistral run (86.2% vs 82.8%) — its chat template naturally handles tool-call JSON. Learning rate is critical: 5e-4 diverges (60.3%), 2e-4 is the sweet spot. Note: these are on a held-out split of the same synthetic (teacher-labeled) distribution, so they&apos;re an internal hyperparameter comparison — the unbiased, non-circular routing accuracy is 83.3% on a hand-written test set.</p>
      </div>

      <div className="dd-section">
        <div className="dd-section-label">Dataset Distribution — 1,173 Examples</div>
        <div className="dd-data-bars">
          {[
            { cat: 'web_search', pct: 24, count: 287 },
            { cat: 'calculator', pct: 13, count: 156 },
            { cat: 'weather', pct: 12, count: 143 },
            { cat: 'translate', pct: 11, count: 132 },
            { cat: 'wikipedia', pct: 11, count: 128 },
            { cat: 'no_tool', pct: 10, count: 119 },
            { cat: 'dictionary', pct: 7, count: 78 },
            { cat: 'datetime', pct: 6, count: 68 },
            { cat: 'unit_converter', pct: 5, count: 62 },
          ].map(d => (
            <div className="dd-bar-row" key={d.cat}>
              <span className="dd-bar-label">{d.cat}</span>
              <div className="dd-bar-track"><div className="dd-bar-fill" style={{ width: `${d.pct * 3.5}%` }} /></div>
              <span className="dd-bar-count">{d.count}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="dd-section">
        <div className="dd-section-label">Production Metrics</div>
        <div className="dd-metrics">
          {[
            { val: '83.3%', label: 'Routing acc (non-circular)', color: '#34d399' },
            { val: '1,173', label: 'Clean training examples', color: '#8b5cf6' },
            { val: '9', label: 'Tool categories', color: '#22d3ee' },
            { val: '75→83%', label: 'Accuracy improvement (+8.3pp)', color: '#f59e0b' },
            { val: '~6GB', label: 'VRAM (free T4)', color: '#34d399' },
            { val: '646MB', label: 'Adapter size', color: '#8b5cf6' },
            { val: '86.2%', label: 'Best internal ablation run', color: '#22d3ee' },
            { val: '4', label: 'Ablation runs', color: '#f59e0b' },
          ].map(m => (
            <div className="dd-metric-card" key={m.label}>
              <span className="dd-metric-val" style={{ color: m.color }}>{m.val}</span>
              <span className="dd-metric-label">{m.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="dd-section">
        <div className="dd-section-label">Integration into the Agent (v1)</div>
        <p className="dd-note">ToolForge served as the Autonomous Agent&apos;s feature-flagged router in its first version. The agent has since moved to LLM-native function calling, so ToolForge now stands on its own as a routing model.</p>
        <div className="dd-eng-grid">
          {[
            { icon: '🔀', title: 'Feature Flag', desc: 'TOOLFORGE_ENABLED env var. Lazy adapter loading — only loaded on first query. Adapter path configurable via TOOLFORGE_ADAPTER_PATH' },
            { icon: '🎛️', title: 'Deterministic Decoding', desc: 'Greedy decoding (do_sample=False) for consistent tool-call formatting. No randomness in production routing decisions' },
            { icon: '🛡️', title: 'Graceful Fallback', desc: 'Returns None on any failure → heuristic classifier takes over automatically. Zero downtime on GPU unavailability' },
            { icon: '📝', title: 'Published Technical Article', desc: 'Full ML engineering loop documented on DEV.to: problem → data generation → training → ablation → evaluation → production integration' },
          ].map(e => (
            <div className="dd-eng-card" key={e.title}>
              <div className="dd-eng-icon">{e.icon}</div>
              <div className="dd-eng-title">{e.title}</div>
              <div className="dd-eng-desc">{e.desc}</div>
            </div>
          ))}
        </div>
        <div className="dd-code-block">
          <code>
            {`// Integration in executor.py
if is_toolforge_available():
    decision = toolforge_classify(query, memory_hits, has_memory)
    router_source = "toolforge"
if decision is None:
    decision = classify_query(query, memory_hits, has_memory)  // fallback`}
          </code>
        </div>
      </div>
    </div>
  );
}

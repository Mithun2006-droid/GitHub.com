import {
  Avatar,
  Bar,
  CODE_COLORS,
  MockWindow,
  StatusDot,
  UI_BG,
  UI_BG_2,
  UI_BORDER,
  UI_MUTED,
} from "./ui-mocks";
import { CheckIcon, GitHubMarkIcon } from "./icons";

/*
 * Product UI stand-ins for the homepage carousel videos. Each renders the
 * active slide's "screen": GitHub-flavored dark UI composed from DOM primitives.
 */

const c = CODE_COLORS;

function CopilotBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-semibold" style={{ borderColor: UI_BORDER, color: UI_MUTED }}>
      <GitHubMarkIcon size={12} /> Copilot
    </span>
  );
}

export function CodeVisual() {
  return (
    <MockWindow title="billing.ts — refactor with GitHub Copilot" className="h-full">
      <div className="flex h-full">
        <div className="hidden flex-col gap-1 border-r p-3 sm:flex" style={{ borderColor: UI_BORDER, width: 148, background: UI_BG_2 }}>
          <Bar w={80} h={7} color={UI_MUTED} />
          <Bar w={96} h={6} color="#3d444d" />
          <Bar w={64} h={6} color="#3d444d" />
          <Bar w={88} h={6} color="#3d444d" />
          <div className="mt-2 rounded-md border p-2" style={{ borderColor: UI_BORDER }}>
            <Bar w={72} h={6} color="#1f6feb" />
            <div className="mt-2 flex gap-1">
              <Bar w={26} h={5} color="#3d444d" />
              <Bar w={30} h={5} color="#3d444d" />
            </div>
          </div>
        </div>
        <div className="min-w-0 flex-1 overflow-hidden py-2">
          <div className="code-typed flex flex-col gap-1 font-mono text-[11px] leading-5">
            <div className="px-3" style={{ color: c.comment }}>{"// Extract duplicated pricing logic"}</div>
            <div className="px-3" style={{ color: c.plain }}>
              <span style={{ color: c.keyword }}>export function</span> <span style={{ color: c.func }}>calculateTotal</span>(cart: <span style={{ color: c.orange }}>CartItem[]</span>) {"{"}
            </div>
            <div className="px-3" style={{ color: c.plain }}>
              &nbsp;&nbsp;<span style={{ color: c.keyword }}>return</span> cart.<span style={{ color: c.func }}>reduce</span>((sum, item) {"=>"} sum + item.price, <span style={{ color: c.orange }}>0</span>);
            </div>
            <div className="px-3" style={{ color: c.plain }}>{"}"}</div>
            <div className="px-3 opacity-0 code-ghost-line" style={{ color: c.green }}>
              ✓ Reusable function extracted · 3 files updated
            </div>
          </div>
        </div>
        <div className="flex w-[44%] min-w-0 flex-col gap-2 border-l p-3" style={{ borderColor: UI_BORDER, background: UI_BG_2 }}>
          <div className="flex items-center justify-between gap-2">
            <CopilotBadge />
            <span className="rounded-full border px-2 py-0.5 text-[10px]" style={{ borderColor: UI_BORDER, color: UI_MUTED }}>Ask</span>
          </div>
          <div className="rounded-md border p-2" style={{ borderColor: UI_BORDER, background: UI_BG }}>
            <span className="text-[11px] leading-4" style={{ color: c.plain }}>
              /refactor extract the duplicated discount logic into a reusable function
            </span>
          </div>
          <div className="code-reply flex flex-col gap-1.5 rounded-md border p-2" style={{ borderColor: UI_BORDER, background: UI_BG }}>
            <span className="text-[11px] font-semibold" style={{ color: "#d2a8ff" }}>Copilot</span>
            <Bar w="92%" h={5} color="#3d444d" />
            <Bar w="78%" h={5} color="#3d444d" />
            <Bar w="85%" h={5} color="#3d444d" />
            <span className="mt-1 inline-flex items-center gap-1 text-[10px]" style={{ color: c.green }}>
              <CheckIcon size={11} /> Applied edit · calculateTotal()
            </span>
          </div>
        </div>
      </div>
    </MockWindow>
  );
}

export function PlanVisual() {
  const cols = [
    { name: "Prototype", tone: "#a371f7", cards: [[70, "#3fb950"], [45, "#d29922"], [60, "#3d444d"]] },
    { name: "Beta", tone: "#58a6ff", cards: [[85, "#3fb950"], [30, "#f85149"]] },
    { name: "Launch", tone: "#3fb950", cards: [[50, "#3d444d"]] },
  ] as const;
  return (
    <MockWindow title="Projects — OctoArcade Invaders roadmap" className="h-full" bodyClassName="p-3">
      <div className="flex h-full gap-3 overflow-hidden">
        {cols.map((col) => (
          <div key={col.name} className="flex min-w-0 flex-1 flex-col gap-2">
            <div className="flex items-center gap-2">
              <StatusDot color={col.tone} />
              <span className="text-[11px] font-semibold" style={{ color: UI_MUTED }}>{col.name}</span>
            </div>
            {col.cards.map(([w, tone], i) => (
              <div key={i} className="rounded-md border p-2" style={{ borderColor: UI_BORDER, background: UI_BG_2 }}>
                <Bar w={`${w}%`} h={6} color="#8b949e" />
                <div className="mt-2 flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full" style={{ background: "#21262d" }}>
                    <div className="h-full rounded-full" style={{ width: `${w}%`, background: tone as string }} />
                  </div>
                  <span className="text-[9px]" style={{ color: UI_MUTED }}>{w}%</span>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </MockWindow>
  );
}

export function CollaborateVisual() {
  return (
    <MockWindow title="Pull request #214 · Add race search filters" className="h-full" bodyClassName="p-3">
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center gap-2">
          <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold" style={{ background: "#1f6feb33", color: "#58a6ff" }}>Open</span>
          <Bar w={120} h={7} color="#8b949e" />
          <span className="ml-auto text-[10px]" style={{ color: UI_MUTED }}>+214 −38</span>
        </div>
        {[0, 1].map((i) => (
          <div key={i} className="flex gap-2.5 rounded-md border p-2.5" style={{ borderColor: UI_BORDER, background: UI_BG_2 }}>
            <Avatar label={i === 0 ? "MO" : "CP"} color={i === 0 ? "#1f6feb" : "#8250df"} size={22} />
            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold" style={{ color: "#f0f6fc" }}>{i === 0 ? "mona" : "copilot"}</span>
                <span className="text-[10px]" style={{ color: UI_MUTED }}>{i === 0 ? "requested a review" : "suggested changes"}</span>
              </div>
              <Bar w={`${80 - i * 18}%`} h={5} color="#3d444d" />
              {i === 1 ? (
                <div className="rounded-md border p-2 font-mono text-[10px]" style={{ borderColor: UI_BORDER, background: UI_BG }}>
                  <span style={{ color: "#7ee787" }}>+ const q = searchParams.get(&quot;q&quot;);</span>
                </div>
              ) : null}
            </div>
          </div>
        ))}
        <div className="ml-6 flex items-center gap-2 rounded-md border px-2.5 py-2" style={{ borderColor: UI_BORDER }}>
          <CheckIcon size={12} className="shrink-0" />
          <span className="text-[11px]" style={{ color: "#7ee787" }}>All checks passed — 12 successful checks</span>
        </div>
      </div>
    </MockWindow>
  );
}

export function AutomateVisual() {
  return (
    <MockWindow title=".github/workflows/ci.yml — run #1287" className="h-full" bodyClassName="p-3">
      <div className="flex h-full items-center justify-center gap-2 overflow-hidden">
        {[
          { label: "build", tone: "#3fb950" },
          { label: "test", tone: "#3fb950" },
          { label: "scan", tone: "#3fb950" },
          { label: "deploy", tone: "#d29922" },
        ].map((job, i, arr) => (
          <div key={job.label} className="flex items-center gap-2">
            <div className="flex w-16 flex-col items-center gap-1.5 sm:w-20">
              <div
                className="flex size-8 items-center justify-center rounded-full border-2"
                style={{ borderColor: job.tone, background: `${job.tone}1a` }}
              >
                <CheckIcon size={13} style={{ color: job.tone }} />
              </div>
              <span className="font-mono text-[10px]" style={{ color: UI_MUTED }}>{job.label}</span>
            </div>
            {i < arr.length - 1 ? (
              <div className="h-0.5 w-4 rounded sm:w-8" style={{ background: i < 2 ? "#3fb950" : "#30363d" }} />
            ) : null}
          </div>
        ))}
      </div>
    </MockWindow>
  );
}

export function SecureVisual() {
  return (
    <MockWindow title="Security — code scanning alert #41" className="h-full" bodyClassName="p-3">
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center gap-2">
          <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold" style={{ background: "#f8514926", color: "#ff7b72" }}>High</span>
          <Bar w={140} h={7} color="#8b949e" />
        </div>
        <div className="rounded-md border p-2 font-mono text-[10.5px] leading-5" style={{ borderColor: UI_BORDER, background: UI_BG_2 }}>
          <div style={{ color: "#8b949e" }}>{"  42 | const token = request.headers.get('api-key')"}</div>
          <div style={{ color: "#ff7b72" }}>{"  43 | db.query(`SELECT * WHERE key=${token}`)  ← SQL injection"}</div>
        </div>
        <div className="flex gap-2.5 rounded-md border p-2.5" style={{ borderColor: "#8250df66", background: "#8250df0f" }}>
          <Avatar label="CP" color="#8250df" size={22} />
          <div className="flex min-w-0 flex-col gap-1.5">
            <span className="text-[11px] font-semibold" style={{ color: "#d2a8ff" }}>Copilot Autofix</span>
            <Bar w="85%" h={5} color="#3d444d" />
            <Bar w="60%" h={5} color="#3d444d" />
            <span className="inline-flex items-center gap-1 text-[10px]" style={{ color: "#7ee787" }}>
              <CheckIcon size={11} /> Parameterized query suggested — apply fix
            </span>
          </div>
        </div>
      </div>
    </MockWindow>
  );
}

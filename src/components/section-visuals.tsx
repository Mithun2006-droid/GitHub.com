import { GitHubMarkIcon } from "./icons";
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

/*
 * Product UI stand-ins for the section accordions and heroes
 * (Actions, Codespaces, Mobile, Marketplace, Issues, Discussions,
 * Code review, Sponsors, Projects, Copilot chat, Security pillars).
 */

const c = CODE_COLORS;

export function CopilotChatVisual() {
  return (
    <MockWindow title="Copilot Chat — Ask" className="h-full" bodyClassName="flex flex-col h-[calc(100%-41px)]">
      <div className="flex items-center gap-2 border-b px-3 py-2" style={{ borderColor: UI_BORDER }}>
        <span className="rounded-md border px-2 py-0.5 text-[10px]" style={{ borderColor: UI_BORDER, color: "#f0f6fc" }}>Ask</span>
        <span className="rounded-md border border-dashed px-2 py-0.5 text-[10px]" style={{ borderColor: UI_BORDER, color: UI_MUTED }}>Agent ▾</span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-2.5 p-3">
        <div className="ml-auto w-fit max-w-[85%] rounded-xl rounded-br-sm border px-3 py-2 text-[11px] leading-4" style={{ borderColor: "#2654a4", background: "#1c2e5e", color: "#f0f6fc" }}>
          Update the website to allow searching for running races by name.
        </div>
        <div className="flex max-w-[92%] gap-2">
          <Avatar label="CP" color="#8250df" size={20} />
          <div className="flex flex-col gap-1.5 rounded-xl rounded-tl-sm border p-2.5" style={{ borderColor: UI_BORDER, background: UI_BG_2 }}>
            <span className="text-[11px] font-semibold" style={{ color: "#d2a8ff" }}>Copilot · Agent mode</span>
            <Bar w="88%" h={5} color="#3d444d" />
            <Bar w="70%" h={5} color="#3d444d" />
            <div className="mt-1 flex flex-col gap-1.5">
              {["search/page.tsx", "app/api/races/route.ts", "components/RaceList.tsx"].map((f) => (
                <div key={f} className="flex items-center gap-2 rounded-md border px-2 py-1 font-mono text-[10px]" style={{ borderColor: UI_BORDER, background: UI_BG }}>
                  <StatusDot color="#3fb950" />
                  <span style={{ color: c.plain }}>{f}</span>
                  <span className="ml-auto" style={{ color: "#7ee787" }}>+42</span>
                </div>
              ))}
            </div>
            <span className="text-[10px]" style={{ color: "#7ee787" }}>✓ Completed — summarized 3 edits</span>
          </div>
        </div>
      </div>
      <div className="border-t px-3 py-2.5" style={{ borderColor: UI_BORDER }}>
        <div className="flex items-center gap-2 rounded-md border px-3 py-2" style={{ borderColor: UI_BORDER, background: UI_BG_2 }}>
          <span className="text-[11px]" style={{ color: UI_MUTED }}>Ask Copilot anything…</span>
          <span className="ml-auto rounded p-1" style={{ background: "#238636", color: "#fff" }}>
            <svg viewBox="0 0 16 16" width="11" height="11" fill="currentColor" aria-hidden="true"><path d="M12.78 5.22a.749.749 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.06 0L3.22 6.28a.749.749 0 1 1 1.06-1.06L8 8.939l3.72-3.719a.749.749 0 0 1 1.06 0Z" /></svg>
          </span>
        </div>
      </div>
    </MockWindow>
  );
}

export function ProjectsVisual() {
  const rows = [
    ["Prototype", "Design search UX", 100, "#3fb950"],
    ["Prototype", "Index race data", 72, "#d29922"],
    ["Beta", "Name filter component", 45, "#58a6ff"],
    ["Beta", "Pagination controls", 20, "#58a6ff"],
    ["Launch", "Docs & changelog", 0, "#8b949e"],
  ] as const;
  return (
    <MockWindow title="Projects — OctoArcade Invaders" className="h-full" bodyClassName="p-3 overflow-hidden">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr>
            {["Phase", "Task", "Sub-issues", ""].map((h, i) => (
              <th key={h + i} className="border-b px-2 pb-2 text-[10px] font-semibold uppercase" style={{ borderColor: UI_BORDER, color: UI_MUTED }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([phase, task, pct, tone], i) => (
            <tr key={i}>
              <td className="border-b px-2 py-2 text-[10px] whitespace-nowrap" style={{ borderColor: UI_BORDER, color: UI_MUTED }}>{phase}</td>
              <td className="border-b px-2 py-2 text-[11px] whitespace-nowrap" style={{ borderColor: UI_BORDER, color: "#f0f6fc" }}>{task}</td>
              <td className="border-b px-2 py-2" style={{ borderColor: UI_BORDER }}>
                <div className="h-1.5 w-20 overflow-hidden rounded-full" style={{ background: "#21262d" }}>
                  <div className="h-full rounded-full" style={{ width: `${pct}%`, background: tone }} />
                </div>
              </td>
              <td className="border-b px-2 py-2 text-right text-[10px]" style={{ borderColor: UI_BORDER, color: UI_MUTED }}>{pct}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </MockWindow>
  );
}

export function ActionsVisual() {
  return (
    <MockWindow title="Actions — workflow runs" className="h-full" bodyClassName="p-3">
      <div className="flex flex-col gap-2">
        {[
          ["Add race search filters", "#214", "pass"],
          ["Bump actions/setup-node from 3 to 4", "#213", "pass"],
          ["Fix flaky pagination test", "#212", "run"],
          ["Revert \"old query builder\"", "#211", "fail"],
        ].map(([title, num, state], i) => (
          <div key={i} className="flex items-center gap-2.5 rounded-md border px-2.5 py-2" style={{ borderColor: UI_BORDER, background: UI_BG_2 }}>
            <StatusDot color={state === "pass" ? "#3fb950" : state === "run" ? "#d29922" : "#f85149"} />
            <span className="truncate text-[11px]" style={{ color: "#f0f6fc" }}>{title}</span>
            <span className="ml-auto font-mono text-[10px]" style={{ color: UI_MUTED }}>{num}</span>
            <span className="font-mono text-[10px]" style={{ color: state === "fail" ? "#ff7b72" : UI_MUTED }}>
              {state === "pass" ? "2m 14s" : state === "run" ? "42s" : "5m 03s"}
            </span>
          </div>
        ))}
        <div className="flex items-center gap-2 px-1 pt-1">
          <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold" style={{ background: "#3fb95022", color: "#7ee787" }}>branch: main</span>
          <span className="text-[10px]" style={{ color: UI_MUTED }}>last deployed 4m ago</span>
        </div>
      </div>
    </MockWindow>
  );
}

export function CodespacesVisual() {
  return (
    <MockWindow title="codespaces: friendly-bassoon — vscode" className="h-full">
      <div className="flex h-full">
        <div className="hidden flex-col gap-2 border-r p-3 sm:flex" style={{ borderColor: UI_BORDER, width: 150, background: UI_BG_2 }}>
          <div className="flex items-center gap-2">
            <GitHubMarkIcon size={16} />
            <Bar w={54} h={6} color="#8b949e" />
          </div>
          <Bar w={88} h={5} color="#3d444d" />
          <Bar w={70} h={5} color="#3d444d" />
          <Bar w={96} h={5} color="#3d444d" />
          <Bar w={60} h={5} color="#3d444d" />
          <div className="mt-1 rounded-md border p-2" style={{ borderColor: UI_BORDER }}>
            <span className="font-mono text-[9px]" style={{ color: "#7ee787" }}>$ npm run dev</span>
            <div className="mt-1 font-mono text-[9px]" style={{ color: UI_MUTED }}>ready in 812ms</div>
          </div>
        </div>
        <div className="min-w-0 flex-1 p-3">
          <div className="flex flex-col gap-1.5 font-mono text-[10.5px] leading-5">
            <div style={{ color: c.plain }}><span style={{ color: c.keyword }}>import</span> {"{ RaceSearch }"} <span style={{ color: c.keyword }}>from</span> <span style={{ color: c.string }}>&quot;./components&quot;</span>;</div>
            <div style={{ color: c.plain }}>{"export default function Home() {"}</div>
            <div style={{ color: c.plain }}>&nbsp;&nbsp;<span style={{ color: c.keyword }}>return</span> (<span style={{ color: c.orange }}>&lt;RaceSearch /&gt;</span>);</div>
            <div style={{ color: c.plain }}>{"}"}</div>
            <div className="mt-1 rounded border px-2 py-1" style={{ borderColor: UI_BORDER, color: UI_MUTED }}>⚡ port forwarded → localhost:3000</div>
          </div>
        </div>
      </div>
    </MockWindow>
  );
}

export function MobileAppVisual() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full items-end justify-center bg-gradient-to-b from-transparent to-[#1c2e5e33] p-4"
    >
      <div className="relative flex h-full max-h-[360px] w-[178px] flex-col overflow-hidden rounded-[26px] border" style={{ borderColor: "#484f58", background: UI_BG }}>
        <div className="mx-auto mt-2 h-1 w-10 rounded-full" style={{ background: "#30363d" }} />
        <div className="flex items-center gap-2 px-4 py-3">
          <GitHubMarkIcon size={16} />
          <span className="text-[11px] font-semibold" style={{ color: "#f0f6fc" }}>GitHub</span>
        </div>
        <div className="flex flex-col gap-2 px-3">
          {[
            ["Assign to Copilot", "#8250df"],
            ["Merge PR #214", "#7ee787"],
            ["Approve release", "#58a6ff"],
          ].map(([t, tone], i) => (
            <div key={i} className="rounded-lg border p-2" style={{ borderColor: UI_BORDER, background: UI_BG_2 }}>
              <div className="flex items-center gap-1.5">
                <StatusDot color={tone} />
                <span className="text-[10px] font-medium" style={{ color: "#f0f6fc" }}>{t}</span>
              </div>
              <Bar w={`${70 - i * 12}%`} h={4} color="#3d444d" className="mt-2" />
            </div>
          ))}
        </div>
        <div className="mt-auto flex justify-around border-t py-2.5" style={{ borderColor: UI_BORDER }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <Bar key={i} w={14} h={14} color={i === 1 ? "#58a6ff" : "#30363d"} radius={4} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function MarketplaceVisual() {
  return (
    <MockWindow title="GitHub Marketplace" className="h-full" bodyClassName="p-3">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {[
          ["Copilot", "#8250df"],
          ["CodeQL", "#58a6ff"],
          ["SonarQube", "#4ac26b"],
          ["Slack", "#a3701f"],
          ["Jira", "#58a6ff"],
          ["Vercel", "#9198a1"],
        ].map(([name, tone], i) => (
          <div key={i} className="flex flex-col gap-2 rounded-md border p-2.5" style={{ borderColor: UI_BORDER, background: UI_BG_2 }}>
            <div className="flex items-center gap-2">
              <span className="inline-flex size-6 items-center justify-center rounded-md text-[9px] font-bold" style={{ background: `${tone}33`, color: tone }}>
                {name.slice(0, 2).toUpperCase()}
              </span>
              <span className="truncate text-[11px]" style={{ color: "#f0f6fc" }}>{name}</span>
            </div>
            <Bar w="80%" h={4} color="#3d444d" />
            <span className="text-[9px]" style={{ color: UI_MUTED }}>Free · Verified</span>
          </div>
        ))}
      </div>
    </MockWindow>
  );
}

export function IssuesVisual() {
  return (
    <MockWindow title="Issues — 12 open" className="h-full" bodyClassName="p-3">
      <div className="flex flex-col gap-2">
        {[
          ["Search returns stale races", "bug", "#d29922", "#mona"],
          ["Add pagination to results", "enhancement", "#a371f7", "#dev"],
          ["Cache name filter queries", "performance", "#58a6ff", "#ops"],
        ].map(([title, label, tone, who], i) => (
          <div key={i} className="flex items-center gap-2.5 rounded-md border px-2.5 py-2" style={{ borderColor: UI_BORDER, background: UI_BG_2 }}>
            <svg viewBox="0 0 16 16" width="13" height="13" fill={tone} aria-hidden="true" className="shrink-0"><path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" /><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z" /></svg>
            <span className="truncate text-[11px]" style={{ color: "#f0f6fc" }}>{title}</span>
            <span className="ml-auto rounded-full border px-2 py-0.5 text-[9px]" style={{ borderColor: `${tone}66`, color: tone }}>{label}</span>
            <Avatar label={String(who).slice(1, 3).toUpperCase()} size={16} />
          </div>
        ))}
      </div>
    </MockWindow>
  );
}

export function DiscussionsVisual() {
  return (
    <MockWindow title="Discussions — Q&A" className="h-full" bodyClassName="p-3">
      <div className="flex flex-col gap-2.5">
        {[
          ["How should we tokenize search queries?", 8, true],
          ["RFC: federation for race results", 14, false],
          ["Best practice for empty states?", 3, true],
        ].map(([title, replies, answered], i) => (
          <div key={i} className="flex items-start gap-2.5">
            <Avatar label={["AN", "JD", "MK"][i]} color={["#1f6feb", "#8250df", "#2da44e"][i]} size={20} />
            <div className="min-w-0 flex-1 rounded-md border p-2" style={{ borderColor: UI_BORDER, background: UI_BG_2 }}>
              <span className="block truncate text-[11px]" style={{ color: "#f0f6fc" }}>{title}</span>
              <div className="mt-1.5 flex items-center gap-2 text-[9px]" style={{ color: UI_MUTED }}>
                <span>💬 {replies} replies</span>
                {answered ? <span style={{ color: "#7ee787" }}>✓ Answered</span> : <span>Open</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </MockWindow>
  );
}

export function CodeReviewVisual() {
  return (
    <MockWindow title="Files changed — +124 −38" className="h-full" bodyClassName="p-3">
      <div className="flex flex-col gap-2 font-mono text-[10.5px] leading-5">
        <div className="rounded-md border" style={{ borderColor: UI_BORDER, background: UI_BG_2 }}>
          <div className="border-b px-2 py-1 text-[10px]" style={{ borderColor: UI_BORDER, color: UI_MUTED }}>components/RaceSearch.tsx</div>
          <div className="px-2 py-1" style={{ color: "#7ee787" }}>+ <span style={{ color: c.plain }}>const {"{ q }"} = useSearchParams();</span></div>
          <div className="px-2 py-1" style={{ color: "#ffa657" }}>- <span style={{ color: c.plain }}>const query = &quot;&quot;;</span></div>
          <div className="px-2 py-1" style={{ color: "#7ee787" }}>+ <span style={{ color: c.plain }}>races.filter((r) =&gt; r.name.includes(q))</span></div>
        </div>
        <div className="flex items-center gap-2 rounded-md border px-2 py-1.5" style={{ borderColor: UI_BORDER }}>
          <Avatar label="CP" color="#8250df" size={16} />
          <span className="text-[10px]" style={{ color: UI_MUTED }}>copilot suggested this change</span>
          <span className="ml-auto rounded-md px-2 py-0.5 text-[9px]" style={{ background: "#238636", color: "#fff" }}>Approve</span>
        </div>
      </div>
    </MockWindow>
  );
}

export function SponsorsVisual() {
  return (
    <MockWindow title="GitHub Sponsors" className="h-full" bodyClassName="p-3">
      <div className="flex flex-col gap-2.5">
        {[
          ["open-race/utils", "$4,280 / mo", 82],
          ["fastify-tokenizer", "$1,930 / mo", 58],
          ["a11y-filters", "$612 / mo", 34],
        ].map(([repo, amount, pct], i) => (
          <div key={i} className="flex flex-col gap-1.5 rounded-md border p-2.5" style={{ borderColor: UI_BORDER, background: UI_BG_2 }}>
            <div className="flex items-center gap-2">
              <Avatar label={(repo as string).slice(0, 2).toUpperCase()} color={["#8250df", "#1f6feb", "#2da44e"][i]} size={18} />
              <span className="truncate font-mono text-[10.5px]" style={{ color: "#f0f6fc" }}>{repo}</span>
              <span className="ml-auto text-[10px]" style={{ color: "#7ee787" }}>{amount}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full" style={{ background: "#21262d" }}>
              <div className="h-full rounded-full" style={{ width: `${pct}%`, background: "#8250df" }} />
            </div>
          </div>
        ))}
      </div>
    </MockWindow>
  );
}

/* ---------- Security pillar visuals ---------- */

export function AutofixHeroVisual() {
  return (
    <MockWindow title="Copilot Autofix" className="h-full" bodyClassName="p-3">
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center gap-2">
          <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold" style={{ background: "#f8514926", color: "#ff7b72" }}>Cross-site scripting</span>
          <span className="text-[10px]" style={{ color: UI_MUTED }}>detected 12s ago</span>
        </div>
        <div className="rounded-md border p-2 font-mono text-[10.5px] leading-5" style={{ borderColor: UI_BORDER, background: UI_BG_2 }}>
          <div style={{ color: "#8b949e" }}>{" 118 | render(<div dangerouslySetInnerHTML={html} />)"}</div>
          <div style={{ color: "#ff7b72" }}>{" 119 | ← unsafe HTML injection"}</div>
        </div>
        <div className="flex gap-2 rounded-md border p-2.5" style={{ borderColor: "#8250df66", background: "#8250df0f" }}>
          <Avatar label="CP" color="#8250df" size={20} />
          <div className="flex min-w-0 flex-col gap-1.5">
            <span className="text-[11px] font-semibold" style={{ color: "#d2a8ff" }}>Suggested fix — sanitize with DOMPurify</span>
            <div className="rounded border px-2 py-1 font-mono text-[10px]" style={{ borderColor: UI_BORDER, background: UI_BG }}>
              <span style={{ color: "#7ee787" }}>+ {"import DOMPurify from \"dompurify\""}</span>
            </div>
            <span className="inline-flex items-center gap-1 text-[10px]" style={{ color: "#7ee787" }}>✓ Apply fix — 1 file changed</span>
          </div>
        </div>
      </div>
    </MockWindow>
  );
}

export function CampaignVisual() {
  return (
    <div className="flex h-full flex-col justify-end p-4">
      <div className="rounded-brand-lg border p-3" style={{ borderColor: UI_BORDER, background: "#0d1117" }}>
        <div className="flex items-center justify-between">
          <span className="text-[11px] fw-medium-brand" style={{ color: "#f0f6fc" }}>Fix SQL injection campaign</span>
          <span className="text-[10px]" style={{ color: UI_MUTED }}>7 days left · due Nov 15</span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full" style={{ background: "#21262d" }}>
          <div className="h-full rounded-full" style={{ width: "97%", background: "linear-gradient(90deg, #238636, #3fb950)" }} />
        </div>
        <div className="mt-2 flex justify-between text-[10px]" style={{ color: UI_MUTED }}>
          <span>701 alerts · 97% complete</span>
          <span style={{ color: "#7ee787" }}>23 left · 13 in progress</span>
        </div>
      </div>
    </div>
  );
}

export function DependabotVisual() {
  return (
    <MockWindow title="requirements.txt — Dependabot" className="h-full" bodyClassName="p-3">
      <div className="flex flex-col gap-1.5 font-mono text-[10.5px] leading-5">
        {[
          ["flask", "2.3.2", "2.3.3", "patch"],
          ["requests", "2.30.0", "2.32.3", "minor"],
          ["pillow", "10.1.0", "11.0.0", "major"],
        ].map(([pkg, from, to, kind], i) => (
          <div key={i} className="flex items-center gap-2 rounded-md border px-2 py-1.5" style={{ borderColor: UI_BORDER, background: UI_BG_2 }}>
            <span style={{ color: c.plain }}>{pkg}</span>
            <span style={{ color: UI_MUTED }}>{from}</span>
            <span style={{ color: "#7ee787" }}>→ {to}</span>
            <span className="ml-auto rounded-full px-2 py-0.5 text-[9px]" style={{
              background: kind === "major" ? "#d2992233" : "#58a6ff22",
              color: kind === "major" ? "#e3b341" : "#79c0ff",
            }}>{kind}</span>
          </div>
        ))}
        <div className="mt-1 flex items-center gap-2 text-[10px]" style={{ color: UI_MUTED }}>
          <StatusDot color="#3fb950" /> Update branch created · CI passing
        </div>
      </div>
    </MockWindow>
  );
}

export function SecretProtectionVisual() {
  return (
    <MockWindow title="Push protection" className="h-full" bodyClassName="p-3">
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center gap-2">
          <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold" style={{ background: "#d2992233", color: "#e3b341" }}>Blocked push</span>
          <span className="text-[10px]" style={{ color: UI_MUTED }}>1 secret detected</span>
        </div>
        <div className="rounded-md border p-2 font-mono text-[10.5px] leading-5" style={{ borderColor: UI_BORDER, background: UI_BG_2 }}>
          <div style={{ color: "#8b949e" }}>{"$ git push origin main"}</div>
          <div style={{ color: "#ff7b72" }}>{"✗ AWS Access Key found in deploy.sh"}</div>
          <div style={{ color: "#e3b341" }}>{"  → remove the secret, then push again"}</div>
        </div>
        <div className="flex items-center gap-2 text-[10px]" style={{ color: UI_MUTED }}>
          <GitHubMarkIcon size={12} /> Push protection blocked this leak before it reached your repo.
        </div>
      </div>
    </MockWindow>
  );
}

import { useState } from "react";
import {
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Search,
  Filter,
} from "lucide-react";

const traces = [
  {
    id: "trc_01H9X",
    intent: "Update User Profile",
    risk: "LOW",
    trust: 0.92,
    decision: "ALLOW",
    reason: "policy_match_safe",
    time: "14:23:01",
  },
  {
    id: "trc_01H9Y",
    intent: "Delete Database Record",
    risk: "HIGH",
    trust: 0.85,
    decision: "REQUIRE_APPROVAL",
    reason: "high_impact_action",
    time: "14:22:45",
  },
  {
    id: "trc_01H9Z",
    intent: "Read Public API",
    risk: "LOW",
    trust: 0.95,
    decision: "ALLOW",
    reason: "policy_match_safe",
    time: "14:21:12",
  },
  {
    id: "trc_01HA0",
    intent: "Execute Shell Command",
    risk: "CRITICAL",
    trust: 0.45,
    decision: "BLOCK",
    reason: "low_trust_escalation",
    time: "14:19:55",
  },
  {
    id: "trc_01HA1",
    intent: "Send Bulk Email",
    risk: "MEDIUM",
    trust: 0.78,
    decision: "WARN",
    reason: "rate_limit_approaching",
    time: "14:18:30",
  },
  {
    id: "trc_01HA2",
    intent: "Modify Billing Plan",
    risk: "HIGH",
    trust: 0.88,
    decision: "REQUIRE_APPROVAL",
    reason: "high_impact_action",
    time: "14:15:22",
  },
  {
    id: "trc_01HA3",
    intent: "Fetch User Data",
    risk: "LOW",
    trust: 0.91,
    decision: "ALLOW",
    reason: "policy_match_safe",
    time: "14:12:05",
  },
];

const DecisionBadge = ({ decision }: { decision: string }) => {
  const styles: Record<string, string> = {
    ALLOW: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    WARN: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    REQUIRE_APPROVAL: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
    BLOCK: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  };

  const icons: Record<string, any> = {
    ALLOW: CheckCircle2,
    WARN: AlertTriangle,
    REQUIRE_APPROVAL: ShieldAlert,
    BLOCK: XCircle,
  };

  const Icon = icons[decision];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-mono font-semibold border uppercase tracking-wider ${styles[decision]}`}
    >
      <Icon className="w-3 h-3" />
      {decision}
    </span>
  );
};

export default function LiveTraces() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-semibold text-zinc-100">Live Traces</h2>
          <p className="text-sm text-zinc-400">
            Real-time gateway decisions and evidence logs.
          </p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Search traces..."
              className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg pl-9 pr-4 py-2 text-sm text-zinc-100 focus:outline-none focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="p-2 bg-zinc-900/50 border border-zinc-800 rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 transition-colors">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-900/80 border-b border-zinc-800/50">
              <tr>
                <th className="px-6 py-4 font-medium text-zinc-400 text-xs uppercase tracking-wider">
                  Trace ID
                </th>
                <th className="px-6 py-4 font-medium text-zinc-400 text-xs uppercase tracking-wider">
                  Intent
                </th>
                <th className="px-6 py-4 font-medium text-zinc-400 text-xs uppercase tracking-wider">
                  Risk
                </th>
                <th className="px-6 py-4 font-medium text-zinc-400 text-xs uppercase tracking-wider">
                  Trust Score
                </th>
                <th className="px-6 py-4 font-medium text-zinc-400 text-xs uppercase tracking-wider">
                  Decision
                </th>
                <th className="px-6 py-4 font-medium text-zinc-400 text-xs uppercase tracking-wider">
                  Reason Code
                </th>
                <th className="px-6 py-4 font-medium text-zinc-400 text-xs uppercase tracking-wider">
                  Time
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {traces.map((trace) => (
                <tr
                  key={trace.id}
                  className="hover:bg-zinc-800/20 transition-colors group cursor-pointer"
                >
                  <td className="px-6 py-4 font-mono text-zinc-300">
                    {trace.id}
                  </td>
                  <td className="px-6 py-4 text-zinc-200 font-medium">
                    {trace.intent}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`text-xs font-mono px-2 py-1 rounded border ${
                        trace.risk === "CRITICAL"
                          ? "bg-rose-500/10 text-rose-400 border-rose-500/20"
                          : trace.risk === "HIGH"
                            ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                            : trace.risk === "MEDIUM"
                              ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                              : "bg-zinc-800 text-zinc-400 border-zinc-700"
                      }`}
                    >
                      {trace.risk}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-zinc-300">
                        {trace.trust.toFixed(2)}
                      </span>
                      <div className="w-16 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${trace.trust >= 0.8 ? "bg-emerald-500" : trace.trust >= 0.6 ? "bg-amber-500" : "bg-rose-500"}`}
                          style={{ width: `${trace.trust * 100}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <DecisionBadge decision={trace.decision} />
                  </td>
                  <td className="px-6 py-4 font-mono text-xs text-zinc-500 group-hover:text-zinc-300 transition-colors">
                    {trace.reason}
                  </td>
                  <td className="px-6 py-4 font-mono text-xs text-zinc-500">
                    {trace.time}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

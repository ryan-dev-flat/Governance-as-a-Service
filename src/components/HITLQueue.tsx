import { useState } from "react";
import {
  ShieldAlert,
  Check,
  X,
  Edit3,
  Clock,
  AlertTriangle,
  Database,
  CheckCircle2,
} from "lucide-react";

const pendingTasks = [
  {
    id: "tsk_09A1B",
    actionType: "Delete Database Record",
    riskLevel: "HIGH",
    trustScore: 0.85,
    reasonCode: "high_impact_action",
    timestamp: "14:22:45",
    details:
      "Agent attempting to delete user record for ID: 8492. Policy requires human approval for destructive actions on user data.",
    agent: "DataOps_Agent_v2",
    sla: "15m",
    slaStatus: "warning",
  },
  {
    id: "tsk_09A1C",
    actionType: "Modify Billing Plan",
    riskLevel: "HIGH",
    trustScore: 0.88,
    reasonCode: "high_impact_action",
    timestamp: "14:15:22",
    details:
      'Agent proposing to upgrade org "Acme Corp" to Enterprise plan. Requires financial approval.',
    agent: "Billing_Agent_v1",
    sla: "30m",
    slaStatus: "ok",
  },
  {
    id: "tsk_09A1D",
    actionType: "Execute Shell Command",
    riskLevel: "CRITICAL",
    trustScore: 0.45,
    reasonCode: "low_trust_escalation",
    timestamp: "14:19:55",
    details:
      "Agent trust score dropped below 0.5 threshold during session. Attempting to run `rm -rf /tmp/cache/*`.",
    agent: "SysAdmin_Agent_v3",
    sla: "5m",
    slaStatus: "critical",
  },
];

export default function HITLQueue() {
  const [tasks, setTasks] = useState(pendingTasks);

  const handleAction = (
    id: string,
    action: "approve" | "reject" | "modify",
  ) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-zinc-100">
          HITL Review Queue
        </h2>
        <p className="text-sm text-zinc-400">
          High-impact actions and low-trust escalations requiring human
          intervention.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl p-6 flex flex-col lg:flex-row gap-6 hover:border-zinc-700/50 transition-colors"
          >
            <div className="flex-1 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-lg font-medium text-zinc-100">
                      {task.actionType}
                    </h3>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider border ${
                        task.riskLevel === "CRITICAL"
                          ? "bg-rose-500/10 text-rose-400 border-rose-500/20"
                          : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                      }`}
                    >
                      {task.riskLevel} RISK
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-mono text-zinc-500">
                    <span>ID: {task.id}</span>
                    <span>•</span>
                    <span>Agent: {task.agent}</span>
                    <span>•</span>
                    <span>{task.timestamp}</span>
                  </div>
                </div>
                <div
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-medium border ${
                    task.slaStatus === "critical"
                      ? "bg-rose-500/10 text-rose-400 border-rose-500/20 animate-pulse"
                      : task.slaStatus === "warning"
                        ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                        : "bg-zinc-800 text-zinc-400 border-zinc-700"
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" />
                  SLA: {task.sla}
                </div>
              </div>

              <div className="bg-zinc-950/50 border border-zinc-800/50 rounded-lg p-4 font-mono text-sm text-zinc-300">
                <p className="mb-2 text-zinc-500 text-xs uppercase tracking-wider">
                  Context & Details
                </p>
                {task.details}
              </div>

              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-zinc-500" />
                  <span className="text-zinc-400">Reason:</span>
                  <span className="font-mono text-indigo-400">
                    {task.reasonCode}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Database className="w-4 h-4 text-zinc-500" />
                  <span className="text-zinc-400">Trust Score:</span>
                  <span
                    className={`font-mono ${task.trustScore < 0.6 ? "text-rose-400" : "text-amber-400"}`}
                  >
                    {task.trustScore.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-row lg:flex-col gap-3 justify-end lg:w-48 border-t lg:border-t-0 lg:border-l border-zinc-800/50 pt-4 lg:pt-0 lg:pl-6">
              <button
                onClick={() => handleAction(task.id, "approve")}
                className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-semibold rounded-lg transition-colors"
              >
                <Check className="w-4 h-4" />
                Approve
              </button>
              <button
                onClick={() => handleAction(task.id, "reject")}
                className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 font-medium rounded-lg transition-colors"
              >
                <X className="w-4 h-4" />
                Reject
              </button>
              <button
                onClick={() => handleAction(task.id, "modify")}
                className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700 font-medium rounded-lg transition-colors"
              >
                <Edit3 className="w-4 h-4" />
                Modify
              </button>
            </div>
          </div>
        ))}

        {tasks.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-zinc-500 border border-dashed border-zinc-800 rounded-xl">
            <CheckCircle2 className="w-12 h-12 mb-4 text-zinc-700" />
            <p className="text-lg font-medium text-zinc-400">Queue is empty</p>
            <p className="text-sm">
              All high-impact actions have been reviewed.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

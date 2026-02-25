import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import {
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
  Activity,
} from "lucide-react";

const data = [
  { time: "08:00", allow: 45, warn: 12, block: 3, hitl: 2 },
  { time: "09:00", allow: 52, warn: 15, block: 5, hitl: 4 },
  { time: "10:00", allow: 61, warn: 18, block: 2, hitl: 1 },
  { time: "11:00", allow: 38, warn: 8, block: 1, hitl: 0 },
  { time: "12:00", allow: 42, warn: 10, block: 4, hitl: 3 },
  { time: "13:00", allow: 55, warn: 14, block: 6, hitl: 5 },
  { time: "14:00", allow: 48, warn: 11, block: 2, hitl: 2 },
];

const StatCard = ({ title, value, trend, icon: Icon, colorClass }: any) => (
  <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl p-6 flex flex-col">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-sm font-medium text-zinc-400">{title}</h3>
      <div className={`p-2 rounded-lg ${colorClass}`}>
        <Icon className="w-4 h-4" />
      </div>
    </div>
    <div className="flex items-baseline gap-2">
      <span className="text-3xl font-semibold text-zinc-100">{value}</span>
      <span
        className={`text-xs font-mono ${trend.startsWith("+") ? "text-emerald-400" : "text-rose-400"}`}
      >
        {trend}
      </span>
    </div>
  </div>
);

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Safe Allows"
          value="92.4%"
          trend="+1.2%"
          icon={CheckCircle2}
          colorClass="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
        />
        <StatCard
          title="Policy Blocks"
          value="4.1%"
          trend="-0.5%"
          icon={XCircle}
          colorClass="bg-rose-500/10 text-rose-400 border border-rose-500/20"
        />
        <StatCard
          title="HITL Approvals"
          value="3.5%"
          trend="+0.2%"
          icon={ShieldAlert}
          colorClass="bg-amber-500/10 text-amber-400 border border-amber-500/20"
        />
        <StatCard
          title="Avg Trust Delta"
          value="+0.04"
          trend="+0.01"
          icon={Activity}
          colorClass="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-zinc-900/50 border border-zinc-800/50 rounded-xl p-6">
          <h3 className="text-sm font-medium text-zinc-400 mb-6">
            Gateway Decisions (Last 7 Hours)
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                margin={{ top: 0, right: 0, left: -20, bottom: 0 }}
              >
                <XAxis
                  dataKey="time"
                  stroke="#52525b"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#52525b"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  cursor={{ fill: "#27272a", opacity: 0.4 }}
                  contentStyle={{
                    backgroundColor: "#18181b",
                    border: "1px solid #27272a",
                    borderRadius: "8px",
                  }}
                  itemStyle={{ fontSize: "12px" }}
                  labelStyle={{
                    fontSize: "12px",
                    color: "#a1a1aa",
                    marginBottom: "4px",
                  }}
                />
                <Bar
                  dataKey="allow"
                  stackId="a"
                  fill="#10b981"
                  radius={[0, 0, 4, 4]}
                />
                <Bar dataKey="warn" stackId="a" fill="#f59e0b" />
                <Bar dataKey="hitl" stackId="a" fill="#8b5cf6" />
                <Bar
                  dataKey="block"
                  stackId="a"
                  fill="#f43f5e"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl p-6 flex flex-col">
          <h3 className="text-sm font-medium text-zinc-400 mb-6">
            HITL SLA Metrics
          </h3>
          <div className="space-y-6 flex-1">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-zinc-300">Avg Resolution Time</span>
                <span className="font-mono text-emerald-400">4m 12s</span>
              </div>
              <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-[85%]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-zinc-300">SLA Breaches (24h)</span>
                <span className="font-mono text-amber-400">2</span>
              </div>
              <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 w-[5%]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-zinc-300">Auto-Fail Safe (Timeout)</span>
                <span className="font-mono text-zinc-400">1</span>
              </div>
              <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-zinc-500 w-[2%]" />
              </div>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-zinc-800/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                <ShieldAlert className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-200">
                  3 Pending Reviews
                </p>
                <p className="text-xs text-zinc-500">
                  Requires immediate attention
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import {
  ArrowDown,
  ArrowRight,
  ShieldCheck,
  Server,
  FileText,
  GitBranch,
  ShieldAlert,
  CheckCircle2,
  XCircle,
  Database,
  Activity,
} from "lucide-react";

const Node = ({ title, desc, icon: Icon, colorClass, active = false }: any) => {
  const colorStyles: Record<
    string,
    {
      bg: string;
      border: string;
      shadow: string;
      iconBg: string;
      iconText: string;
    }
  > = {
    indigo: {
      bg: "bg-indigo-500/10",
      border: "border-indigo-500",
      shadow: "shadow-[0_0_20px_rgba(99,102,241,0.2)]",
      iconBg: "bg-indigo-500/20",
      iconText: "text-indigo-400",
    },
    blue: {
      bg: "bg-blue-500/10",
      border: "border-blue-500",
      shadow: "shadow-[0_0_20px_rgba(59,130,246,0.2)]",
      iconBg: "bg-blue-500/20",
      iconText: "text-blue-400",
    },
    emerald: {
      bg: "bg-emerald-500/10",
      border: "border-emerald-500",
      shadow: "shadow-[0_0_20px_rgba(16,185,129,0.2)]",
      iconBg: "bg-emerald-500/20",
      iconText: "text-emerald-400",
    },
    amber: {
      bg: "bg-amber-500/10",
      border: "border-amber-500",
      shadow: "shadow-[0_0_20px_rgba(245,158,11,0.2)]",
      iconBg: "bg-amber-500/20",
      iconText: "text-amber-400",
    },
    rose: {
      bg: "bg-rose-500/10",
      border: "border-rose-500",
      shadow: "shadow-[0_0_20px_rgba(244,63,94,0.2)]",
      iconBg: "bg-rose-500/20",
      iconText: "text-rose-400",
    },
  };

  const styles = colorStyles[colorClass] || colorStyles.indigo;

  return (
    <div
      className={`relative flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-300 ${
        active
          ? `${styles.bg} ${styles.border} ${styles.shadow}`
          : "bg-zinc-900/50 border-zinc-800/50 hover:border-zinc-700"
      } w-64 text-center z-10`}
    >
      <div
        className={`p-3 rounded-lg mb-3 ${active ? `${styles.iconBg} ${styles.iconText}` : "bg-zinc-800 text-zinc-400"}`}
      >
        <Icon className="w-5 h-5" />
      </div>
      <h3
        className={`text-sm font-semibold mb-1 ${active ? "text-zinc-100" : "text-zinc-300"}`}
      >
        {title}
      </h3>
      <p className="text-[10px] font-mono text-zinc-500 leading-tight">
        {desc}
      </p>
    </div>
  );
};

const Edge = ({ active = false, vertical = true, length = "h-8" }) => (
  <div
    className={`flex items-center justify-center ${vertical ? length : "w-8"} relative`}
  >
    <div
      className={`absolute ${vertical ? "w-0.5 h-full" : "h-0.5 w-full"} ${active ? "bg-emerald-500" : "bg-zinc-800"}`}
    />
    {vertical ? (
      <ArrowDown
        className={`w-4 h-4 absolute bottom-0 translate-y-1/2 ${active ? "text-emerald-500" : "text-zinc-800"}`}
      />
    ) : (
      <ArrowRight
        className={`w-4 h-4 absolute right-0 translate-x-1/2 ${active ? "text-emerald-500" : "text-zinc-800"}`}
      />
    )}
  </div>
);

export default function WorkflowVisualizer() {
  return (
    <div className="space-y-6 pb-20">
      <div>
        <h2 className="text-xl font-semibold text-zinc-100">
          Workflow Architecture
        </h2>
        <p className="text-sm text-zinc-400">
          Trust-first agentic workflow with Governed Action Gateway.
        </p>
      </div>

      <div className="flex flex-col items-center justify-start min-h-[800px] pt-8 relative">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#27272a_1px,transparent_1px),linear-gradient(to_bottom,#27272a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

        <Node
          title="Intake & Intent"
          desc="Classify intent/risk → normalized envelope"
          icon={Server}
          colorClass="indigo"
          active
        />
        <Edge active />

        <Node
          title="Role-Based Router"
          desc="Assign planner/drafter/executor lanes"
          icon={GitBranch}
          colorClass="indigo"
          active
        />
        <Edge active />

        <div className="flex gap-8">
          <div className="flex flex-col items-center">
            <Node
              title="Planner"
              desc="Step graph with side-effect markers"
              icon={FileText}
              colorClass="blue"
              active
            />
            <Edge active />
            <Node
              title="Retriever"
              desc="Bounded retrieval + provenance"
              icon={Database}
              colorClass="blue"
              active
            />
            <Edge active />
            <Node
              title="Draft Generator"
              desc="Draft artifact or action proposal"
              icon={FileText}
              colorClass="blue"
              active
            />
          </div>
        </div>

        <Edge active length="h-12" />

        {/* The Gateway - Core Component */}
        <div className="relative">
          <div className="absolute -inset-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/20 animate-pulse" />
          <Node
            title="Governed Action Gateway"
            desc="Policy Evaluation + Trust Check"
            icon={ShieldCheck}
            colorClass="emerald"
            active
          />
        </div>

        {/* Branching from Gateway */}
        <div className="relative w-full max-w-4xl mt-12 h-64">
          {/* Horizontal connecting line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-0.5 bg-zinc-800" />

          {/* Allow Path */}
          <div className="absolute left-[calc(50%-300px)] top-0 flex flex-col items-center -translate-x-1/2">
            <div className="w-0.5 h-8 bg-zinc-800 relative">
              <ArrowDown className="w-4 h-4 absolute bottom-0 translate-y-1/2 text-zinc-800 -translate-x-[7px]" />
            </div>
            <div className="mt-4">
              <Node
                title="Executor"
                desc="Allowed action → bounded side effect"
                icon={CheckCircle2}
                colorClass="emerald"
              />
            </div>
          </div>

          {/* HITL Path */}
          <div className="absolute left-1/2 top-0 flex flex-col items-center -translate-x-1/2">
            <div className="w-0.5 h-8 bg-zinc-800 relative">
              <ArrowDown className="w-4 h-4 absolute bottom-0 translate-y-1/2 text-zinc-800 -translate-x-[7px]" />
            </div>
            <div className="mt-4">
              <Node
                title="HITL Review Queue"
                desc="Held/high-risk decisions"
                icon={ShieldAlert}
                colorClass="amber"
              />
            </div>
            <div className="w-0.5 h-8 bg-zinc-800 relative mt-2">
              <ArrowDown className="w-4 h-4 absolute bottom-0 translate-y-1/2 text-zinc-800 -translate-x-[7px]" />
            </div>
            <div className="mt-4 text-[10px] font-mono text-zinc-500 border border-zinc-800 rounded px-2 py-1 bg-zinc-900">
              If Approved → Executor
            </div>
          </div>

          {/* Block Path */}
          <div className="absolute right-[calc(50%-300px)] top-0 flex flex-col items-center translate-x-1/2">
            <div className="w-0.5 h-8 bg-zinc-800 relative">
              <ArrowDown className="w-4 h-4 absolute bottom-0 translate-y-1/2 text-zinc-800 -translate-x-[7px]" />
            </div>
            <div className="mt-4">
              <Node
                title="Fallback / No-Op"
                desc="Tools-off or template mode"
                icon={XCircle}
                colorClass="rose"
              />
            </div>
          </div>
        </div>

        {/* Bottom Logging Layer */}
        <div className="flex gap-8 mt-8">
          <Node
            title="Decision & Evidence Logger"
            desc="Audit record with policy matches"
            icon={Database}
            colorClass="indigo"
          />
          <Node
            title="Trust Attestation"
            desc="Signed trust signals"
            icon={ShieldCheck}
            colorClass="indigo"
          />
          <Node
            title="Telemetry & Evals"
            desc="Metrics, traces, dashboards"
            icon={Activity}
            colorClass="indigo"
          />
        </div>
      </div>
    </div>
  );
}

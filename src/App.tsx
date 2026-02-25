import { useState } from "react";
import {
  Activity,
  ShieldAlert,
  GitMerge,
  Database,
  Settings,
  LayoutDashboard,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
} from "lucide-react";
import Dashboard from "./components/Dashboard";
import LiveTraces from "./components/LiveTraces";
import HITLQueue from "./components/HITLQueue";
import WorkflowVisualizer from "./components/WorkflowVisualizer";
import TrustRegistry from "./components/TrustRegistry";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const navItems = [
    { id: "dashboard", label: "Overview", icon: LayoutDashboard },
    { id: "workflow", label: "Workflow Builder", icon: GitMerge },
    { id: "traces", label: "Live Traces", icon: Activity },
    { id: "hitl", label: "HITL Queue", icon: ShieldAlert, badge: 3 },
    { id: "trust", label: "Trust Registry", icon: Database },
    { id: "policies", label: "Policies", icon: Settings },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard />;
      case "workflow":
        return <WorkflowVisualizer />;
      case "traces":
        return <LiveTraces />;
      case "hitl":
        return <HITLQueue />;
      case "trust":
        return <TrustRegistry />;
      default:
        return (
          <div className="flex items-center justify-center h-full text-zinc-500 font-mono text-sm">
            Module "{activeTab}" under construction.
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-50 font-sans overflow-hidden selection:bg-emerald-500/30">
      {/* Sidebar */}
      <aside className="w-64 border-r border-zinc-800/50 bg-zinc-900/50 flex flex-col">
        <div className="p-6 border-b border-zinc-800/50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              <ShieldAlert className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <h1 className="font-semibold text-sm tracking-tight text-zinc-100">
                GaaS Studio
              </h1>
              <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                Governed Action Gateway
              </p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-md text-sm transition-all duration-200 ${
                  isActive
                    ? "bg-zinc-800/80 text-zinc-100 shadow-sm border border-zinc-700/50"
                    : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/30 border border-transparent"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 ${isActive ? "text-emerald-400" : "text-zinc-500"}`}
                  />
                  <span className="font-medium">{item.label}</span>
                </div>
                {item.badge && (
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-zinc-800/50">
          <div className="flex items-center gap-3 px-3 py-2 rounded-md bg-zinc-900 border border-zinc-800">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-mono text-zinc-400">
              System Online
            </span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden flex flex-col bg-zinc-950">
        <header className="h-16 border-b border-zinc-800/50 flex items-center justify-between px-8 bg-zinc-900/20 backdrop-blur-sm">
          <h2 className="text-lg font-medium text-zinc-100">
            {navItems.find((i) => i.id === activeTab)?.label}
          </h2>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2 text-zinc-400">
              <span className="font-mono text-xs">ENV:</span>
              <span className="px-2 py-1 rounded bg-zinc-800 text-zinc-300 font-mono text-xs border border-zinc-700">
                PRODUCTION
              </span>
            </div>
            <div className="h-4 w-px bg-zinc-800" />
            <div className="flex items-center gap-2 text-zinc-400">
              <span className="font-mono text-xs">TRUST_MODE:</span>
              <span className="px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 font-mono text-xs border border-emerald-500/20">
                STRICT
              </span>
            </div>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-8">{renderContent()}</div>
      </main>
    </div>
  );
}

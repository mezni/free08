import {
  Activity,
  Bot,
  GitBranch,
  ShieldCheck,
} from "lucide-react";

const metrics = [
  {
    label: "Registered Agents",
    value: "12",
    description: "Available in the platform",
    icon: Bot,
  },
  {
    label: "Active Workflows",
    value: "4",
    description: "Configured workflows",
    icon: GitBranch,
  },
  {
    label: "Executions Today",
    value: "28",
    description: "Across all workflows",
    icon: Activity,
  },
  {
    label: "Pending Approvals",
    value: "3",
    description: "Require human review",
    icon: ShieldCheck,
  },
];

export function OverviewPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <section>
        <p className="text-sm text-indigo-400">Workspace</p>
        <h1 className="mt-2 text-3xl font-semibold text-white">
          Overview
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          Monitor your agents, workflows and platform activity.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <div
              key={metric.label}
              className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-zinc-400">
                  {metric.label}
                </span>
                <Icon size={19} className="text-indigo-400" />
              </div>

              <div className="mt-5 text-3xl font-semibold text-white">
                {metric.value}
              </div>

              <p className="mt-2 text-xs text-zinc-500">
                {metric.description}
              </p>
            </div>
          );
        })}
      </section>

      <section className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6">
        <h2 className="text-lg font-semibold text-white">
          Recent Activity
        </h2>

        <p className="mt-2 text-sm text-zinc-400">
          Execution activity will appear here once the execution
          monitoring service is integrated.
        </p>

        <div className="mt-6 rounded-lg border border-dashed border-zinc-700 p-10 text-center">
          <Activity className="mx-auto text-zinc-500" size={28} />
          <p className="mt-3 text-sm text-zinc-400">
            No execution activity available.
          </p>
        </div>
      </section>
    </div>
  );
}

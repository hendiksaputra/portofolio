"use client";

import {
  BarChart3,
  FileText,
  GitBranch,
  Users,
  type LucideIcon,
} from "lucide-react";

export type ProjectCoverType = "document" | "invoice" | "hr" | "automation";

interface ProjectCoverProps {
  type: ProjectCoverType;
  title: string;
}

const coverConfig: Record<
  ProjectCoverType,
  {
    gradient: string;
    glow: string;
    icon: LucideIcon;
    accent: string;
  }
> = {
  document: {
    gradient: "from-blue-600 via-blue-500 to-cyan-400",
    glow: "bg-blue-500/30",
    icon: FileText,
    accent: "#3b82f6",
  },
  invoice: {
    gradient: "from-emerald-600 via-green-500 to-teal-400",
    glow: "bg-emerald-500/30",
    icon: BarChart3,
    accent: "#10b981",
  },
  hr: {
    gradient: "from-violet-600 via-purple-500 to-fuchsia-400",
    glow: "bg-violet-500/30",
    icon: Users,
    accent: "#8b5cf6",
  },
  automation: {
    gradient: "from-amber-600 via-orange-500 to-yellow-400",
    glow: "bg-amber-500/30",
    icon: GitBranch,
    accent: "#f59e0b",
  },
};

function MockBrowser({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-[88%] overflow-hidden rounded-lg border border-white/10 bg-[#0d1117] shadow-2xl shadow-black/40">
      <div className="flex items-center gap-1.5 border-b border-white/5 bg-[#161b22] px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
        <div className="ml-2 h-4 flex-1 rounded bg-white/5" />
      </div>
      <div className="p-3">{children}</div>
    </div>
  );
}

function DocumentMock() {
  return (
    <MockBrowser>
      <div className="mb-2 flex items-center justify-between">
        <div className="h-2 w-16 rounded bg-blue-500/60" />
        <div className="flex gap-1">
          <div className="h-4 w-4 rounded bg-white/10" />
          <div className="h-4 w-4 rounded bg-white/10" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className={`rounded-md border border-white/5 p-2 ${
              i === 3 ? "border-blue-500/40 bg-blue-500/10" : "bg-white/5"
            }`}
          >
            <div className="mb-1.5 h-6 w-6 rounded bg-white/10" />
            <div className="h-1.5 w-full rounded bg-white/10" />
            <div className="mt-1 h-1.5 w-2/3 rounded bg-white/5" />
          </div>
        ))}
      </div>
      <div className="mt-2 space-y-1.5">
        <div className="flex items-center gap-2 rounded bg-white/5 px-2 py-1.5">
          <div className="h-1.5 w-1.5 rounded-full bg-green-400" />
          <div className="h-1.5 flex-1 rounded bg-white/10" />
        </div>
        <div className="flex items-center gap-2 rounded bg-white/5 px-2 py-1.5">
          <div className="h-1.5 w-1.5 rounded-full bg-yellow-400" />
          <div className="h-1.5 flex-1 rounded bg-white/10" />
        </div>
      </div>
    </MockBrowser>
  );
}

function InvoiceMock() {
  return (
    <MockBrowser>
      <div className="mb-2 flex gap-2">
        <div className="flex-1 rounded-md bg-emerald-500/20 p-2">
          <div className="h-1.5 w-8 rounded bg-emerald-400/60" />
          <div className="mt-1 h-3 w-12 rounded bg-white/20" />
        </div>
        <div className="flex-1 rounded-md bg-white/5 p-2">
          <div className="h-1.5 w-8 rounded bg-white/20" />
          <div className="mt-1 h-3 w-10 rounded bg-white/10" />
        </div>
        <div className="flex-1 rounded-md bg-white/5 p-2">
          <div className="h-1.5 w-8 rounded bg-white/20" />
          <div className="mt-1 h-3 w-10 rounded bg-white/10" />
        </div>
      </div>
      <div className="flex h-16 items-end gap-1.5 rounded-md bg-white/5 p-2">
        {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t bg-gradient-to-t from-emerald-600 to-emerald-400"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between rounded bg-white/5 px-2 py-1.5">
        <div className="h-1.5 w-20 rounded bg-white/10" />
        <div className="h-4 w-14 rounded bg-emerald-500/40" />
      </div>
    </MockBrowser>
  );
}

function HrMock() {
  return (
    <MockBrowser>
      <div className="flex gap-2">
        <div className="w-1/3 space-y-2">
          <div className="flex flex-col items-center rounded-md bg-white/5 p-2">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-violet-400 to-purple-600" />
            <div className="mt-1 h-1.5 w-10 rounded bg-white/10" />
          </div>
          <div className="h-1.5 w-full rounded bg-white/10" />
          <div className="h-1.5 w-3/4 rounded bg-white/5" />
        </div>
        <div className="flex-1 space-y-2">
          <div className="rounded-md bg-white/5 p-2">
            <svg viewBox="0 0 100 30" className="h-8 w-full">
              <polyline
                points="0,25 15,20 30,22 45,12 60,15 75,8 90,10 100,5"
                fill="none"
                stroke="#8b5cf6"
                strokeWidth="2"
              />
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <div className="rounded bg-violet-500/20 p-1.5">
              <div className="h-1.5 w-6 rounded bg-violet-400/60" />
              <div className="mt-1 h-2 w-8 rounded bg-white/20" />
            </div>
            <div className="rounded bg-white/5 p-1.5">
              <div className="h-1.5 w-6 rounded bg-white/20" />
              <div className="mt-1 h-2 w-8 rounded bg-white/10" />
            </div>
          </div>
        </div>
      </div>
    </MockBrowser>
  );
}

function AutomationMock() {
  return (
    <MockBrowser>
      <div className="flex items-center justify-between px-2">
        {["Input", "Process", "Output"].map((label, i) => (
          <div key={label} className="flex flex-col items-center gap-1">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${
                i === 1
                  ? "border-amber-400 bg-amber-500/20"
                  : "border-white/20 bg-white/5"
              }`}
            >
              <div className="h-3 w-3 rounded-full bg-amber-400/80" />
            </div>
            <span className="text-[8px] text-white/40">{label}</span>
          </div>
        ))}
      </div>
      <div className="relative my-1 flex justify-center">
        <div className="h-px w-3/4 bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <div className="rounded bg-amber-500/10 p-1.5">
          <div className="h-1.5 w-full rounded bg-amber-400/40" />
          <div className="mt-1 h-1.5 w-2/3 rounded bg-white/10" />
        </div>
        <div className="rounded bg-white/5 p-1.5">
          <div className="h-1.5 w-full rounded bg-white/10" />
          <div className="mt-1 h-1.5 w-2/3 rounded bg-white/5" />
        </div>
      </div>
    </MockBrowser>
  );
}

const mockComponents: Record<ProjectCoverType, () => React.ReactNode> = {
  document: DocumentMock,
  invoice: InvoiceMock,
  hr: HrMock,
  automation: AutomationMock,
};

export function ProjectCover({ type, title }: ProjectCoverProps) {
  const config = coverConfig[type];
  const Icon = config.icon;
  const MockComponent = mockComponents[type];

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      <div
        className={`absolute inset-0 bg-gradient-to-br ${config.gradient} opacity-90`}
      />
      <div
        className={`absolute -top-10 -right-10 h-40 w-40 rounded-full ${config.glow} blur-3xl`}
      />
      <div
        className={`absolute -bottom-10 -left-10 h-32 w-32 rounded-full ${config.glow} blur-2xl`}
      />

      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle, white 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="relative z-10 w-full px-4 py-6 transition-transform duration-500 group-hover:scale-[1.03]">
        <MockComponent />
      </div>

      <div className="absolute right-4 bottom-4 z-10 rounded-xl border border-white/20 bg-black/20 p-2.5 backdrop-blur-sm">
        <Icon size={20} className="text-white/90" />
      </div>

      <span className="sr-only">{title}</span>
    </div>
  );
}

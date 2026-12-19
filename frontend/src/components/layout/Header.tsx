import { Bell, Search } from "lucide-react";

export function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-zinc-800 bg-zinc-950 px-6">
      <div className="flex items-center gap-3 text-sm text-zinc-400">
        <span>Platform</span>
        <span className="text-zinc-700">/</span>
        <span className="text-white">Workspace</span>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label="Search"
          className="text-zinc-400 transition-colors hover:text-white"
        >
          <Search size={19} />
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className="text-zinc-400 transition-colors hover:text-white"
        >
          <Bell size={19} />
        </button>

        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-sm font-medium text-white">
          U
        </div>
      </div>
    </header>
  );
}

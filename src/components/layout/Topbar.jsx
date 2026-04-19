import { Bell, Moon, Sun, Menu } from "lucide-react";

export default function Topbar({ darkMode, setDarkMode, setMobileOpen }) {
  return (
    <div className="mb-6 flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-800">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMobileOpen(true)}
          className="rounded-xl border p-2 text-slate-700 dark:border-slate-600 dark:text-white lg:hidden"
        >
          <Menu size={18} />
        </button>

        <div>
          <p className="text-sm text-slate-500 dark:text-slate-300">Welcome back</p>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
            Learning Command Center
          </h2>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="rounded-xl border p-2 text-slate-700 dark:border-slate-600 dark:text-white">
          <Bell size={18} />
        </button>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="rounded-xl border p-2 text-slate-700 dark:border-slate-600 dark:text-white"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </div>
  );
}
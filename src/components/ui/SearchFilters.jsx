import { Search, Filter } from "lucide-react";

const categories = [
  "All",
  "Web Development",
  "Design",
  "Analytics",
  "Security",
  "Productivity",
];

const levels = ["All", "Beginner", "Intermediate", "Advanced"];

export default function SearchFilters({
  query,
  setQuery,
  selectedCategory,
  setSelectedCategory,
  selectedLevel,
  setSelectedLevel,
}) {
  return (
    <div className="rounded-3xl bg-white p-4 shadow-sm dark:bg-slate-800">
      <div className="grid gap-3 lg:grid-cols-[1.4fr,1fr,1fr]">
        <div className="relative">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search course, trainer, or keyword"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none focus:border-cyan-400 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
          />
        </div>

        <div className="relative">
          <Filter
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            size={18}
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none focus:border-cyan-400 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
          >
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>

        <select
          value={selectedLevel}
          onChange={(e) => setSelectedLevel(e.target.value)}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-cyan-400 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
        >
          {levels.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
export default function ChartCard({ title, children }) {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-800">
      <div className="mb-4">
        <p className="text-sm text-slate-500 dark:text-slate-300">Analytics</p>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
          {title}
        </h3>
      </div>
      <div className="h-72">{children}</div>
    </div>
  );
}
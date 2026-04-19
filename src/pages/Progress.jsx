import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import progressData from "../data/progressData";
import ChartCard from "../components/ui/ChartCard";

export default function Progress() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Courses Completed", value: 7 },
          { label: "Certificates Earned", value: 4 },
          { label: "Assignments Submitted", value: 13 },
          { label: "Current Streak", value: "11 Days" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-3xl bg-white p-5 shadow-sm dark:bg-slate-800"
          >
            <p className="text-sm text-slate-500 dark:text-slate-300">
              {item.label}
            </p>
            <h3 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
              {item.value}
            </h3>
          </div>
        ))}
      </div>

      <ChartCard title="Completed modules by month">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={progressData}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="completed" radius={[10, 10, 0, 0]} fill="#2563eb" />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <div className="rounded-3xl bg-white p-6 shadow-sm dark:bg-slate-800">
        <p className="text-sm text-slate-500 dark:text-slate-300">Milestones</p>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
          Upcoming goals
        </h3>

        <div className="mt-5 space-y-4">
          {[
            { title: "Complete React Performance module", progress: 66 },
            { title: "Finish accessibility checklist", progress: 85 },
            { title: "Prepare assessment screenshots", progress: 48 },
          ].map((goal) => (
            <div
              key={goal.title}
              className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900"
            >
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-medium text-slate-800 dark:text-white">
                  {goal.title}
                </span>
                <span className="text-slate-500 dark:text-slate-300">
                  {goal.progress}%
                </span>
              </div>

              <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-700">
                <div
                  className="h-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600"
                  style={{ width: `${goal.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
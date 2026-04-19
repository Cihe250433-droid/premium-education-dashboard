export default function Profile() {
  return (
    <div className="grid gap-6 xl:grid-cols-[0.9fr,1.1fr]">
      <div className="rounded-[32px] bg-white p-6 shadow-sm dark:bg-slate-800">
        <div className="mx-auto h-28 w-28 rounded-[28px] bg-gradient-to-br from-cyan-500 to-blue-600" />
        <h2 className="mt-4 text-center text-2xl font-bold text-slate-900 dark:text-white">
          Sajan Chhetri
        </h2>
        <p className="text-center text-slate-500 dark:text-slate-300">
          Master of IT Student
        </p>

        <div className="mt-6 grid grid-cols-2 gap-4">
          {[
            ["Courses", "12"],
            ["Certificates", "4"],
            ["Hours", "148"],
            ["Rank", "Top 8%"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-2xl bg-slate-50 p-4 text-center dark:bg-slate-900"
            >
              <p className="text-sm text-slate-500 dark:text-slate-300">
                {label}
              </p>
              <p className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                {value}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-[32px] bg-white p-6 shadow-sm dark:bg-slate-800">
        <p className="text-sm text-slate-500 dark:text-slate-300">
          Personal overview
        </p>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
          Profile highlights
        </h3>

        <div className="mt-6 space-y-4">
          {[
            "Focused on modern frontend development and industry-ready UI architecture.",
            "Strong interest in dashboards, clean layouts, data interaction, and scalable components.",
            "Working toward a polished assessment submission with screenshots, README, and reflection.",
          ].map((item) => (
            <div
              key={item}
              className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900"
            >
              <p className="text-slate-700 dark:text-slate-200">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
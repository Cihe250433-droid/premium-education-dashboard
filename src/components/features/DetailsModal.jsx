import { X, CheckCircle2 } from "lucide-react";

export default function DetailsModal({ course, onClose }) {
  if (!course) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-auto rounded-[32px] bg-white p-6 shadow-2xl dark:bg-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-cyan-600 dark:text-cyan-400">
              {course.category}
            </p>
            <h2 className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">
              {course.title}
            </h2>
            <p className="mt-2 text-slate-500 dark:text-slate-300">
              Instructor: {course.trainer}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-2xl border border-slate-200 p-2 dark:border-slate-600 dark:text-white"
          >
            <X size={18} />
          </button>
        </div>

        <img
          src={course.image}
          alt={course.title}
          className="h-72 w-full rounded-[28px] object-cover"
        />

        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {[
            { label: "Duration", value: course.duration },
            { label: "Level", value: course.level },
            { label: "Lessons", value: course.lessons },
            { label: "Students", value: course.students },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900"
            >
              <p className="text-xs text-slate-500 dark:text-slate-300">
                {item.label}
              </p>
              <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-[1.2fr,0.8fr]">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
              About this course
            </h3>
            <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
              This learning module is designed to give students a project-ready
              experience with polished UI, meaningful interactions, and progress
              tracking. It is ideal for assessment work that needs strong frontend
              design, reusable components, and modern user experience patterns.
            </p>

            <div className="mt-5 space-y-3">
              {[
                "Responsive and accessible layouts",
                "Interactive cards, modal views, and filtering",
                "Progress-driven dashboard patterns",
                "Cleaner visual hierarchy and spacing",
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-3 text-slate-700 dark:text-slate-200"
                >
                  <CheckCircle2 size={18} className="text-cyan-500" />
                  {point}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] bg-gradient-to-br from-slate-950 to-slate-800 p-5 text-white">
            <p className="text-sm text-slate-300">Next lesson</p>
            <h4 className="mt-2 text-xl font-semibold">{course.nextLesson}</h4>

            <div className="mt-5 h-3 rounded-full bg-white/10">
              <div
                className="h-3 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                style={{ width: `${course.progress}%` }}
              />
            </div>

            <p className="mt-2 text-sm text-slate-300">
              You have completed {course.progress}% of this course.
            </p>

            <button
              type="button"
              className="mt-6 w-full rounded-2xl bg-white px-4 py-3 font-semibold text-slate-900"
            >
              Continue Learning
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
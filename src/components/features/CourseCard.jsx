import { PlayCircle, Star } from "lucide-react";

export default function CourseCard({ course, onOpen }) {
  return (
    <div className="overflow-hidden rounded-[28px] bg-white shadow-sm transition hover:-translate-y-1 dark:bg-slate-800">
      <div className="relative h-52 overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />

        <div className="absolute left-4 top-4 flex gap-2">
          <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-900">
            {course.category}
          </span>

          {course.featured && (
            <span className="rounded-full bg-cyan-400/90 px-3 py-1 text-xs font-semibold text-slate-950">
              Featured
            </span>
          )}
        </div>

        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-xl font-bold text-white">{course.title}</h3>
          <p className="mt-1 text-sm text-slate-200">{course.trainer}</p>
        </div>
      </div>

      <div className="p-5">
        <div className="grid grid-cols-3 gap-3 text-sm text-slate-500 dark:text-slate-300">
          <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-900">
            <p className="text-xs">Duration</p>
            <p className="mt-1 font-semibold text-slate-900 dark:text-white">
              {course.duration}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-900">
            <p className="text-xs">Level</p>
            <p className="mt-1 font-semibold text-slate-900 dark:text-white">
              {course.level}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-900">
            <p className="text-xs">Rating</p>
            <p className="mt-1 flex items-center gap-1 font-semibold text-slate-900 dark:text-white">
              <Star size={14} className="fill-current" /> {course.rating}
            </p>
          </div>
        </div>

        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-slate-500 dark:text-slate-300">
              Course progress
            </span>
            <span className="font-semibold text-slate-900 dark:text-white">
              {course.progress}%
            </span>
          </div>

          <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-700">
            <div
              className="h-3 rounded-full bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600"
              style={{ width: `${course.progress}%` }}
            />
          </div>
        </div>

        <p className="mt-4 text-sm text-slate-500 dark:text-slate-300">
          Next up:{" "}
          <span className="font-medium text-slate-800 dark:text-white">
            {course.nextLesson}
          </span>
        </p>

        <div className="mt-5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-300">
            <PlayCircle size={16} /> {course.lessons} lessons
          </div>

          <button
            type="button"
            onClick={() => onOpen(course)}
            className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white dark:bg-white dark:text-slate-900"
          >
            View details
          </button>
        </div>
      </div>
    </div>
  );
}
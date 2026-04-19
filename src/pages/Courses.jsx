import { useEffect, useMemo, useState } from "react";
import SearchFilters from "../components/ui/SearchFilters";
import CourseCard from "../components/features/CourseCard";
import DetailsModal from "../components/features/DetailsModal";
import courseSeed from "../data/courses";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [selectedCourse, setSelectedCourse] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        setCourses(courseSeed);
        setLoading(false);
      } catch {
        setError(true);
        setLoading(false);
      }
    }, 900);

    return () => clearTimeout(timer);
  }, []);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchQuery = [
        course.title,
        course.trainer,
        course.category,
        course.level,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase());

      const matchCategory =
        selectedCategory === "All" || course.category === selectedCategory;

      const matchLevel =
        selectedLevel === "All" || course.level === selectedLevel;

      return matchQuery && matchCategory && matchLevel;
    });
  }, [courses, query, selectedCategory, selectedLevel]);

  return (
    <div className="space-y-6">
      <SearchFilters
        query={query}
        setQuery={setQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedLevel={selectedLevel}
        setSelectedLevel={setSelectedLevel}
      />

      {loading && (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {[...Array(3)].map((_, index) => (
            <div
              key={index}
              className="animate-pulse rounded-[28px] bg-white p-4 shadow-sm dark:bg-slate-800"
            >
              <div className="h-48 rounded-3xl bg-slate-200 dark:bg-slate-700" />
              <div className="mt-4 h-5 w-3/4 rounded bg-slate-200 dark:bg-slate-700" />
              <div className="mt-3 h-4 w-1/2 rounded bg-slate-200 dark:bg-slate-700" />
            </div>
          ))}
        </div>
      )}

      {error && (
        <div className="rounded-3xl border border-rose-200 bg-rose-50 p-6 text-rose-700 dark:border-rose-700 dark:bg-rose-900/30 dark:text-rose-300">
          Failed to load courses.
        </div>
      )}

      {!loading && !error && filteredCourses.length === 0 && (
        <div className="rounded-3xl bg-white p-8 text-center shadow-sm dark:bg-slate-800">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
            No matching courses found
          </h3>
          <p className="mt-2 text-slate-500 dark:text-slate-300">
            Try changing search keywords or filters.
          </p>
        </div>
      )}

      {!loading && !error && filteredCourses.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onOpen={setSelectedCourse}
            />
          ))}
        </div>
      )}

      <DetailsModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
      />
    </div>
  );
}
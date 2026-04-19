import { BookOpen, Clock3, Award, Calendar } from "lucide-react";
import { useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import courses from "../data/courses";
import weeklyData from "../data/weeklyData";
import CourseCard from "../components/features/CourseCard";
import DetailsModal from "../components/features/DetailsModal";
import EnrolForm from "../components/features/EnrolForm";
import ChartCard from "../components/ui/ChartCard";

export default function Dashboard() {
  const [selectedCourse, setSelectedCourse] = useState(null);

  return (
    <div className="space-y-6">
      
      {/* Hero Section */}
      <div className="rounded-3xl bg-gradient-to-r from-cyan-500 to-blue-600 p-8 text-white shadow-lg">
        <h1 className="text-4xl font-bold">Premium Education Dashboard</h1>
        <p className="mt-3 text-lg text-cyan-100">
          Track courses, monitor progress, and manage your learning journey.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        
        <div className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-300">
                Active Courses
              </p>
              <h3 className="mt-2 text-3xl font-bold text-slate-800 dark:text-white">
                06
              </h3>
            </div>
            <BookOpen className="text-cyan-600" />
          </div>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-300">
                Completed
              </p>
              <h3 className="mt-2 text-3xl font-bold text-slate-800 dark:text-white">
                12
              </h3>
            </div>
            <Award className="text-cyan-600" />
          </div>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-300">
                Certificates
              </p>
              <h3 className="mt-2 text-3xl font-bold text-slate-800 dark:text-white">
                04
              </h3>
            </div>
            <Calendar className="text-cyan-600" />
          </div>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-300">
                Study Hours
              </p>
              <h3 className="mt-2 text-3xl font-bold text-slate-800 dark:text-white">
                18h
              </h3>
            </div>
            <Clock3 className="text-cyan-600" />
          </div>
        </div>
      </div>

      {/* Chart + Form */}
      <div className="grid gap-6 xl:grid-cols-[1.2fr,0.8fr]">
        
        <ChartCard title="Weekly learning activity">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={weeklyData}>
              <defs>
                <linearGradient id="hoursFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.55} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.02} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />

              <Area
                type="monotone"
                dataKey="hours"
                stroke="#06b6d4"
                fill="url(#hoursFill)"
                strokeWidth={3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <EnrolForm />
      </div>

      {/* Featured Courses */}
      <div>
        <div className="mb-4">
          <p className="text-sm text-slate-500 dark:text-slate-300">
            Recommended
          </p>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            Featured Courses
          </h3>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {courses.slice(0, 3).map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onOpen={setSelectedCourse}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      <DetailsModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
      />
    </div>
  );
}
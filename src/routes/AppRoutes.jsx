import { Routes, Route } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import Courses from "../pages/Courses";
import Progress from "../pages/Progress";
import Profile from "../pages/Profile";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/progress" element={<Progress />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
}
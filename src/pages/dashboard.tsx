import AnalyticsChart from "../components/analyticschart";
import Header from "../components/header";
import Progress from "../components/progress";
import Projects from "../components/projects";
import Reminders from "../components/reminder";
import Sidebar from "../components/sidebar";
import StatsCards from "../components/status";
import Team from "../components/team";
import TimeTracker from "../components/timetracker";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 p-8 space-y-6">
        <Header />

        <div className="mb-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>

            <div className="flex gap-3">
              <button
                className="px-4 py-2 rounded-lg text-white font-bold
          bg-gradient-to-b from-green-900 to-green-700
          hover:from-green-950 hover:to-green-900
          transition shadow cursor-pointer"
              >
                + Add Project
              </button>

              <button className="px-4 cursor-pointer py-2 border border-green-600 text-green-700 rounded-lg font-medium hover:bg-green-50 transition">
                Import Data
              </button>
            </div>
          </div>

          <p className="text-gray-500 text-sm mt-2">
            Manage your projects, track progress and monitor team performance
            from here.
          </p>
        </div>

        <StatsCards />

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          <div className="xl:col-span-2">
            <AnalyticsChart />
          </div>

          <Reminders />

          <Projects />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          <div className="xl:col-span-2">
            <Team />
          </div>

          <Progress />

          <TimeTracker />
        </div>
      </div>
    </div>
  );
}

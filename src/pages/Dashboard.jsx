import Calendar from "../components/Calendar";
import AttendanceOverview from "../components/AttendanceOverview";
import UpcomingActivities from "../components/UpcomingActivities";
import CellgroupOverview from "../components/CellgroupOverview";
import RecentActivities from "../components/RecentActivities";

function Dashboard() {
  return (
    <main className="min-h-dvh w-full bg-cream px-2 pt-12">
      <div className="mt-6 pb-8">
        <div className="mt-6">
          <UpcomingActivities />
          <RecentActivities
            label="Today December 24, 2026"
          />
        </div>
        
        <AttendanceOverview />
        <CellgroupOverview />

        <Calendar />
      </div>
    </main>
  );
}

export default Dashboard;

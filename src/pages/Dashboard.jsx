import { dashboard } from "../data/summaryCards";
import OverallStats from "../components/OverallStats";
import Calendar from "../components/Calendar";
import AttendanceOverview from "../components/AttendanceOverview";
import UpcomingActivities from "../components/UpcomingActivities";
import CellgroupOverview from "../components/CellgroupOverview";
function Dashboard() {
  return (
    <main className="min-h-dvh w-full bg-cream px-2 pt-12">
      <div className="mt-6 pb-8">
        <h2 className="mb-2 text-lg font-semibold text-slate-700 font-manrope">
          Overall Statistics
        </h2>
        <div className="grid gap-1.5 md:grid-cols-2">
          {dashboard.map((item) => (
            <OverallStats
              key={item.id}
              Icon={item.Icon}
              title={item.title}
              subtitle={item.latestDate}
              value={item.total.value}
            />
          ))}
        </div>

        <AttendanceOverview />
        <CellgroupOverview />

        <div className="mt-6">
          <UpcomingActivities />
        </div>

        <Calendar />
      </div>
    </main>
  );
}

export default Dashboard;

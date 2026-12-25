import SectionHeader from "./SectionHeader";
import RecentActivitiesCards from "./RecentActivitiesCards";
import { RECENT_ACTIVITIES } from "../data/recentActivities";

function RecentActivities({ label }) {
  return (
    <section className="flex flex-col justify-center rounded-xl shadow-sm bg-cards-background px-3 py-2.5 mt-5">
      <SectionHeader
        title="Recent Activites"
        subtitle="Overview of recent activities and system event."
      />

      <span className="text-xs text-slate-500 font-manrope font-semibold mt-2">
        {label}
      </span>
      
      <div>
        {RECENT_ACTIVITIES.map((activity) => {
          <RecentActivitiesCards key={activity.id} {...activity} />;
        })}
      </div>
    </section>
  );
}
export default RecentActivities;

import UpcomingActivitiesAction from "./UpcomingActivitiesAction";
import UpcomingActivitiesCards from "./UpcomingActivitiesCards";
import { upcomingActivities } from "../data/upcomingActivities";
import SectionHeader from "./SectionHeader";

function UpcomingActivities() {
  return (
    <section className="flex flex-col justify-center rounded-xl shadow-sm bg-cards-background px-3 py-2.5 mt-5">
      <div className="flex flex-col gap-2.5">
        <SectionHeader
          title="Upcoming Activities"
          subtitle="Overview of scheduled church activities and event"
        />
        <UpcomingActivitiesAction />
      </div>

      <div className="mt-4 flex flex-col gap-2">
        {upcomingActivities.length > 0 ? (
          upcomingActivities.map((activity) => (
            <UpcomingActivitiesCards key={activity.id} {...activity} />
          ))
        ) : (
          <div className="mx-1.5 rounded-lg border border-border bg-cards-background p-2">
            <div className="flex items-center justify-center px-4 py-3 text-center">
              <p className="font-inter text-sm text-slate-500">
                No upcoming activities yet.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default UpcomingActivities;

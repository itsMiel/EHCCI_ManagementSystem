import UpcomingActivitiesHeader from "./UpcomingActivitiesHeader";
import UpcomingActivitiesCards from "./UpcomingActivitiesCards";
import { upcomingActivities } from "../data/upcomingActivities";

function UpcomingActivities() {
  return (
    <section>
      <UpcomingActivitiesHeader />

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

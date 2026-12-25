import { sidebarIcons } from "../data/sidebarData";
import CategoryBadge from "./CategoryBadge";
import { ACTIVITIES } from "../data/completedActivityData";

const activityIcons = {
  sunday: sidebarIcons.sundayService,
  prayer: sidebarIcons.prayerGathering,
  cell: sidebarIcons.cellGroup,
};

function CompletedActivities() {
  return (
    <div className="mt-5 flex flex-col border-t border-border py-2.5">
      <h2 className="text-md font-semibold text-slate-800 font-manrope">
        Completed Activities
      </h2>

      <div className="mt-2 flex items-center justify-between">
        <span className="text-sm font-medium text-slate-800 font-manrope">
          Nov 28, 2026
        </span>
        <span className="text-xs text-slate-500 font-inter">
          {ACTIVITIES.length}{" "}
          {ACTIVITIES.length === 1 ? "Activity" : "Activities"}
        </span>
      </div>

      {ACTIVITIES.map((activity) => {
        const ActivityIcon = activityIcons[activity.type];

        return (
          <div
            key={activity.id}
            className="mt-3 flex items-center gap-3 rounded-xl border border-border bg-white px-3 py-2.5"
          >
            <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-icon-bg/30">
              <ActivityIcon
                size={24}
                strokeWidth={1.75}
                fill="currentColor"
                className="text-totalCards"
                aria-hidden="true"
              />
            </div>

            <div className="flex flex-col">
              <span className="text-sm font-semibold text-slate-800 font-manrope">
                {activity.name}
              </span>
              <span className="text-sm text-slate-700 font-manrope">
                {activity.time}
              </span>
            </div>

            <div className="ml-auto shrink-0">
              <CategoryBadge category="Completed" className="flex items-center justify-center px-2 py-1"/>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default CompletedActivities;

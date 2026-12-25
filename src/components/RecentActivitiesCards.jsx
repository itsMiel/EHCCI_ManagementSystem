import { sidebarIcons } from "../data/sidebarData";
import { Activity } from "lucide-react";

const activityIcons = {
  administration: sidebarIcons.administration,
  cell: sidebarIcons.cellGroup,
  prayer: sidebarIcons.prayerGathering,
  sunday: sidebarIcons.sundayService,
};

function RecentActivitiesCards({
  category,
  label,
  name,
  description,
  time,
  date,
}) {
  const ActivityIcon = activityIcons[category] ?? Activity;

  return (
    <div className="flex felx-start gap-3 px-3 py-2.5">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-icon-bg/30">
        <ActivityIcon
          size={24}
          strokeWidth={1.75}
          fill="currentColor"
          className="text-totalCards"
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-col justify-start">
        <span className="text-sm font-manrope font-semibold text-slate-800">
          {label}
        </span>
      </div>
    </div>
  );
}

export default RecentActivitiesCards;

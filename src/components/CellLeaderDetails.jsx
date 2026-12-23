import UserProfile from "./UserProfile";
import MeetingDetails from "../components/MeetingDetails";

function CellLeaderDetails({ group, groupName }) {
  const groupLetter = groupName?.match(/([A-E])$/i)?.[1]?.toUpperCase() ?? "A";
  if (!group) return null;

  return (
    <div>
      <UserProfile
        name={group.name}
        email={group.email}
        size="size-24"
        textGap="gap-0.5"
        reverse
      />

      <div className="mt-3.5 border-t border-border pt-2">
        <div className="flex flex-row gap-2 items-center w-full rounded-lg border border-icon-color/20 bg-icon-bg/10 p-1.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-icon-color/70 font-manrope text-lg font-bold text-white">
            {groupLetter}
          </div>

          <div className="flex flex-col">
            <h2 className="text-md font-semibold text-slate-700 font-manrope">
              Cell Group
            </h2>
            <span className="text-xs font-normal text-slate-400 font-inter">
              Growing together in christ
            </span>
          </div>
        </div>

        <div className="mt-3">
          <MeetingDetails meeting={group?.meeting} />
        </div>
      </div>
    </div>
  );
}

export default CellLeaderDetails;

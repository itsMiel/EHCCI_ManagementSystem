import Profile_Avatar from "../assets/Profile_Avatar.png";
import CategoryBadge from "./CategoryBadge";

function CellGroupCards({
  groupName,
  name,
  address,
  role,
  members = [],
  onViewAll,
}) {
  const groupLetter = groupName?.match(/([A-E])$/i)?.[1]?.toUpperCase() ?? "A";

  return (
    <div className="min-w-0 rounded-xl px-3 py-2 border border-border bg-cards-background shadow-xs">
      <div className="flex flex-col gap-3 p-2">
        <div className="flex flex-row gap-4">
          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border border-border">
            <img
              src={Profile_Avatar}
              alt={`${name}'s profile`}
              className="h-full w-full scale-[1.2] object-cover"
            />
          </div>

          <div className="flex min-w-0 flex-col items-start">
            <h2 className="text-md font-semibold text-slate-700 font-inter">
              {name}
            </h2>
            <span className="text-xs font-normal text-slate-400 font-inter">
              {address}
            </span>

            <CategoryBadge category={role} className="mt-1 self-start" />
          </div>
        </div>

        <div className="mt-2 mb-2 flex flex-row gap-2 items-center w-full rounded-lg border border-icon-color/20 bg-icon-bg/10 p-1.5">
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

        <div className="flex items-center justify-between border-t border-border pt-3">
          <div className="flex-col flex gap-1">
            <h2 className="text-sm text-slate-400 leading-none font-manrope">
              Members
            </h2>
            <span className="text-2xl text-slate-700 font-bold leading-none text-center font-manrope">
              {members.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onViewAll}
            className="font-inter rounded-md bg-bgButton px-3 py-2 text-xs font-medium text-white transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bgButton cursor-pointer"
          >
            View All
          </button>
        </div>
      </div>
    </div>
  );
}
export default CellGroupCards;

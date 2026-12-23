import Profile_Avatar from "../assets/Profile_Avatar.png";

function CellGroupTable({ image, name, address }) {
  return (
    <div className="w-full border-b border-border bg-cards-background bg-white px-3 py-2 last:border-b-0">
      <div className="flex flex-row gap-3">
        <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-border bg-slate-100">
          <img
            src={image || Profile_Avatar}
            alt={`${name}'s profile`}
            className="h-full w-full object-cover object-center"
          />
        </div>

        <div className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-medium text-slate-700">
            {name}
          </span>
          <span className="truncate text-xs text-slate-500">{address}</span>
        </div>
      </div>
    </div>
  );
}

export default CellGroupTable;

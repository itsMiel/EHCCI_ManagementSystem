import CategoryBadge from "./CategoryBadge";
import Profile_Avatar from "../assets/Profile_Avatar.png";

function AccountTable({
  id,
  name,
  email,
  contact,
  address,
  role,
  status,
  onReview,
  onView,
}) {
  const isPending = status?.toLowerCase() === "pending";
  const account = { id, name, email, contact, address, role, status };

  return (
    <div className="flex flex-col justify-center  gap-3 rounded-2xl border border-border bg-cards-background px-4 py-3">
      <div className="flex flex-row gap-3 items-start p-1">
        <div className="h-15 w-15 shrink-0 overflow-hidden rounded-full border border-border shadow-xs">
          <img
            src={Profile_Avatar}
            alt={`${name}'s profile`}
            className="h-full w-full scale-[1.2] object-cover"
          />
        </div>

        <div className="flex flex-col">
          <p className="truncate text-sm font-medium font-inter text-slate-700">
            {name}
          </p>
          <p className="text-xs text-slate-500 font-inter font-normal">
            {email}
          </p>
          {!isPending && role && (
            <div className="mt-1.5 flex shrink-0">
              <CategoryBadge category={role} />
            </div>
          )}
        </div>
        <div className="flex shrink-0 ml-auto">
          {status && <CategoryBadge category={status} />}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border pt-3">
        <h2 className="text-slate-500 text-sm font-manrope font-normal ">
          Account Details
        </h2>
        <button
          type="button"
          onClick={() => (isPending ? onReview : onView)?.(account)}
          className="rounded-xl bg-bgButton px-3 py-2 text-xs font-medium text-white transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bgButton"
        >
          {isPending ? "Review Account" : "View Account"}
        </button>
      </div>
    </div>
  );
}

export default AccountTable;

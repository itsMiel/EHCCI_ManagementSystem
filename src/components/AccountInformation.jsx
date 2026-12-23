import CategoryBadge from "./CategoryBadge";

function AccountInformation({ role, status, date }) {
  return (
    <div className="mt-2.5 border-t border-border py-2">
      <dl className="grid grid-cols-[8rem_minmax(0,1fr)] items-start gap-x-3 gap-y-3 p-1 text-sm">
        <dt className="font-inter text-xs text-slate-500">Assigned Role:</dt>
        <dd className="flex min-w-0 mr-auto justify-start">
          {role ? <CategoryBadge category={role} /> : "Not provided"}
        </dd>

        <dt className="font-inter text-xs text-slate-500">Account Status:</dt>
        <dd className="flex min-w-0  mr-auto justify-start">
          {status ? <CategoryBadge category={status} /> : "Not provided"}
        </dd>

        <dt className="font-inter text-xs text-slate-500">Registered Date:</dt>
        <dd className="min-w-0 break-words mr-auto font-inter flex justify-start text-sm text-slate-700">
          {date || "Not provided"}
        </dd>
      </dl>
    </div>
  );
}

export default AccountInformation;

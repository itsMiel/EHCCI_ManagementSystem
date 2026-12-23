import { ChevronDown } from "lucide-react";

function PersonalInformation({
  name,
  email,
  contact,
  address,
  role,
  showAssignRole = true,
}) {
  return (
    <div className="border-t border-border mt-2.5 py-2">
      <dl className="grid grid-cols-[8rem_minmax(0,1fr)] items-start gap-x-3 gap-y-3 p-1 text-sm">
        <dt className="font-inter text-xs text-slate-500">Full Name:</dt>
        <dd className="min-w-0 break-words mr-auto font-inter text-sm text-slate-700">
          {name}
        </dd>

        <dt className="font-inter text-xs text-slate-500">Email Address:</dt>
        <dd className="min-w-0 break-words mr-auto font-inter text-sm text-slate-700">
          {email}
        </dd>

        <dt className="font-inter text-xs text-slate-500">Contact Number:</dt>
        <dd className="min-w-0 break-word mr-auto font-inter text-sm text-slate-700">
          {contact}
        </dd>

        <dt className="font-inter text-xs text-slate-500">Address:</dt>
        <dd className="min-w-0 break-words mr-auto font-inter text-sm text-slate-700">
          {address}
        </dd>

        {showAssignRole && (
          <>
            <dt className="mt-3 font-inter text-xs text-slate-500">
              Assign Role:
            </dt>
            <dd className="mt-2 flex w-full max-w-56 min-w-0 items-center justify-between rounded-lg border border-border px-3 py-1.5 font-inter text-sm text-slate-700">
              <span className={role ? "text-slate-700" : "text-slate-400"}>
                {role || "Select role"}
              </span>
              <ChevronDown
                aria-hidden="true"
                size={16}
                className="shrink-0 text-slate-500"
              />
            </dd>
          </>
        )}
      </dl>
    </div>
  );
}

export default PersonalInformation;

const badgeStyles = {
  Kid: 'bg-green-100 text-green-700',
  Youth: 'bg-blue-100 text-blue-700',
  Parent: 'bg-pink-100 text-pink-700',
}

function AttendanceTable({ name, contact, address, time, category }) {
  return (
    <div className="relative rounded-xl border border-border bg-white px-4 py-3 pb-10">
      <span className="absolute right-3 top-2 text-xs text-slate-500">
        {time}
      </span>

      <dl className="p-1 grid grid-cols-[4.5rem_1fr] gap-y-1.5 text-sm">
        <dt className="text-xs text-slate-500">Name:</dt>
        <dd className="font-medium text-slate-700">{name}</dd>

        <dt className="text-xs text-slate-500">Contact:</dt>
        <dd className="font-medium text-slate-700">{contact}</dd>

        <dt className="text-xs text-slate-500">Address:</dt>
        <dd className="font-medium text-slate-700">{address}</dd>
      </dl>

      <div className="border-t border-border mt-3 pt-1">
        <span
          className={`absolute bottom-3 right-3 rounded-full px-3 py-0.5 text-xs font-medium ${
            badgeStyles[category] ?? 'bg-slate-200 text-slate-700'
          }`}
        >
          {category}
        </span>
      </div>
    </div>
  )
}

export default AttendanceTable
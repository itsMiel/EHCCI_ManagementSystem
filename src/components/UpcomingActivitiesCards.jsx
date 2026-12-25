import { Calendar } from "lucide-react";

const toneStyles = {
  orange: "text-orange-700",
  brown: "text-stone-700",
  green: "text-emerald-700",
};

function UpcomingActivitiesCards({
  title,
  date,
  time,
  location,
  status,
  tone,
}) {
  const toneStyle = toneStyles[tone] ?? "text-slate-600";

  return (
    <div className="flex items-start gap-3 rounded-2xl  bg-white border border-border px-3 py-2">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-stone-200 bg-white">
        <Calendar size={20} className={toneStyle} />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-base font-semibold leading-snug tracking-tight text-stone-900">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-stone-600">
          {date} · {time} · {location}
        </p>
      </div>

      <span
        className={`shrink-0 rounded-full bg-white border border-border px-2.5 py-1 text-xs font-medium ${toneStyle}`}
      >
        {status}
      </span>
    </div>
  );
}

export default UpcomingActivitiesCards;

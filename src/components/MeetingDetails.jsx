import { ChevronRight } from "lucide-react";

function MeetingDetails() {
  const meeting = {
    frequency: "Weekly",
    location: "Guimba, Nueva Ecija",
  };

  const meetingDay = "Sunday";
  const meetingTime = "3:00PM - 6:00PM"
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(meeting.location)}`;

  return (
    <section className="flex w-full flex-col items-start">
      <div className="flex w-full flex-col gap-1 border-b border-border pb-3">
        <span className="text-sm font-semibold text-slate-700 font-manrope">
          Meeting Schedule
        </span>

        <div className="flex flex-row">
          <div className="flex flex-row divide-border divide-x items-center">
            <div className="flex flex-col pr-5 gap-0.5">
              <span className="text-xs text-slate-700 font-manrope">
                {meeting.frequency} Meeting
              </span>
              <span className="text-sm font-semibold text-slate-800 font-inter">
                Every {meetingDay}
              </span>
            </div>

            <div className="flex flex-col pl-5 gap-0.5">
              <span className="text-xs text-slate-700 font-manrope">
                Meeting Time
              </span>
              <span className="text-sm font-semibold text-slate-800 font-inter">
                {meetingTime}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex w-full items-center justify-between border-b border-border gap-2 py-3">
        <div className="flex min-w-0 flex-col">
          <span className="flex items-center gap-2 text-sm font-semibold text-slate-700 font-manrope">
            Meeting Location
          </span>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-normal text-blue-600 underline hover:text-blue-700 font-inter"
          >
            {meeting.location}
          </a>
        </div>

        <a
          href={mapsUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Open meeting location in Google Maps"
          className="flex h-8 w-8 shrink-0 items-center justify-center self-center text-blue-600 hover:text-blue-700"
        >
          <ChevronRight size={20} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export default MeetingDetails;
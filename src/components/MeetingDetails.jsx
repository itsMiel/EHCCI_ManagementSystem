import { ChevronRight } from "lucide-react";

function MeetingDetails() {
  const meeting = {
    frequency: "Weekly",
    location: "Guimba, Nueva Ecija",
  };

  const meetingDay = "Sunday";
  const meetingTime = "3:00 PM - 6:00 PM";
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(meeting.location)}`;

  return (
    <section className="flex w-full flex-col items-start">
      <div className="flex w-full flex-col gap-1 border-b border-border pb-3">
        <span className="text-sm font-medium text-slate-500 font-manrope">
          Meeting Schedule
        </span>

        <div className="flex flex-row">
          <div className="flex flex-row divide-border divide-x items-center">
            <div className="flex flex-col pr-3 gap-0.5">
              <span className="text-xs text-slate-500 font-manrope">
                {meeting.frequency} Meeting
              </span>
              <span className="text-sm font-semibold text-slate-800 font-inter">
                Every {meetingDay}
              </span>
            </div>

            <div className="flex flex-col pl-3 gap-0.5">
              <span className="text-xs text-slate-500 font-manrope">
                Meeting Time
              </span>
              <span className="text-sm font-semibold text-slate-800 font-inter">
                {meetingTime}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full border-b border-border py-2">
        <div className="flex flex-col">
          <span className="text-sm font-medium text-slate-500 font-manrope">
            Meeting Location
          </span>

          <div className="flex justify-between items-center pb-1">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-base text-blue-600 underline-none hover:text-blue-700 font-inter"
            >
              {meeting.location}
            </a>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Open meeting location in Google Maps"
              className="flex h-6 w-6 shrink-0 items-center justify-center text-blue-600 hover:text-blue-700"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MeetingDetails;

import { ChevronRight } from "lucide-react";
import Icon from "./Icon";
import {
  getMeetingDay,
  getMeetingDayNumber,
  getMeetingMonth,
} from "../utils/meeting/ScheduleMeetingUtils";

function MeetingDetails({ meeting }) {
  const meetingDay = getMeetingDay(meeting.meetingDate);
  const meetingDayNumber = getMeetingDayNumber(meeting.meetingDate);
  const meetingMonth = getMeetingMonth(meeting.meetingDate);

  return (
    <section className="flex w-full flex-col items-start rounded-xl bg-cards-background p-3 shadow-sm">
      <div className="flex w-full flex-col gap-1 border-b border-border pb-3">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-700 font-manrope">
          <Icon
            name="calendar"
            aria-hidden="true"
            className="text-icon-color"
          />
          Meeting Schedule
        </h2>

        <div className="flex flex-row gap-2">
          <div className="flex h-14 w-16 flex-col items-center justify-center rounded-lg bg-icon-bg/20">
            <span className="text-xs font-medium text-slate-500">
              {meetingMonth}
            </span>
            <span className="text-lg font-semibold text-slate-700">
              {meetingDayNumber}
            </span>
          </div>

          <div className="flex h-14 w-30 flex-col items-center justify-center rounded-lg border border-border p-2">
            <h3 className="text-sm font-semibold text-slate-700 font-manrope">
              Every {meetingDay}
            </h3>
            <p className="text-xs text-slate-500 font-inter">
              {meeting.frequency} Meeting
            </p>
          </div>
        </div>
      </div>

      <div className="flex w-full items-center justify-between gap-2 pt-3">
        <div className="flex min-w-0 flex-col">
          <h3 className="flex items-center gap-2 text-xs font-semibold text-slate-500 font-manrope">
            <Icon
              name="map-pin"
              aria-hidden="true"
              className="text-icon-color"
            />
            Meeting Location
          </h3>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(meeting.location)}`}
            target="_blank"
            rel="noreferrer"
            className="cursor-pointer text-sm font-normal text-blue-600 underline hover:text-blue-700 font-inter"
          >
            {meeting.location}
          </a>
        </div>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(meeting.location)}`}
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

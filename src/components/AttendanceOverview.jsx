import { useState } from "react";
import SectionHeader from "./SectionHeader";
import CompletedActivities from "./CompletedActivities";
import DateFilter from "./DateFilter";
import OverviewAction from "./OverviewAction";
import Legend from "./Legend";
import OverviewDropdown from "./OverviewDropdown";
import AttendancePeriodChart from "./AttendancePeriodChart";
import AttendanceWeeklyChart from "./AttendanceWeeklyChart";
import { PERIODS } from "../data/overviewAction";
import { attendancePeriodInfo } from "../data/attendanceOverviewData";
const ACTIVITIES = ["Sunday Service", "Prayer Gathering"];

function AttendanceOverview() {
  const [period, setPeriod] = useState("weekly");
  const [selectedActivity, setSelectedActivity] = useState(ACTIVITIES[0]);

  return (
    <div className="rounded-xl shadow-sm bg-cards-background px-3 py-2.5 mt-5">
      <SectionHeader
        title="Attendance Overview"
        subtitle="Your church activities attendance"
      />

      <div className="flex justify-end items-center">
        <OverviewAction actions={PERIODS} value={period} onChange={setPeriod} />
      </div>

      <DateFilter 
        subtitle="Attendance period"
        {...attendancePeriodInfo[period]}
      />

      <Legend type="attendance" />

      {period !== "weekly" && (
        <OverviewDropdown
          value={selectedActivity}
          options={ACTIVITIES}
          onChange={setSelectedActivity}
        />
      )}

      <div className="mt-4">
        {period === "weekly" ? (
          <AttendanceWeeklyChart />
        ) : (
          <AttendancePeriodChart period={period} activity={selectedActivity} />
        )}
        <CompletedActivities />
      </div>
    </div>
  );
}

export default AttendanceOverview;

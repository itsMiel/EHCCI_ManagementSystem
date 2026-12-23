import { useState } from "react";
import SectionHeader from "./SectionHeader";
import CellgroupStat from "./CellgroupStat";
import CellGroupWeeklyChart from "./CellGroupWeeklyChart";
import CellGroupPeriodChart from "./CellGroupPeriodChart";
import OverviewDropdown from "./OverviewDropdown";
import { cellGroupOverviewStats, GROUPS } from "../data/cellgroupData";
import { PERIODS } from "../data/overviewAction";
import OverviewAction from "./OverviewAction";
import Legend from "./Legend";
import DateFilter from "./DateFilter";

function CellgroupOverview() {
  const [period, setPeriod] = useState("weekly");
  const [selectedGroup, setSelectedGroup] = useState("A");

  return (
    <div className="flex flex-col justify-center rounded-xl shadow-sm bg-cards-background px-3 py-2.5 mt-5">
      <SectionHeader
        title="Cell Group Overview"
        subtitle="Attendance breakdown of each Cell Group"
      />

      <CellgroupStat stats={cellGroupOverviewStats} />

      <div className="mt-3.5 flex justify-end items-center border-t border-border">
        <OverviewAction actions={PERIODS} value={period} onChange={setPeriod} />
      </div>

      <DateFilter />

      <div className="flex justify-center">
        <Legend type="cellgroup" />
      </div>

      {period !== "weekly" && (
        <OverviewDropdown
          value={selectedGroup}
          options={GROUPS}
          onChange={setSelectedGroup}
          getLabel={(group) => `Cell Group ${group}`}
        />
      )}

      <div className="mt-4">
        {period === "weekly" ? (
          <CellGroupWeeklyChart />
        ) : (
          <CellGroupPeriodChart group={selectedGroup} period={period} />
        )}
      </div>
    </div>
  );
}

export default CellgroupOverview;

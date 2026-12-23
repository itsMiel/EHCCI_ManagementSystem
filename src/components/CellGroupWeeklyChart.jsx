import { CELLGROUP_TYPES } from "../data/chartLegendData";
import { cellGroups } from "../data/cellgroupData";
import { getCellgroupChartData, pct } from "../utils/cell-group/ChartUtilities";

function CellGroupChart() {
  const { data, axisMax, ticks } = getCellgroupChartData(cellGroups);

  return (
    <div className="space-y-4">
      {data.map(({ name, attendance, members }) => (
        <div key={name} className="space-y-2">
          <h3 className="font-manrope text-sm font-medium text-slate-700">
            {name}
          </h3>

          <div className="grid grid-cols-[5rem_1fr_2rem] items-center gap-2 text-xs text-slate-600">
            <span>Attendees</span>
            <div className="h-2 rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full ${CELLGROUP_TYPES.attendee.dot}`}
                style={{ width: pct(attendance, axisMax) }}
              />
            </div>
            <span className="text-right">{attendance}</span>

            <span>Members</span>
            <div className="h-2 rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full ${CELLGROUP_TYPES.members.dot}`}
                style={{ width: pct(members, axisMax) }}
              />
            </div>
            <span className="text-right">{members}</span>
          </div>
        </div>
      ))}

      <div className="ml-[5.5rem] flex justify-between text-xs text-slate-500">
        {ticks.map((tick) => (
          <span key={tick}>{tick}</span>
        ))}
      </div>
    </div>
  );
}

export default CellGroupChart;

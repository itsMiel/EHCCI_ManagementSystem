export const pct = (n, m) => `${(n / m) * 100}%`

export function getCellgroupChartData(cellGroups) {
  const data = cellGroups.map((g) => ({
    name: g.groupName,
    attendance: g.attendance,
    members: g.members.length,
  }))

  const highestValue = Math.max(
    0,
    ...data.flatMap(({ attendance, members }) => [attendance, members])
  )
  const step = 5
  const axisMax = Math.max(20, Math.ceil(highestValue / step) * step)
  const ticks = Array.from(
    { length: axisMax / step + 1 },
    (_, i) => i * step
  )

  return { data, axisMax, ticks }
}
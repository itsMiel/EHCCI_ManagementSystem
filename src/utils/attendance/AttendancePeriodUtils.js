import {
  PRAYER_DATA,
  SUNDAY_DATA,
} from '../../data/attendanceOverviewData'

function getSegments(item, isSundayService) {
  if (!isSundayService) {
    return [{ color: 'bg-amber-400', amount: item.attendance }]
  }

  return [
    { color: 'bg-green-400', amount: item.Kid },
    { color: 'bg-blue-400', amount: item.Youth },
    { color: 'bg-pink-400', amount: item.Parent },
  ]
}

export function getChartRows(period, activity) {
  const isSundayService = activity === 'Sunday Service'
  const data = (isSundayService ? SUNDAY_DATA : PRAYER_DATA)[period]

  const rows = data.map((item) => {
    const segments = getSegments(item, isSundayService)
    const value = segments.reduce((sum, segment) => sum + segment.amount, 0)
    return { label: item.label, segments, value }
  })

  const max = Math.max(1, ...rows.map((row) => row.value))

  return rows.map((row) => ({
    ...row,
    percent: (row.value / max) * 100,
    segments: row.segments.map((segment) => ({
      ...segment,
      width: (segment.amount / max) * 100,
    })),
  }))
}
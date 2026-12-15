
import CategoryBadge from './CategoryBadge'

function AttendeeSelectionList({ attendees, onSelect, hasSearch = false }) {
  return (
    <div className="-mt-1 mx-1.5 rounded-lg border border-border bg-cards-background p-2">
      {attendees.length === 0 ? (
        <div className="flex items-center justify-center px-4 py-3 text-center">
          <p className="font-inter text-sm text-slate-500">
            {hasSearch
              ? 'No matching attendees found.'
              : 'Search for an existing attendee'}
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {attendees.map((member) => (
            <div
              key={member.id}
              className="flex items-center justify-between gap-3"
            >
              <div className="flex min-w-0 flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-normal text-sm text-slate-700 font-inter">
                    {member.name}
                  </span>

                  <span className="text-red-500" aria-hidden="true">•</span>

                  <CategoryBadge
                    category={member.category}
                    variant="plain"
                  />
                </div>

                <span className="text-xs text-slate-500 font-inter font-normal">
                  {member.address}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onSelect?.(member)}
                className="shrink-0"
              >
                <CategoryBadge
                  category="Select"
                  className="shrink-0"
                />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
export default AttendeeSelectionList

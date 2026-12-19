import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import ModalHeader from '../components/ModalHeader'
import UserProfile from '../components/UserProfile'
import MeetingDetails from '../components/MeetingDetails'
import {
  createViewCellGroupHandlers,
  getDisplayedCellGroupMembers,
} from '../utils/cell-group/ViewCellGroupUtils'

import CellGroupTable from '../components/CellGroupTable'

function ViewCellGroup({ onClose, group }) {
  const {
    groupName,
    name,
    role,
    status,
    description,
    meeting,
    members = [],
  } = group
  
  const [showAllMembers, setShowAllMembers] = useState(false)
  const groupLetter = groupName.match(/([A-E])$/i)?.[1]?.toUpperCase() ?? 'A'
  const displayedMembers = getDisplayedCellGroupMembers(
    members,
    showAllMembers
  )
  const { handleToggleMembers } =
    createViewCellGroupHandlers(setShowAllMembers)

  return (
    <div 
      role="dialog"
      aria-modal="true"
      aria-labelledby="cell-group-a"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain bg-black/40 px-1.5 pt-12 pb-4">
      <div className="flex h-auto w-full max-w-lg flex-col gap-2 rounded-xl bg-white px-4 py-3 shadow-xl">
        
        <ModalHeader 
          title="Cell Group Details"
          centerTitle
          onClose={onClose}
        />

          <div className="flex flex-col gap-3 rounded-xl bg-slate-100 p-3 shadow-xs">
            <UserProfile
              name={name}
              size="size-16"
              badges={[role, status].filter(Boolean)}
            />
          </div>

          <div className="flex w-full flex-row items-center gap-2 rounded-xl bg-icon-bg/20 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-icon-color/70 font-manrope text-lg font-bold text-white">
              {groupLetter}
            </div>

            <div className="flex flex-col">
              <h2 className="text-md font-semibold text-slate-700">Cell Group</h2>
              <span className="text-xs font-normal font-inter text-slate-400">
                {description}
              </span>
            </div>
          </div>

          <MeetingDetails meeting={meeting} />

        <section
          aria-labelledby="cell-group-members-heading"
          className="flex flex-col gap-2 mt-5">
          <div className="flex items-center justify-between">
            <h2
              id="cell-group-members-heading"
              className="text-sm font-semibold text-slate-700 font-manrope"
            >
              Cell Group Members
            </h2>
            {members.length > 2 && (
              <button
                type="button"
                aria-expanded={showAllMembers}
                aria-controls="cell-group-members-list"
                onClick={handleToggleMembers}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-blue-600"
              >
                {showAllMembers ? 'See Less' : 'See All'}
                {showAllMembers ? (
                  <ChevronUp size={14} aria-hidden="true" />
                ) : (
                  <ChevronDown size={14} aria-hidden="true" />
                )}
              </button>
            )}
          </div>
          <div
            id="cell-group-members-list"
            className="overflow-hidden rounded-xl border border-border bg-cards-background"
          >
            {displayedMembers.map((member) => (
              <CellGroupTable key={member.id} {...member} />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
export default ViewCellGroup
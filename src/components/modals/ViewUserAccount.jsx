import ModalHeader from '../ModalHeader'
import { useViewUserAccountScrollLock } from '../utils/ViewUserAccountUtils'
import UserProfile from '../UserProfile'
import PersonalInformation from '../PersonalInformation'
import AccountInformation from '../AccountInformation'

function ViewUserAccount({ isOpen, onClose, onSetInactive, account }) {
  useViewUserAccountScrollLock(isOpen)

  if (!isOpen || !account) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="View User Account"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain bg-black/40 px-1.5 pt-12 pb-5"
    >
      <div className="flex h-auto w-full max-w-lg flex-col gap-4 rounded-xl bg-white px-4 py-3 shadow-xl">
        <ModalHeader 
          title="View User Account" 
          description="View user account personal informaiton."
          onClose={onClose} 
        />

        <div className="flex flex-col gap-1.5">
          <div className="rounded-lg bg-cards-background shadow-xs p-3">
            <UserProfile
              name={account.name}
              email={account.email}
            />
          </div>

          <div className="flex flex-col gap-1.5 mt-2">
            <div className="rounded-xl border border-border p-3">
              <h2 className="text-slate-700 font-medium text-sm font-manrope">
                Personal Information
              </h2>
              <PersonalInformation
                name={account.name}
                email={account.email}
                contact={account.contact}
                address={account.address}
                showAssignRole={false}
              />
            </div>

            <div className="rounded-xl border border-border p-3">
              <h2 className="text-slate-700 font-medium text-sm font-manrope">
                Account Information
              </h2>

              <AccountInformation
                role={account.role}
                status={account.status}
                date={account.date}
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2 border-t border-border pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-borderColor bg-transparent px-4 py-2 text-sm font-medium text-textColor hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bgButton"
          >
            Close
          </button>

          <button
            type="button"
            onClick={() => onSetInactive(account)}
            className="rounded-lg bg-bgButton px-4 py-2 text-sm font-medium text-white hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bgButton"
          >
            Set Inactive
          </button>
        </div>
      </div>
    </div>
  )
}
export default ViewUserAccount
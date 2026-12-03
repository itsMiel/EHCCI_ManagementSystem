import ModalHeader from '../ModalHeader'
import { useReviewUserAccountScrollLock } from '../utils/ReviewUserAccountUtils'
import UserProfile from '../UserProfile'
import PersonalInformation from '../PersonalInformation'

function ReviewUserAccount({ isOpen, onClose, account, onReject, onAccept }) {
  useReviewUserAccountScrollLock(isOpen)

  if (!isOpen || !account) return null

  const isPending = account.status?.toLowerCase() === 'pending'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Review User Account"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain bg-black/40 px-1.5 pt-12 pb-5"
    >
      <div className="flex h-auto w-full max-w-lg flex-col gap-4 rounded-xl bg-white px-4 py-3 shadow-xl">
        <ModalHeader 
          title="Review User Account" 
          description="Review the account request details."
          onClose={onClose} 
        />

        <div className="flex flex-col gap-1.5">
          <div className="rounded-lg bg-cards-background shadow-sm p-3">
            <UserProfile
              name={account.name}
              email={account.email}
              badges={[!isPending && account.role, account.status].filter(Boolean)}
            />
          </div>

          <div className="rounded-xl border border-border p-3 mt-1">
              <h2 className="text-slate-700 font-medium text-sm font-manrope">
                Personal Information
              </h2>
              <PersonalInformation
                name={account.name}
                email={account.email}
                contact={account.contact}
                address={account.address}
                role={isPending ? '' : account.role}
              />
          </div>
        </div>
        
        {/*Button*/}
        <div className="flex justify-end flex-row gap-2 border-t border-border pt-4">
          <button
            type="button"
            onClick={() => onReject(account)}
            className="rounded-lg bg-transparent border border-red-600 px-4 py-2 text-sm font-medium text-red-600 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bgButton"
          >
            Reject
          </button>

          <button
            type="button"
            onClick={() => onAccept(account)}
            className="rounded-lg bg-bgButton px-4 py-2 text-sm font-medium text-white hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bgButton"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  )
}

export default ReviewUserAccount
import ModalHeader from '../components/ModalHeader'
import {
  createReviewUserAccountHandlers,
  useReviewUserAccountScrollLock,
} from '../utils/administration/ReviewUserAccountUtils'
import UserProfile from '../components/UserProfile'
import PersonalInformation from '../components/PersonalInformation'
import FormAction from '../components/FormAction'

function ReviewUserAccount({ isOpen, onClose, account, onReject, onAccept }) {
  useReviewUserAccountScrollLock(isOpen)

  if (!isOpen || !account) return null

  const isPending = account.status?.toLowerCase() === 'pending'
  const { handleAccept, handleBackdropClick, handleReject } =
    createReviewUserAccountHandlers(account, onClose, onReject, onAccept)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Review User Account"
      onClick={handleBackdropClick}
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
        
        <form onSubmit={handleAccept}>
          <FormAction
            onCancel={handleReject}
            CancelLabel="Reject"
            cancelClassName="border-red-600 text-red-600 hover:bg-red-50"
            SubmitLabel="Accept"
          />
        </form>
      </div>
    </div>
  )
}

export default ReviewUserAccount
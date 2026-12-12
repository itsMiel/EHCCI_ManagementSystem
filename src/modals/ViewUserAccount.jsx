import ModalHeader from '../components/ModalHeader'
import {
  createViewUserAccountHandlers,
  useViewUserAccountScrollLock,
} from '../utils/administration/ViewUserAccountUtils'
import UserProfile from '../components/UserProfile'
import PersonalInformation from '../components/PersonalInformation'
import AccountInformation from '../components/AccountInformation'
import FormAction from '../components/FormAction'

function ViewUserAccount({ isOpen, onClose, onSetInactive, account }) {
  useViewUserAccountScrollLock(isOpen)

  if (!isOpen || !account) return null

  const { handleSubmit, handleBackdropClick } = createViewUserAccountHandlers(
    account,
    onClose,
    onSetInactive
  )

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="View User Account"
      onClick={handleBackdropClick}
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

        <form onSubmit={handleSubmit}>
          <FormAction onCancel={onClose} SubmitLabel="Set Inactive" />
        </form>
      </div>
    </div>
  )
}
export default ViewUserAccount
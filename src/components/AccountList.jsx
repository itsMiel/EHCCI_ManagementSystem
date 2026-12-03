import AccountTable from "./AccountTable"
function AccountList({ rows = [], onReview, onView }) {
  return(
    <section>
      <h2 className="m-2 mt-5 font-manrope font-semibold text-slate-700 text-sm">
        Account List
      </h2>

      <div className="flex flex-col gap-1.5 pb-24">
        {rows.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-500">
            No User Account Found!
          </p>
        ) : (
          rows.map((member) => (
            <AccountTable
              key={member.id}
              {...member}
              onReview={onReview}
              onView={onView}
            />
          ))
        )}
      </div>
    </section>
  )
}

export default AccountList
function FormAction({
  onCancel,
  CancelLabel = 'Cancel',
  cancelClassName = '',
  SubmitLabel,
}) {
  return (
    <div className="mt-2 flex justify-end gap-2">

      <button
        type="button"
        onClick={onCancel}
        className={`rounded-xl border bg-transparent px-4 py-2 text-sm font-manrope ${
          cancelClassName || 'border-border text-slate-600 hover:bg-slate-50'
        }`}
      >
        {CancelLabel}
      </button>

      <button
        type="submit"
        className="bg-bgButton rounded-xl px-4 py-2 text-sm text-white font-manrope font-medium hover:opacity-90"
      >
        {SubmitLabel}
      </button>

    </div>
  )
}

export default FormAction
function FormAction({
  onCancel,
  CancelLabel = "Cancel",
  cancelClassName = "",
  SubmitLabel,
}) {
  return (
    <div className="mt-2 flex justify-end gap-2">
      <button
        type="button"
        onClick={onCancel}
        className={`rounded-xl border bg-transparent px-4 py-2 text-sm font-manrope transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bgButton ${
          cancelClassName || "border-border text-slate-600 hover:bg-slate-50"
        }`}
      >
        {CancelLabel}
      </button>

      <button
        type="submit"
        className="rounded-xl bg-bgButton px-4 py-2 text-sm font-medium text-white transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bgButton font-manrope"
      >
        {SubmitLabel}
      </button>
    </div>
  );
}

export default FormAction;

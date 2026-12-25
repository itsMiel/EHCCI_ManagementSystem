import { Save, LoaderCircle } from "lucide-react";

function SaveAction({
  onClick,
  type = "button",
  label = "Save",
  isSaving = false,
  disabled = false,
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isSaving}
      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-bgButton px-4 py-2 text-sm font-manrope font-semibold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bgButton disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      {isSaving ? (
        <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />
      ) : (
        <Save size={16} aria-hidden="true" />
      )}
      {isSaving ? "Saving..." : label}
    </button>
  );
}

export default SaveAction;
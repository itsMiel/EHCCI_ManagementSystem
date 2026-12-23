import { X } from "lucide-react";

function ModalHeader({ title, description, onClose, centerTitle = false }) {
  return (
    <div
      className={
        centerTitle
          ? "grid grid-cols-[1fr_auto_1fr] items-center border-b border-border pb-3"
          : "flex items-start justify-between border-b border-border pb-3"
      }
    >
      {centerTitle && <div aria-hidden="true" />}

      <div className={centerTitle ? "text-center" : ""}>
        <h2 className="text-xl font-semibold leading-tight tracking-tight text-slate-900 font-manrope">
          {title}
        </h2>
        {description && (
          <p className="font-inter text-xs leading-relaxed text-slate-500 font-base">
            {description}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close modal"
        className={`translate-x-1.5 rounded-full p-2 text-slate-500 transition-colors duration-200 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bgButton ${
          centerTitle ? "justify-self-end" : ""
        }`}
      >
        <X size={22} />
      </button>
    </div>
  );
}

export default ModalHeader;

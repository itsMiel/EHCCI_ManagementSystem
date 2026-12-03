import { X } from 'lucide-react'

function ModalHeader({ title, description, onClose, centerTitle = false }) {
  return (
    <div
      className={
        centerTitle
          ? 'grid grid-cols-[1fr_auto_1fr] items-center border-b border-border pb-3'
          : 'flex items-start justify-between border-b border-border pb-3'
      }
    >
      {centerTitle && <div aria-hidden="true" />}

      <div className={centerTitle ? 'text-center' : ''}>
        <h2 className="text-lg font-semibold text-slate-700 font-manrope">{title}</h2>
        {description && <p className="text-xs text-slate-400 leading-tight font-inter font-normal">{description}</p>}
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close modal"
        className={`rounded-full translate-x-1.5 p-2 text-slate-500 hover:bg-slate-100 ${
          centerTitle ? 'justify-self-end' : ''
        }`}
      >
        <X size={22} />
      </button>
    </div>
  )
}

export default ModalHeader
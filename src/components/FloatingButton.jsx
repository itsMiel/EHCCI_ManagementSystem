import { Plus } from 'lucide-react'

function FloatingButton({ onClick }) {
  return (
    <button
      type="button"
      aria-label="Add"
      data-floating-menu-toggle
      onClick={onClick}
      className="fixed bottom-10 right-4 z-30 flex h-15 w-15 items-center justify-center rounded-full bg-bgButton text-white shadow-lg
                transition-all duration-200 ease-in-out active:scale-90 actgive:shadow-md hover:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 active:bg-slate-400"
    >
      <Plus size={24} aria-hidden="true" />
    </button>
  )
}

export default FloatingButton
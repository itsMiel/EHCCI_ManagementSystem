import { Plus } from "lucide-react";

function FloatingButton({ onClick, isOpen = false }) {
  return (
    <button
      type="button"
      aria-label="Add"
      aria-expanded={isOpen}
      data-floating-menu-toggle
      onClick={onClick}
      className="fixed bottom-20 right-4 z-30 flex size-14 cursor-pointer items-center justify-center rounded-full bg-bgButton text-white
                 shadow-lg shadow-black/20
                 transition-[transform,box-shadow,filter] duration-200 ease-out
                 hover:scale-105 hover:shadow-xl hover:brightness-110
                 active:scale-95 active:shadow-md active:brightness-95
                 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bgButton
                 motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100"
    >
      <Plus
        aria-hidden="true"
        size={24}
        className={`transition-transform duration-300 ease-out motion-reduce:transition-none ${
          isOpen ? "rotate-45" : "rotate-0"
        }`}
      />
    </button>
  );
}

export default FloatingButton;

import { useRef } from "react";
import useDismissibleLayer from "../utils/shared/useDismissibleLayer";

function FloatingButtonMenu({ isOpen, onSelect, onClose, options }) {
  const menuRef = useRef(null);

  useDismissibleLayer({
    active: isOpen,
    ref: menuRef,
    onDismiss: onClose,
    eventType: "click",
    ignoreSelector: "[data-floating-menu-toggle]",
    closeOnScroll: true,
  });

  return (
    <div
      ref={menuRef}
      role="group"
      aria-label="Add options"
      aria-hidden={!isOpen}
      className={`fixed bottom-20 right-10 z-30 flex flex-col gap-2 rounded-xl bg-white p-2 shadow-lg
        transition-all duration-200 ease-in-out
        ${
          isOpen
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-3 scale-95 opacity-0"
        }`}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          tabIndex={isOpen ? 0 : -1}
          onClick={() => onSelect(option.value)}
          className="rounded-lg px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-100"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default FloatingButtonMenu;

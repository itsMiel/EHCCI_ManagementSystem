import { useEffect } from "react";

export default function useDismissibleLayer({
  active,
  ref,
  onDismiss,
  eventType = "mousedown",
  ignoreSelector,
  closeOnScroll = false,
}) {
  useEffect(() => {
    if (!active) return;

    function handleOutsideEvent(event) {
      const target = event.target;
      if (!(target instanceof Element)) return;

      if (
        ref.current?.contains(target) ||
        (ignoreSelector && target.closest(ignoreSelector))
      ) {
        return;
      }

      onDismiss(false);
    }

    function handleScroll() {
      onDismiss(false);
    }

    document.addEventListener(eventType, handleOutsideEvent);
    if (closeOnScroll) {
      document.addEventListener("scroll", handleScroll, true);
    }

    return () => {
      document.removeEventListener(eventType, handleOutsideEvent);
      if (closeOnScroll) {
        document.removeEventListener("scroll", handleScroll, true);
      }
    };
  }, [active, closeOnScroll, eventType, ignoreSelector, onDismiss, ref]);
}

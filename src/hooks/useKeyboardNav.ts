import { useEffect } from "react";

export function useKeyboardNav(
  isOpen: boolean,
  onClose: () => void,
  onConfirm?: () => void
): void {
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "Enter" && onConfirm) {
        event.preventDefault();
        onConfirm();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, onConfirm]);
}

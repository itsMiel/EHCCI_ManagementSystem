import { useEffect } from 'react'

export function createReviewUserAccountHandlers(
  account,
  onClose,
  onReject,
  onAccept
) {
  return {
    handleAccept: (event) => {
      event.preventDefault()
      onAccept(account)
    },
    handleBackdropClick: (event) => {
      if (event.target === event.currentTarget) onClose()
    },
    handleReject: () => onReject(account),
  }
}

export function useReviewUserAccountScrollLock(isOpen) {
  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])
}
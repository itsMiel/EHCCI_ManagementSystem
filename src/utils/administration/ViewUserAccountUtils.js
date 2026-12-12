import { useEffect } from 'react'

export function createViewUserAccountHandlers(
  account,
  onClose,
  onSetInactive
) {
  return {
    handleSubmit: (event) => {
      event.preventDefault()
      onSetInactive(account)
    },
    handleBackdropClick: (event) => {
      if (event.target === event.currentTarget) onClose()
    },
  }
}

export function useViewUserAccountScrollLock(isOpen) {
  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])
}
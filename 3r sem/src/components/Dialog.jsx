import { useEffect, useRef } from 'react'

export default function Dialog({ open, onClose, label, children, className = '', dismissable = true }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
    return () => { if (dialog.open) dialog.close() }
  }, [open])

  return (
    <dialog ref={dialogRef} className={`site-dialog ${className}`} aria-label={label} onClose={onClose} onCancel={(event) => { if (!dismissable) event.preventDefault() }} onClick={(event) => { if (dismissable && event.target === event.currentTarget) onClose() }}>
      {dismissable && <button className="dialog-close" onClick={onClose} aria-label="Close">×</button>}
      {children}
    </dialog>
  )
}

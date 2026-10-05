import { useContact } from './contactContext'

// Any "Talk to Our Experts" / "Discuss ..." action: a button that opens the enquiry popup.
export default function ContactButton({ className, service, onClick, children }) {
  const openContact = useContact()
  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      onClick={() => {
        onClick?.()
        openContact({ service })
      }}
    >
      {children}
    </button>
  )
}

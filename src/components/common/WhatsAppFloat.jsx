import { MessageCircle } from "lucide-react"
import { Link } from "react-router-dom"
import { getWhatsAppContactUrl } from "../../lib/whatsapp"

export function WhatsAppFloat() {
  const whatsappUrl = getWhatsAppContactUrl()
  const label = whatsappUrl ? "Chat with us on WhatsApp" : "Start an event enquiry"

  if (whatsappUrl) {
    return <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label={label}><MessageCircle size={21} aria-hidden="true" /><span>Enquire</span></a>
  }

  return <Link className="whatsapp-float" to="/contact#enquiry" aria-label={label}><MessageCircle size={21} aria-hidden="true" /><span>Enquire</span></Link>
}

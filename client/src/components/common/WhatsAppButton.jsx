import { FaWhatsapp } from 'react-icons/fa';

function WhatsAppButton() {
  const whatsappLink = import.meta.env.VITE_WHATSAPP_LINK || 'https://wa.me/919121604063';

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-110"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp size={28} />
    </a>
  );
}

export default WhatsAppButton;

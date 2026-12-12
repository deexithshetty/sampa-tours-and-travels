import { MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  buildWhatsAppUrl,
  formatQuickEnquiryMessage,
} from '../config/businessConfig';

export function FloatingWhatsApp() {
  const prefersReducedMotion = useReducedMotion();
  const whatsappUrl = buildWhatsAppUrl(formatQuickEnquiryMessage());

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Sampa Tours and Travels"
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
      transition={{ duration: 0.35, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#D6B878] hover:bg-[#FFFCFF] text-[#21172F] font-semibold text-sm shadow-lg border border-[#49345F]/25 transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#21172F]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </motion.a>
  );
}

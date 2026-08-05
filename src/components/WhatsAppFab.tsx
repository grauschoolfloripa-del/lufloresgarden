import { motion } from "framer-motion"
import { SITE } from "../lib/site"

export default function WhatsAppFab() {
  return (
    <motion.a
      href={SITE.waLink()}
      target="_blank"
      rel="noreferrer"
      aria-label={`Falar no WhatsApp ${SITE.whatsappNumber}`}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 220, damping: 20 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.55)] sm:bottom-8 sm:right-8"
    >
      <span className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366] opacity-60 animate-ping [animation-duration:2.6s]" aria-hidden="true" />
      <svg viewBox="0 0 32 32" className="relative size-7" fill="currentColor" aria-hidden="true">
        <path d="M19.11 17.44c-.28-.14-1.64-.81-1.9-.9-.25-.09-.44-.14-.62.14-.19.28-.72.9-.88 1.08-.16.19-.32.21-.6.07-.28-.14-1.18-.43-2.24-1.38-.83-.74-1.39-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.13-.13.28-.32.42-.49.14-.16.19-.28.28-.46.09-.19.05-.35-.02-.49-.07-.14-.62-1.5-.85-2.05-.22-.53-.45-.46-.62-.47l-.53-.01c-.19 0-.49.07-.75.35-.26.28-.98.96-.98 2.34s1 2.71 1.14 2.9c.14.19 1.97 3.01 4.77 4.22.67.29 1.19.46 1.6.59.67.21 1.28.18 1.76.11.54-.08 1.64-.67 1.88-1.32.23-.65.23-1.2.16-1.32-.07-.11-.25-.18-.53-.32Zm-5.06 6.94h-.01a9.06 9.06 0 0 1-4.61-1.26l-.33-.2-3.43.9.92-3.35-.22-.34a9.05 9.05 0 1 1 7.68 4.25Zm7.71-16.75A10.87 10.87 0 0 0 3.36 20.15L2 25.32l5.29-1.39a10.86 10.86 0 0 0 5.2 1.32h.01a10.87 10.87 0 0 0 7.7-18.62Z"/>
      </svg>
    </motion.a>
  )
}

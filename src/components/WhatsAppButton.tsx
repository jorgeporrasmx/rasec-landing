"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "526145524881";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hola! Me interesa cotizar un proyecto de impresion 3D con RASEC."
);

export default function WhatsAppButton() {
  return (
    <motion.a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, duration: 0.3 }}
      className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-green-600 hover:bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-600/30 transition-colors"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle size={28} className="text-white" />

      {/* Pulse animation */}
      <span className="absolute inset-0 rounded-full bg-green-600 animate-ping opacity-30" />
    </motion.a>
  );
}

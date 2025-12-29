"use client";

import { motion } from "framer-motion";
import { MessageCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

const WHATSAPP_NUMBER = "526145524881";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "¡Hola! Me interesa cotizar un proyecto de impresión 3D con RASEC."
);

export default function FinalCTA() {
  return (
    <section
      id="contacto"
      className="py-20 md:py-28 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a]" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.05) 0%, transparent 50%)`,
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 font-display uppercase tracking-wide">
            ¿Listo para dar vida a tu proyecto?
          </h2>
          <p className="text-[#a0a0a0] text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Escríbenos ahora y recibe tu cotización en menos de 24 horas
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 bg-green-600 hover:bg-green-500 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 w-full sm:w-auto justify-center"
            >
              <MessageCircle size={24} />
              WhatsApp Directo
            </a>
            <Link
              href="#cotizador"
              className="group flex items-center gap-2 bg-white text-[#0a0a0a] px-8 py-4 rounded-xl font-semibold text-lg hover:bg-[#f5f5f5] transition-all duration-300 w-full sm:w-auto justify-center"
            >
              Cotizar en Línea
              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

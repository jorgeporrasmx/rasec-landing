"use client";

import { motion } from "framer-motion";
import { Sparkles, Truck, DollarSign, Headphones } from "lucide-react";

const valueProps = [
  {
    icon: Sparkles,
    title: "Calidad Premium",
    description: "Acabados de alta precisión con tolerancias de hasta 0.1mm",
  },
  {
    icon: Truck,
    title: "Entrega Rápida",
    description: "24-48hrs a las principales ciudades de México",
  },
  {
    icon: DollarSign,
    title: "Precios Justos",
    description: "Sin sorpresas, cotización transparente desde el inicio",
  },
  {
    icon: Headphones,
    title: "Soporte Experto",
    description: "Asesoría desde el diseño hasta la entrega final",
  },
];

export default function ValueProps() {
  return (
    <section className="py-20 md:py-24 bg-[#141414]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {valueProps.map((prop, index) => (
            <motion.div
              key={prop.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                <prop.icon size={24} className="text-white" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                {prop.title}
              </h3>
              <p className="text-[#a0a0a0] text-sm leading-relaxed">
                {prop.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

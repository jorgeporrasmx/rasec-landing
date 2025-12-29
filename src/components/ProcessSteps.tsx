"use client";

import { motion } from "framer-motion";
import { Send, Calculator, Factory, Truck } from "lucide-react";

const steps = [
  {
    icon: Send,
    title: "Envía tu diseño",
    description: "Sube tu archivo 3D o cuéntanos tu idea",
  },
  {
    icon: Calculator,
    title: "Cotización en 24hrs",
    description: "Recibe precio exacto y tiempos de entrega",
  },
  {
    icon: Factory,
    title: "Fabricación",
    description: "Producimos con precisión y calidad premium",
  },
  {
    icon: Truck,
    title: "Entrega Express",
    description: "Recibe en tu puerta en 24-48 horas",
  },
];

export default function ProcessSteps() {
  return (
    <section className="py-20 md:py-28 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 font-display uppercase tracking-wide">
            Proceso simple y transparente
          </h2>
          <p className="text-[#a0a0a0] text-lg max-w-2xl mx-auto">
            De tu idea a tu puerta en 4 sencillos pasos
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-12 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-white/5 via-white/20 to-white/5" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative text-center"
              >
                {/* Step number badge */}
                <div className="relative inline-block mb-6">
                  <div className="w-24 h-24 rounded-2xl bg-[#141414] border border-white/10 flex items-center justify-center shadow-subtle">
                    <step.icon size={36} className="text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white text-[#0a0a0a] flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-[#a0a0a0] text-sm leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

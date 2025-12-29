"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    question: "¿Cuánto tiempo tarda la entrega?",
    answer:
      "El tiempo de entrega depende del tamaño del pedido y la complejidad. Para pedidos estándar, entregamos en 5-7 días hábiles. Ofrecemos envío express de 24-48 horas a las principales ciudades de México con un costo adicional.",
  },
  {
    question: "¿Qué formatos de archivo aceptan?",
    answer:
      "Aceptamos los formatos más comunes: STL, OBJ, STEP, IGES, 3MF y Fusion 360. Si tienes otro formato, contáctanos y veremos cómo ayudarte.",
  },
  {
    question: "¿Hacen diseño 3D si no tengo modelo?",
    answer:
      "Sí, contamos con un equipo de diseñadores que pueden crear el modelo 3D a partir de bocetos, imágenes de referencia o descripciones detalladas. El costo de diseño comienza desde $800 MXN dependiendo de la complejidad.",
  },
  {
    question: "¿Cuál es el pedido mínimo?",
    answer:
      "No hay pedido mínimo. Aceptamos desde una sola pieza hasta producción en serie de miles de unidades. Los precios por pieza son más competitivos a mayor volumen.",
  },
  {
    question: "¿Qué materiales manejan?",
    answer:
      "Trabajamos con PLA, PLA+, PETG, ABS, TPU (flexible), ASA, Nylon, y resinas de alta definición. Cada material tiene propiedades únicas; nuestro equipo te asesora para elegir el mejor según tu aplicación.",
  },
  {
    question: "¿Envían a toda la República?",
    answer:
      "Sí, enviamos a todo México a través de paqueterías como DHL, FedEx y Estafeta. El costo de envío se calcula según el peso y destino. Para volúmenes grandes, ofrecemos tarifas preferenciales.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 md:py-28 bg-[#0a0a0a]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 font-display uppercase tracking-wide">
            Preguntas frecuentes
          </h2>
          <p className="text-[#a0a0a0] text-lg">
            Resolvemos tus dudas sobre nuestros servicios
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="bg-[#141414] border border-white/10 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="text-white font-medium pr-4">
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0"
                >
                  <Plus size={20} className="text-[#a0a0a0]" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="px-6 pb-6 text-[#a0a0a0] leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import {
  Trophy,
  Cog,
  Factory,
  Heart,
  GraduationCap,
  Palette,
} from "lucide-react";

const services = [
  {
    icon: Trophy,
    title: "Reconocimientos Corporativos",
    description:
      "Trofeos y placas personalizadas para eventos, premiaciones y celebraciones empresariales.",
  },
  {
    icon: Cog,
    title: "Prototipos Funcionales",
    description:
      "Prototipos rápidos para validar diseños, funcionalidad y encaje antes de producción masiva.",
  },
  {
    icon: Factory,
    title: "Producción en Serie",
    description:
      "Fabricación de piezas idénticas en volumen con consistencia y calidad garantizada.",
  },
  {
    icon: Heart,
    title: "Medicina",
    description:
      "Modelos anatómicos, prótesis personalizadas y herramientas quirúrgicas a medida.",
  },
  {
    icon: GraduationCap,
    title: "Educación",
    description:
      "Material didáctico, maquetas arquitectónicas y modelos moleculares para enseñanza.",
  },
  {
    icon: Palette,
    title: "Arte y Diseño",
    description:
      "Esculturas, instalaciones artísticas y piezas decorativas con acabados premium.",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-20 md:py-28 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 font-display uppercase tracking-wide">
            Servicios y aplicaciones
          </h2>
          <p className="text-[#a0a0a0] text-lg max-w-2xl mx-auto">
            Soluciones de impresión 3D para cada industria y necesidad
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-[#141414] border border-white/10 rounded-2xl p-6 md:p-8 card-hover cursor-pointer"
            >
              <div className="w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors">
                <service.icon
                  size={28}
                  className="text-white"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {service.title}
              </h3>
              <p className="text-[#a0a0a0] text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

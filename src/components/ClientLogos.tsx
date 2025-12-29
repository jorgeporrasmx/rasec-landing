"use client";

import { motion } from "framer-motion";

const logos = [
  { name: "TechCorp", placeholder: "TECHCORP" },
  { name: "InnovateMX", placeholder: "INNOVATEMX" },
  { name: "GlobalTech", placeholder: "GLOBALTECH" },
  { name: "Corporativo Alpha", placeholder: "ALPHA" },
  { name: "Grupo Industrial", placeholder: "GRUPOINDUSTRIAL" },
  { name: "MexiManufactura", placeholder: "MEXIMANUFACTURA" },
  { name: "Diseño Pro", placeholder: "DISEÑOPRO" },
  { name: "Soluciones 3D", placeholder: "SOLUCIONES3D" },
  { name: "FutureTech", placeholder: "FUTURETECH" },
  { name: "MegaCorp", placeholder: "MEGACORP" },
];

export default function ClientLogos() {
  return (
    <section className="py-16 md:py-20 bg-[#0a0a0a] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center text-[#a0a0a0] text-sm uppercase tracking-wider mb-10"
        >
          Empresas que confian en RASEC
        </motion.p>

        {/* Marquee container */}
        <div className="relative overflow-hidden">
          {/* Gradient overlays for fade effect */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10" />

          {/* Scrolling logos */}
          <div className="flex animate-marquee">
            {/* First set */}
            {logos.map((logo, index) => (
              <div
                key={`logo-1-${index}`}
                className="flex-shrink-0 mx-8 md:mx-12 group cursor-pointer"
              >
                <div className="h-12 flex items-center justify-center px-6 py-3 rounded-lg bg-white/5 border border-white/10 transition-all duration-300 group-hover:bg-white/10 group-hover:border-white/20">
                  <span className="text-[#a0a0a0] group-hover:text-white font-semibold text-sm md:text-base tracking-wide transition-colors duration-300">
                    {logo.placeholder}
                  </span>
                </div>
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {logos.map((logo, index) => (
              <div
                key={`logo-2-${index}`}
                className="flex-shrink-0 mx-8 md:mx-12 group cursor-pointer"
              >
                <div className="h-12 flex items-center justify-center px-6 py-3 rounded-lg bg-white/5 border border-white/10 transition-all duration-300 group-hover:bg-white/10 group-hover:border-white/20">
                  <span className="text-[#a0a0a0] group-hover:text-white font-semibold text-sm md:text-base tracking-wide transition-colors duration-300">
                    {logo.placeholder}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "María González",
    role: "Dir. de RRHH",
    company: "TechCorp México",
    content:
      "RASEC nos entregó 200 reconocimientos para nuestra convención anual en tiempo récord. La calidad superó nuestras expectativas.",
    rating: 5,
    initials: "MG",
  },
  {
    id: 2,
    name: "Carlos Hernández",
    role: "Gerente de Producto",
    company: "InnovateMX",
    content:
      "Los prototipos que fabricaron nos ayudaron a validar nuestro diseño antes de producción. Excelente precisión y acabados.",
    rating: 5,
    initials: "CH",
  },
  {
    id: 3,
    name: "Ana Martínez",
    role: "Directora Creativa",
    company: "Diseño Pro Studio",
    content:
      "Trabajamos con RASEC para una instalación artística. El resultado fue impresionante y el equipo muy profesional.",
    rating: 5,
    initials: "AM",
  },
  {
    id: 4,
    name: "Roberto Sánchez",
    role: "CEO",
    company: "Manufacturas RS",
    content:
      "La producción en serie de piezas que realizaron fue impecable. Cumplieron con tiempos y la calidad es consistente.",
    rating: 5,
    initials: "RS",
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const goToPrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="py-20 md:py-28 bg-[#141414]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 font-display uppercase tracking-wide">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-[#a0a0a0] text-lg">
            Historias de éxito de empresas que confían en nosotros
          </p>
        </motion.div>

        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Testimonial card */}
          <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl p-8 md:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="text-center"
              >
                {/* Stars */}
                <div className="flex justify-center gap-1 mb-6">
                  {Array.from({ length: testimonials[currentIndex].rating }).map(
                    (_, i) => (
                      <Star
                        key={i}
                        size={20}
                        className="text-yellow-400 fill-yellow-400"
                      />
                    )
                  )}
                </div>

                {/* Quote */}
                <blockquote className="text-xl md:text-2xl text-white font-medium leading-relaxed mb-8 max-w-3xl mx-auto">
                  &quot;{testimonials[currentIndex].content}&quot;
                </blockquote>

                {/* Author */}
                <div className="flex items-center justify-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold">
                      {testimonials[currentIndex].initials}
                    </span>
                  </div>
                  <div className="text-left">
                    <p className="text-white font-semibold">
                      {testimonials[currentIndex].name}
                    </p>
                    <p className="text-[#a0a0a0] text-sm">
                      {testimonials[currentIndex].role} en{" "}
                      {testimonials[currentIndex].company}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation buttons */}
          <button
            onClick={goToPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-6 w-12 h-12 bg-[#1a1a1a] border border-white/10 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:border-white/30 transition-all"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-6 w-12 h-12 bg-[#1a1a1a] border border-white/10 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:border-white/30 transition-all"
          >
            <ChevronRight size={24} />
          </button>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "w-8 bg-white"
                    : "bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

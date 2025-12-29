"use client";

import { useState, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calculator,
  Package,
  Clock,
  X,
  Upload,
  Send,
  Trophy,
  Cog,
  Factory,
  Zap,
  MessageCircle,
  Info,
  CheckCircle,
  FileText,
} from "lucide-react";

type TipoPieza = "reconocimiento" | "prototipo" | "serie";
type Tamano = "pequeno" | "mediano" | "grande";
type Material = "pla" | "plaPremium" | "resina" | "petg";
type Color = "blanco" | "negro" | "gris" | "personalizado";
type Acabado = "mate" | "brillante" | "texturizado";

const precioBase: Record<TipoPieza, number> = {
  reconocimiento: 150,
  prototipo: 200,
  serie: 120,
};

const multiplicadorTamano: Record<Tamano, number> = {
  pequeno: 1,
  mediano: 1.8,
  grande: 3,
};

const multiplicadorMaterial: Record<Material, number> = {
  pla: 1,
  plaPremium: 1.3,
  resina: 2,
  petg: 1.5,
};

const multiplicadorAcabado: Record<Acabado, number> = {
  mate: 1,
  brillante: 1.15,
  texturizado: 1.2,
};

const costoDiseno = 800;
const costoUrgencia = 500;
const descuentoVolumen = 0.1; // 10% en +50 piezas

const tiposPieza = [
  {
    value: "reconocimiento",
    label: "Reconocimiento/Trofeo",
    icon: Trophy,
    desc: "Premios, placas y trofeos personalizados",
  },
  {
    value: "prototipo",
    label: "Prototipo",
    icon: Cog,
    desc: "Validación de diseños y funcionalidad",
  },
  {
    value: "serie",
    label: "Producción en serie",
    icon: Factory,
    desc: "Fabricación de piezas idénticas en volumen",
  },
];

const materiales = [
  {
    value: "pla",
    label: "PLA Estándar",
    desc: "Económico, ideal para piezas decorativas y prototipos visuales",
  },
  {
    value: "plaPremium",
    label: "PLA Premium",
    desc: "Mayor resistencia y mejor acabado superficial",
  },
  {
    value: "resina",
    label: "Resina HD",
    desc: "Alta definición, perfecto para detalles finos y miniaturas",
  },
  {
    value: "petg",
    label: "PETG Industrial",
    desc: "Resistente a impactos y temperaturas, uso funcional",
  },
];

const colores = [
  { value: "blanco", label: "Blanco", hex: "#ffffff" },
  { value: "negro", label: "Negro", hex: "#1a1a1a" },
  { value: "gris", label: "Gris", hex: "#6b7280" },
  { value: "personalizado", label: "Personalizado", hex: "linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1)" },
];

const acabados = [
  { value: "mate", label: "Mate", desc: "Acabado suave sin brillo" },
  { value: "brillante", label: "Brillante", desc: "Superficie pulida con brillo" },
  { value: "texturizado", label: "Texturizado", desc: "Textura táctil especial" },
];

const WHATSAPP_NUMBER = "526145524881";

export default function Cotizador() {
  const [tipoPieza, setTipoPieza] = useState<TipoPieza>("reconocimiento");
  const [cantidad, setCantidad] = useState(10);
  const [tamano, setTamano] = useState<Tamano>("mediano");
  const [material, setMaterial] = useState<Material>("pla");
  const [color, setColor] = useState<Color>("blanco");
  const [acabado, setAcabado] = useState<Acabado>("mate");
  const [tieneDiseno, setTieneDiseno] = useState(true);
  const [esUrgente, setEsUrgente] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showTooltip, setShowTooltip] = useState<string | null>(null);

  const { precioUnitario, precioTotal, precioMin, precioMax, diasEntrega, tieneDescuento } = useMemo(() => {
    const baseUnitario =
      precioBase[tipoPieza] *
      multiplicadorTamano[tamano] *
      multiplicadorMaterial[material] *
      multiplicadorAcabado[acabado];

    const tieneDesc = cantidad >= 50;
    const descuento = tieneDesc ? descuentoVolumen : 0;
    const unitarioConDescuento = baseUnitario * (1 - descuento);

    const subtotal = unitarioConDescuento * cantidad;
    const costoExtra = (tieneDiseno ? 0 : costoDiseno) + (esUrgente ? costoUrgencia : 0);
    const total = subtotal + costoExtra;

    let dias = 5;
    if (cantidad > 50) dias = 10;
    else if (cantidad > 20) dias = 7;
    if (tipoPieza === "serie") dias += 2;
    if (esUrgente) dias = Math.max(2, Math.floor(dias / 2));

    return {
      precioUnitario: Math.round(unitarioConDescuento),
      precioTotal: Math.round(total),
      precioMin: Math.round(total * 0.9),
      precioMax: Math.round(total * 1.2),
      diasEntrega: dias,
      tieneDescuento: tieneDesc,
    };
  }, [tipoPieza, cantidad, tamano, material, acabado, tieneDiseno, esUrgente]);

  const getWhatsAppMessage = () => {
    const mensaje = `¡Hola! Me interesa cotizar:
- Tipo: ${tiposPieza.find(t => t.value === tipoPieza)?.label}
- Cantidad: ${cantidad} piezas
- Tamaño: ${tamano === "pequeno" ? "Pequeño" : tamano === "mediano" ? "Mediano" : "Grande"}
- Material: ${materiales.find(m => m.value === material)?.label}
- Color: ${colores.find(c => c.value === color)?.label}
- Acabado: ${acabados.find(a => a.value === acabado)?.label}
- Diseño 3D: ${tieneDiseno ? "Ya tengo" : "Necesito"}
- Urgente: ${esUrgente ? "Sí" : "No"}
- Estimado: $${precioMin.toLocaleString()} - $${precioMax.toLocaleString()} MXN`;
    return encodeURIComponent(mensaje);
  };

  return (
    <section
      id="cotizador"
      className="py-20 md:py-28 bg-gradient-to-b from-[#0a0a0a] to-[#141414]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-6">
            <Calculator size={18} className="text-white" />
            <span className="text-sm text-[#a0a0a0]">
              Cotizador Interactivo
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 font-display uppercase tracking-wide">
            Cotiza tu proyecto
          </h2>
          <p className="text-[#a0a0a0] text-lg">
            Obtén un estimado en segundos
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-[#141414] border border-white/10 rounded-2xl p-6 md:p-10 shadow-subtle"
        >
          {/* Tipo de pieza */}
          <div className="mb-8">
            <label className="block text-white font-medium mb-4">
              ¿Qué tipo de pieza necesitas?
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {tiposPieza.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setTipoPieza(option.value as TipoPieza)}
                  className={`p-4 rounded-xl border text-left transition-all duration-200 ${
                    tipoPieza === option.value
                      ? "bg-white text-[#0a0a0a] border-white"
                      : "bg-transparent text-[#a0a0a0] border-white/10 hover:border-white/30"
                  }`}
                >
                  <option.icon
                    size={24}
                    className={`mb-2 ${tipoPieza === option.value ? "text-[#0a0a0a]" : "text-white"}`}
                  />
                  <p className={`font-medium text-sm ${tipoPieza === option.value ? "text-[#0a0a0a]" : "text-white"}`}>
                    {option.label}
                  </p>
                  <p className={`text-xs mt-1 ${tipoPieza === option.value ? "text-[#0a0a0a]/70" : "text-[#a0a0a0]"}`}>
                    {option.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Cantidad con barra de progreso visual */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <label className="text-white font-medium">
                Cantidad:{" "}
                <span className="text-[#a0a0a0]">{cantidad} piezas</span>
              </label>
              {cantidad >= 50 && (
                <span className="text-green-400 text-sm flex items-center gap-1">
                  <CheckCircle size={14} />
                  10% descuento aplicado
                </span>
              )}
            </div>
            <div className="relative">
              <input
                type="range"
                min="1"
                max="100"
                value={cantidad}
                onChange={(e) => setCantidad(Number(e.target.value))}
                className="w-full"
              />
              <div
                className="absolute top-0 left-0 h-1.5 bg-white/30 rounded-full pointer-events-none"
                style={{ width: `${cantidad}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-[#a0a0a0] mt-2">
              <span>1</span>
              <span>25</span>
              <span className="text-green-400">50+ (10% dto.)</span>
              <span>75</span>
              <span>100+</span>
            </div>
          </div>

          {/* Tamaño */}
          <div className="mb-8">
            <label className="block text-white font-medium mb-4">
              Tamaño aproximado:
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: "pequeno", label: "Pequeño", size: "<10cm", visual: "h-8" },
                { value: "mediano", label: "Mediano", size: "10-20cm", visual: "h-12" },
                { value: "grande", label: "Grande", size: ">20cm", visual: "h-16" },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setTamano(option.value as Tamano)}
                  className={`p-4 rounded-xl border text-center transition-all duration-200 ${
                    tamano === option.value
                      ? "bg-white text-[#0a0a0a] border-white"
                      : "bg-transparent text-[#a0a0a0] border-white/10 hover:border-white/30"
                  }`}
                >
                  <div className={`${option.visual} w-8 mx-auto mb-2 rounded ${tamano === option.value ? "bg-[#0a0a0a]/20" : "bg-white/10"}`} />
                  <p className={`font-medium text-sm ${tamano === option.value ? "text-[#0a0a0a]" : "text-white"}`}>
                    {option.label}
                  </p>
                  <p className={`text-xs ${tamano === option.value ? "text-[#0a0a0a]/70" : "text-[#a0a0a0]"}`}>
                    {option.size}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Material con tooltips */}
          <div className="mb-8">
            <label className="block text-white font-medium mb-4">
              Material:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {materiales.map((mat) => (
                <button
                  key={mat.value}
                  onClick={() => setMaterial(mat.value as Material)}
                  onMouseEnter={() => setShowTooltip(mat.value)}
                  onMouseLeave={() => setShowTooltip(null)}
                  className={`p-4 rounded-xl border text-left transition-all duration-200 relative ${
                    material === mat.value
                      ? "bg-white text-[#0a0a0a] border-white"
                      : "bg-transparent text-[#a0a0a0] border-white/10 hover:border-white/30"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-medium ${material === mat.value ? "text-[#0a0a0a]" : "text-white"}`}>
                      {mat.label}
                    </span>
                    <Info size={16} className={material === mat.value ? "text-[#0a0a0a]/50" : "text-[#a0a0a0]"} />
                  </div>
                  <p className={`text-xs mt-1 ${material === mat.value ? "text-[#0a0a0a]/70" : "text-[#a0a0a0]"}`}>
                    {mat.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Color */}
          <div className="mb-8">
            <label className="block text-white font-medium mb-4">
              Color:
            </label>
            <div className="flex flex-wrap gap-3">
              {colores.map((c) => (
                <button
                  key={c.value}
                  onClick={() => setColor(c.value as Color)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-200 ${
                    color === c.value
                      ? "bg-white text-[#0a0a0a] border-white"
                      : "bg-transparent text-[#a0a0a0] border-white/10 hover:border-white/30"
                  }`}
                >
                  <div
                    className="w-5 h-5 rounded-full border border-white/20"
                    style={{ background: c.hex }}
                  />
                  <span className={`text-sm font-medium ${color === c.value ? "text-[#0a0a0a]" : "text-white"}`}>
                    {c.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Acabado */}
          <div className="mb-8">
            <label className="block text-white font-medium mb-4">
              Acabado:
            </label>
            <div className="grid grid-cols-3 gap-3">
              {acabados.map((a) => (
                <button
                  key={a.value}
                  onClick={() => setAcabado(a.value as Acabado)}
                  className={`p-3 rounded-xl border text-center transition-all duration-200 ${
                    acabado === a.value
                      ? "bg-white text-[#0a0a0a] border-white"
                      : "bg-transparent text-[#a0a0a0] border-white/10 hover:border-white/30"
                  }`}
                >
                  <p className={`font-medium text-sm ${acabado === a.value ? "text-[#0a0a0a]" : "text-white"}`}>
                    {a.label}
                  </p>
                  <p className={`text-xs mt-1 ${acabado === a.value ? "text-[#0a0a0a]/70" : "text-[#a0a0a0]"}`}>
                    {a.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Diseño 3D */}
          <div className="mb-8">
            <label className="block text-white font-medium mb-4">
              ¿Tienes el diseño 3D listo?
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() => setTieneDiseno(true)}
                className={`p-4 rounded-xl border text-left transition-all duration-200 ${
                  tieneDiseno
                    ? "bg-white text-[#0a0a0a] border-white"
                    : "bg-transparent text-[#a0a0a0] border-white/10 hover:border-white/30"
                }`}
              >
                <FileText size={20} className={`mb-2 ${tieneDiseno ? "text-[#0a0a0a]" : "text-white"}`} />
                <p className={`font-medium text-sm ${tieneDiseno ? "text-[#0a0a0a]" : "text-white"}`}>
                  Sí, tengo archivo STL/OBJ
                </p>
                <p className={`text-xs mt-1 ${tieneDiseno ? "text-[#0a0a0a]/70" : "text-[#a0a0a0]"}`}>
                  Listo para producción
                </p>
              </button>
              <button
                onClick={() => setTieneDiseno(false)}
                className={`p-4 rounded-xl border text-left transition-all duration-200 ${
                  !tieneDiseno
                    ? "bg-white text-[#0a0a0a] border-white"
                    : "bg-transparent text-[#a0a0a0] border-white/10 hover:border-white/30"
                }`}
              >
                <Cog size={20} className={`mb-2 ${!tieneDiseno ? "text-[#0a0a0a]" : "text-white"}`} />
                <p className={`font-medium text-sm ${!tieneDiseno ? "text-[#0a0a0a]" : "text-white"}`}>
                  No, necesito diseño
                </p>
                <p className={`text-xs mt-1 ${!tieneDiseno ? "text-[#0a0a0a]/70" : "text-[#a0a0a0]"}`}>
                  +$800 MXN por diseño
                </p>
              </button>
            </div>
          </div>

          {/* Opción de urgencia */}
          <div className="mb-8">
            <button
              onClick={() => setEsUrgente(!esUrgente)}
              className={`w-full p-4 rounded-xl border flex items-center justify-between transition-all duration-200 ${
                esUrgente
                  ? "bg-yellow-500/20 border-yellow-500/50 text-yellow-400"
                  : "bg-transparent border-white/10 text-[#a0a0a0] hover:border-white/30"
              }`}
            >
              <div className="flex items-center gap-3">
                <Zap size={24} className={esUrgente ? "text-yellow-400" : "text-white"} />
                <div className="text-left">
                  <p className={`font-medium ${esUrgente ? "text-yellow-400" : "text-white"}`}>
                    Entrega Express
                  </p>
                  <p className="text-xs text-[#a0a0a0]">
                    Reduce el tiempo de entrega a la mitad (+$500 MXN)
                  </p>
                </div>
              </div>
              <div className={`w-12 h-6 rounded-full transition-colors ${esUrgente ? "bg-yellow-500" : "bg-white/10"}`}>
                <div className={`w-5 h-5 rounded-full bg-white transform transition-transform mt-0.5 ${esUrgente ? "translate-x-6 ml-0.5" : "translate-x-0.5"}`} />
              </div>
            </button>
          </div>

          {/* Divider */}
          <div className="border-t border-white/10 my-8" />

          {/* Resumen de selección */}
          <div className="bg-[#1a1a1a] rounded-xl p-4 mb-6">
            <p className="text-[#a0a0a0] text-sm mb-3">Resumen de tu selección:</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-white/10 rounded-full text-xs text-white">
                {tiposPieza.find(t => t.value === tipoPieza)?.label}
              </span>
              <span className="px-3 py-1 bg-white/10 rounded-full text-xs text-white">
                {cantidad} piezas
              </span>
              <span className="px-3 py-1 bg-white/10 rounded-full text-xs text-white">
                {tamano === "pequeno" ? "Pequeño" : tamano === "mediano" ? "Mediano" : "Grande"}
              </span>
              <span className="px-3 py-1 bg-white/10 rounded-full text-xs text-white">
                {materiales.find(m => m.value === material)?.label}
              </span>
              <span className="px-3 py-1 bg-white/10 rounded-full text-xs text-white">
                {colores.find(c => c.value === color)?.label}
              </span>
              <span className="px-3 py-1 bg-white/10 rounded-full text-xs text-white">
                {acabados.find(a => a.value === acabado)?.label}
              </span>
              {!tieneDiseno && (
                <span className="px-3 py-1 bg-blue-500/20 rounded-full text-xs text-blue-400">
                  +Diseño 3D
                </span>
              )}
              {esUrgente && (
                <span className="px-3 py-1 bg-yellow-500/20 rounded-full text-xs text-yellow-400">
                  Express
                </span>
              )}
              {tieneDescuento && (
                <span className="px-3 py-1 bg-green-500/20 rounded-full text-xs text-green-400">
                  -10% volumen
                </span>
              )}
            </div>
          </div>

          {/* Resultado con animación */}
          <div className="bg-[#1a1a1a] rounded-xl p-6 mb-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="text-center sm:text-left">
                <p className="text-[#a0a0a0] text-sm mb-1">Precio unitario:</p>
                <motion.p
                  key={precioUnitario}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xl font-bold text-white font-display"
                >
                  ${precioUnitario.toLocaleString()} MXN
                </motion.p>
              </div>
              <div className="text-center">
                <p className="text-[#a0a0a0] text-sm mb-1">Estimado total:</p>
                <motion.p
                  key={precioMin}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-2xl md:text-3xl font-bold text-white font-display"
                >
                  ${precioMin.toLocaleString()} - ${precioMax.toLocaleString()}
                </motion.p>
                <p className="text-xs text-[#a0a0a0]">MXN</p>
              </div>
              <div className="text-center sm:text-right">
                <p className="text-[#a0a0a0] text-sm mb-1">Entrega:</p>
                <motion.p
                  key={diasEntrega}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xl font-semibold text-white flex items-center justify-center sm:justify-end gap-2"
                >
                  {esUrgente && <Zap size={18} className="text-yellow-400" />}
                  {diasEntrega}-{diasEntrega + 2} días
                </motion.p>
                <p className="text-xs text-[#a0a0a0]">hábiles</p>
              </div>
            </div>
          </div>

          {/* CTAs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              onClick={() => setShowModal(true)}
              className="w-full bg-white text-[#0a0a0a] py-4 rounded-xl font-semibold text-lg hover:bg-[#f5f5f5] transition-colors duration-200"
            >
              Solicitar cotización exacta
            </button>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${getWhatsAppMessage()}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-green-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-green-500 transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <MessageCircle size={20} />
              WhatsApp directo
            </a>
          </div>

          <p className="text-center text-[#a0a0a0] text-xs mt-4">
            * Precios aproximados. Cotización final al revisar tu diseño
          </p>
        </motion.div>
      </div>

      {/* Modal de contacto */}
      <AnimatePresence>
        {showModal && (
          <ContactModal
            onClose={() => setShowModal(false)}
            resumen={{
              tipo: tiposPieza.find(t => t.value === tipoPieza)?.label || "",
              cantidad,
              tamano,
              material: materiales.find(m => m.value === material)?.label || "",
              color: colores.find(c => c.value === color)?.label || "",
              acabado: acabados.find(a => a.value === acabado)?.label || "",
              tieneDiseno,
              esUrgente,
              precioMin,
              precioMax,
            }}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

interface ContactModalProps {
  onClose: () => void;
  resumen: {
    tipo: string;
    cantidad: number;
    tamano: string;
    material: string;
    color: string;
    acabado: string;
    tieneDiseno: boolean;
    esUrgente: boolean;
    precioMin: number;
    precioMax: number;
  };
}

function ContactModal({ onClose, resumen }: ContactModalProps) {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    descripcion: "",
  });
  const [archivo, setArchivo] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [archivoError, setArchivoError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const validExtensions = [".stl", ".obj", ".step", ".stp", ".3mf", ".iges", ".igs"];
      const extension = file.name.toLowerCase().substring(file.name.lastIndexOf("."));

      if (!validExtensions.includes(extension)) {
        setArchivoError("Formato no válido. Usa STL, OBJ, STEP, 3MF o IGES");
        setArchivo(null);
        return;
      }

      if (file.size > 50 * 1024 * 1024) {
        setArchivoError("El archivo excede 50MB");
        setArchivo(null);
        return;
      }

      setArchivoError(null);
      setArchivo(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="bg-[#141414] border border-white/10 rounded-2xl p-6 md:p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white">
            Solicitar cotización
          </h3>
          <button
            onClick={onClose}
            className="p-2 text-[#a0a0a0] hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Resumen en modal */}
        <div className="bg-[#1a1a1a] rounded-xl p-4 mb-6">
          <p className="text-[#a0a0a0] text-sm mb-2">Tu selección:</p>
          <div className="text-white text-sm space-y-1">
            <p><span className="text-[#a0a0a0]">Tipo:</span> {resumen.tipo}</p>
            <p><span className="text-[#a0a0a0]">Cantidad:</span> {resumen.cantidad} piezas</p>
            <p><span className="text-[#a0a0a0]">Material:</span> {resumen.material} / {resumen.acabado}</p>
            <p className="font-bold text-lg mt-2">
              Estimado: ${resumen.precioMin.toLocaleString()} - ${resumen.precioMax.toLocaleString()} MXN
            </p>
          </div>
        </div>

        {submitted ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Send size={32} className="text-green-400" />
            </div>
            <h4 className="text-xl font-semibold text-white mb-2">
              ¡Solicitud enviada!
            </h4>
            <p className="text-[#a0a0a0]">
              Te contactaremos en menos de 24 horas con tu cotización exacta.
            </p>
            <button
              onClick={onClose}
              className="mt-6 px-6 py-3 bg-white text-[#0a0a0a] rounded-xl font-semibold hover:bg-[#f5f5f5] transition-colors"
            >
              Cerrar
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-[#a0a0a0] mb-2">
                Nombre completo
              </label>
              <input
                type="text"
                required
                value={formData.nombre}
                onChange={(e) =>
                  setFormData({ ...formData, nombre: e.target.value })
                }
                className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#a0a0a0]/50"
                placeholder="Tu nombre"
              />
            </div>

            <div>
              <label className="block text-sm text-[#a0a0a0] mb-2">
                Email
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#a0a0a0]/50"
                placeholder="tu@email.com"
              />
            </div>

            <div>
              <label className="block text-sm text-[#a0a0a0] mb-2">
                Teléfono (WhatsApp)
              </label>
              <input
                type="tel"
                required
                value={formData.telefono}
                onChange={(e) =>
                  setFormData({ ...formData, telefono: e.target.value })
                }
                className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#a0a0a0]/50"
                placeholder="+52 xxx xxx xxxx"
              />
            </div>

            <div>
              <label className="block text-sm text-[#a0a0a0] mb-2">
                Descripción del proyecto
              </label>
              <textarea
                required
                value={formData.descripcion}
                onChange={(e) =>
                  setFormData({ ...formData, descripcion: e.target.value })
                }
                rows={3}
                className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#a0a0a0]/50 resize-none"
                placeholder="Cuéntanos sobre tu proyecto..."
              />
            </div>

            <div>
              <label className="block text-sm text-[#a0a0a0] mb-2">
                Archivo 3D (opcional)
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept=".stl,.obj,.step,.stp,.3mf,.iges,.igs"
                onChange={handleFileChange}
                className="hidden"
              />
              <div
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-colors ${
                  archivo
                    ? "border-green-500/50 bg-green-500/10"
                    : archivoError
                    ? "border-red-500/50 bg-red-500/10"
                    : "border-white/10 hover:border-white/20"
                }`}
              >
                {archivo ? (
                  <div className="flex items-center justify-center gap-2 text-green-400">
                    <CheckCircle size={20} />
                    <span className="text-sm">{archivo.name}</span>
                  </div>
                ) : (
                  <>
                    <Upload size={24} className="text-[#a0a0a0] mx-auto mb-2" />
                    <p className="text-sm text-[#a0a0a0]">
                      Haz clic para subir STL, OBJ, STEP o 3MF
                    </p>
                    <p className="text-xs text-[#a0a0a0]/60 mt-1">
                      Máx 50MB
                    </p>
                  </>
                )}
                {archivoError && (
                  <p className="text-xs text-red-400 mt-2">{archivoError}</p>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-white text-[#0a0a0a] py-4 rounded-xl font-semibold text-lg hover:bg-[#f5f5f5] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-[#0a0a0a]/30 border-t-[#0a0a0a] rounded-full animate-spin" />
                  Enviando...
                </>
              ) : (
                "Enviar y recibir cotización en 24hrs"
              )}
            </button>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
}

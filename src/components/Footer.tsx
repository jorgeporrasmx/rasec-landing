"use client";

import Link from "next/link";
import Image from "next/image";
import { Facebook } from "lucide-react";

const footerLinks = {
  navegacion: [
    { label: "Servicios", href: "#servicios" },
    { label: "Cotizador", href: "#cotizador" },
    { label: "Portafolio", href: "#portafolio" },
    { label: "FAQ", href: "#faq" },
  ],
};

const socialLinks = [
  { icon: Facebook, href: "https://www.facebook.com/profile.php?id=61575685498498", label: "Facebook" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3 mb-4">
              <Image
                src="/logo-rasec.svg"
                alt="RASEC Logo"
                width={36}
                height={32}
                className="h-8 w-auto invert"
              />
              <span className="text-2xl font-bold text-white tracking-wide font-display uppercase">
                RASEC
              </span>
            </Link>
            <p className="text-[#a0a0a0] text-sm leading-relaxed mb-6">
              Tu aliado en impresión 3D profesional. Fabricamos reconocimientos,
              prototipos y piezas industriales con la más alta calidad.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center text-[#a0a0a0] hover:text-white hover:bg-white/10 transition-all"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold mb-4">Navegación</h4>
            <ul className="space-y-3">
              {footerLinks.navegacion.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[#a0a0a0] hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm">
              <li className="text-[#a0a0a0]">
                <span className="block text-white/70 mb-1">Ubicación</span>
                Ciudad de México, México
              </li>
              <li className="text-[#a0a0a0]">
                <span className="block text-white/70 mb-1">Email</span>
                <a
                  href="mailto:contacto@rasec.mx"
                  className="hover:text-white transition-colors"
                >
                  contacto@rasec.mx
                </a>
              </li>
              <li className="text-[#a0a0a0]">
                <span className="block text-white/70 mb-1">Teléfono</span>
                <a
                  href="tel:+526145524881"
                  className="hover:text-white transition-colors"
                >
                  +52 614 552 4881
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white font-semibold mb-4">Horario</h4>
            <ul className="space-y-3 text-sm text-[#a0a0a0]">
              <li>
                <span className="block text-white/70 mb-1">Lunes - Viernes</span>
                9:00 AM - 6:00 PM
              </li>
              <li>
                <span className="block text-white/70 mb-1">Sábados</span>
                10:00 AM - 2:00 PM
              </li>
              <li>
                <span className="block text-white/70 mb-1">Domingos</span>
                Cerrado
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#a0a0a0] text-sm">
            © {new Date().getFullYear()} RASEC. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-sm">
            <Link
              href="/privacidad"
              className="text-[#a0a0a0] hover:text-white transition-colors"
            >
              Política de Privacidad
            </Link>
            <Link
              href="/terminos"
              className="text-[#a0a0a0] hover:text-white transition-colors"
            >
              Términos y Condiciones
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

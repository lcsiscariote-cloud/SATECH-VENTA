import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-white border-t border-slate-200 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">¿Listo para escalar tu negocio?</h2>
            <p className="text-slate-600 mb-8">
                Agenda una demo completa con nuestro equipo comercial y empieza a generar ingresos con NOVA.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a
                    href="mailto:ventas@nova.com"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium"
                >
                    <Mail size={18} /> Enviar Correo
                </a>
                <button className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-500 transition-colors font-medium">
                    <Phone size={18} /> Contactar por WhatsApp
                </button>
            </div>
        </div>

        <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
                <img src="/nova-logo.png" alt="Nova Logo" className="w-8 h-8 rounded-lg shadow-sm" />
                <span className="font-bold text-slate-900">NOVA</span>
            </div>
            <p className="text-sm text-slate-500">
                © {new Date().getFullYear()} NOVA GPS Solutions. Todos los derechos reservados.
            </p>
            <div className="flex gap-4 text-sm text-slate-500">
                <a href="#" className="hover:text-blue-600">Términos</a>
                <a href="#" className="hover:text-blue-600">Privacidad</a>
            </div>
        </div>
      </div>
    </footer>
  );
};

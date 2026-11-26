import { Metadata } from "next";
import DemoForm from "@/components/DemoForm";

export const metadata: Metadata = {
  title: "Demo Gratis — Plan Max por 7 días | DODAVerify AVC",
  description:
    "Solicita acceso gratuito al sistema de Avisos de Cruce (AVC) de DODAVerify. Recibe alertas automáticas cuando tus DODAs cruzan la frontera.",
  keywords: ["AVC", "DODA", "Aviso de Cruce", "demo", "prueba gratis", "aduana", "SAT"],
};

export default function DemoPage() {
  return (
    <>
      <header className="border-b border-slate-800 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <a href="/" className="font-semibold text-white text-sm tracking-tight hover:text-slate-200 transition-colors">
            DODAScanner
          </a>
          <span className="text-sm font-medium text-emerald-400">
            Demo Gratis
          </span>
        </div>
      </header>

      <main className="flex-1 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-2xl mx-auto px-4 py-8 sm:py-16">
          {/* Hero */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-medium mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Plan Max — 7 días gratis
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
              Prueba AVC sin compromiso
            </h1>
            <p className="text-slate-600 text-lg max-w-lg mx-auto">
              Recibe alertas automáticas por email y WhatsApp cuando tus DODAs cruzan la frontera mexicana.
            </p>
          </div>

          {/* Features */}
          <div className="grid sm:grid-cols-3 gap-4 mb-10">
            <div className="bg-white border border-slate-200 rounded-xl p-4 text-center">
              <div className="w-10 h-10 mx-auto mb-3 rounded-lg bg-blue-100 flex items-center justify-center">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <h3 className="font-semibold text-slate-900 text-sm mb-1">Alertas en tiempo real</h3>
              <p className="text-slate-500 text-xs">Notificaciones instantáneas de cruce</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4 text-center">
              <div className="w-10 h-10 mx-auto mb-3 rounded-lg bg-emerald-100 flex items-center justify-center">
                <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-slate-900 text-sm mb-1">Verificación automática</h3>
              <p className="text-slate-500 text-xs">Validamos tus DODAs con el SAT</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4 text-center">
              <div className="w-10 h-10 mx-auto mb-3 rounded-lg bg-purple-100 flex items-center justify-center">
                <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="font-semibold text-slate-900 text-sm mb-1">Email + WhatsApp</h3>
              <p className="text-slate-500 text-xs">Elige cómo quieres ser notificado</p>
            </div>
          </div>

          {/* Form */}
          <DemoForm />

          {/* Trust signals */}
          <div className="mt-10 text-center">
            <p className="text-slate-400 text-xs mb-2">Sin tarjeta de crédito requerida</p>
            <div className="flex items-center justify-center gap-4 text-slate-400 text-xs">
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                SSL seguro
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Datos protegidos
              </span>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-100 py-6 bg-white">
        <div className="flex flex-col items-center justify-center gap-2 text-xs text-slate-400 text-center px-4">
          <p>DODAVerify — Sistema de verificación y alertas para comercio exterior</p>
          <a
            href="/"
            className="hover:text-slate-600 underline underline-offset-2 transition-colors"
          >
            Volver al escáner gratuito
          </a>
        </div>
      </footer>
    </>
  );
}

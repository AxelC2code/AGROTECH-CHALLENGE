import { alliados } from '../data/allies';

// Componente de Aliados Estratégicos en Cuadrícula Interactiva (Sin carrusel duplicado)
export function AlliesMarquee() {
  return (
    <section id="aliados" className="w-full py-12 sm:py-16 overflow-hidden relative z-20">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-8">
        
        {/* Título de la sección */}
        <div className="flex flex-col items-center justify-center mb-8 sm:mb-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs font-tech font-bold uppercase tracking-widest text-emerald-200 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#C11776] animate-pulse"></span>
            <span>Ecosistema de Innovación</span>
            <span className="w-2 h-2 rounded-full bg-[#C11776] animate-pulse"></span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl tracking-wide uppercase text-white drop-shadow-md">
            ALIADOS ESTRATÉGICOS <span className="text-[#C11776]">.</span>
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-white/80 max-w-lg font-sans">
            Agradecemos a cada institución, empresa y comunidad que apostó por el desarrollo del talento joven y la tecnología en el sector agro.
          </p>
        </div>

        {/* Grid Elegante de Aliados con Acceso Directo */}
        <div className="grid grid-cols-2 min-[480px]:grid-cols-3 sm:grid-cols-3 md:grid-cols-5 gap-3.5 sm:gap-4">
          {alliados.map((aliado) => (
            <a
              key={aliado.id}
              href={aliado.url || '#'}
              target={aliado.url && aliado.url !== '#' ? '_blank' : undefined}
              rel={aliado.url && aliado.url !== '#' ? 'noopener noreferrer' : undefined}
              title={`Visitar ${aliado.name} (${aliado.category || 'Aliado Oficial'})`}
              className="group p-4 sm:p-5 rounded-2xl bg-white/90 hover:bg-white text-[#1E4B14] border border-white/70 shadow-md hover:shadow-2xl transition-all duration-300 hover:scale-[1.03] active:scale-95 flex flex-col items-center text-center justify-between gap-3 cursor-pointer"
            >
              <div className="h-12 sm:h-14 w-full flex items-center justify-center">
                <img
                  src={aliado.logo}
                  alt={aliado.name}
                  className="max-h-full max-w-[120px] object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="w-full flex flex-col items-center">
                <span className="text-xs font-tech font-bold uppercase tracking-tight text-[#1E4B14] group-hover:text-[#C11776] line-clamp-1 transition-colors">
                  {aliado.name}
                </span>
                {aliado.category && (
                  <span className="text-[10px] text-gray-500 font-sans mt-0.5 line-clamp-1">
                    {aliado.category}
                  </span>
                )}
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}

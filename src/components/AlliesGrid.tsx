import { alliados } from '../data/allies';

export function AlliesGrid() {
  return (
    <section id="aliados" className="w-full py-12 sm:py-16 px-4 sm:px-8 z-20 relative max-w-6xl mx-auto">
      {/* Título de la sección */}
      <div className="flex flex-col items-center justify-center mb-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[11px] font-tech font-bold uppercase tracking-widest text-emerald-300 mb-2">
          <span>Ecosistema de Innovación</span>
        </div>

        <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl tracking-wide uppercase text-white drop-shadow-sm">
          ALIADOS ESTRATÉGICOS <span className="text-[#C11776]">.</span>
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm text-white/70 max-w-md font-sans">
          Instituciones y comunidades que hicieron posible este evento.
        </p>
      </div>

      {/* Grid Elegante de Aliados */}
      <div className="grid grid-cols-2 min-[480px]:grid-cols-3 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
        {alliados.map((aliado) => (
          <a
            key={aliado.id}
            href={aliado.url || '#'}
            target={aliado.url && aliado.url !== '#' ? '_blank' : undefined}
            rel={aliado.url && aliado.url !== '#' ? 'noopener noreferrer' : undefined}
            title={`Visitar ${aliado.name}`}
            className="group p-4 rounded-2xl bg-white/90 hover:bg-white text-[#1E4B14] border border-white/70 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.03] active:scale-95 flex flex-col items-center text-center justify-between gap-2.5 cursor-pointer"
          >
            <div className="h-12 w-full flex items-center justify-center">
              <img
                src={aliado.logo}
                alt={aliado.name}
                className="max-h-full max-w-[110px] object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300 group-hover:scale-105"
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
    </section>
  );
}

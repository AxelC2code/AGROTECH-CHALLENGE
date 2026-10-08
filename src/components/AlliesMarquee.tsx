export interface Ally {
  id: string;
  name: string;
  logo: string;
  url?: string;
}

/**
 * Array escalable de Aliados Estratégicos.
 * Para agregar un nuevo aliado, simplemente añade un nuevo objeto a este array.
 */
export const alliados: Ally[] = [
  {
    id: 'aneic',
    name: 'ANEIC',
    logo: '/ANEIC.png',
  },
  {
    id: 'dijkstraidos',
    name: 'DIJKSTRAIDOS',
    logo: '/DIJKSTRAIDOS.png',
  },
  {
    id: 'ing-empresarial',
    name: 'ING EMPRESARIAL',
    logo: '/ING%20EMPRESARIAL.png',
  },
  {
    id: 'itnova',
    name: 'ITNOVA+',
    logo: '/ITNOVA+.png',
  },
  {
    id: 'lead-upn-trujillo',
    name: 'LEAD UPN TRUJILLO',
    logo: '/LEAD%20UPN%20TRUJILLO.png',
  },
  {
    id: 'peru-tech-week',
    name: 'PERU TECH WEEK',
    logo: '/PERU-TECH-WEEK.png',
  },
  {
    id: 'upn-eureka',
    name: 'UPN EUREKA',
    logo: '/UPN%20EUREKA.png',
  },
];

export function AlliesMarquee() {
  return (
    <section className="w-full py-5 sm:py-8 overflow-hidden relative z-10 border-y border-green-500/20 bg-black/60 backdrop-blur-md">
      {/* Header Cyberpunk del Marquee */}
      <div className="flex justify-center mb-3 sm:mb-4 px-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded border border-purple-500/40 bg-purple-500/10 text-purple-300 text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] font-bold shadow-[0_0_15px_rgba(168,85,247,0.25)]">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse"></span>
          <span>// ALIADOS ESTRATÉGICOS // NETWORK</span>
          <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
        </div>
      </div>

      {/* Contenedor Principal con Máscara de Gradiente para desvanecer bordes */}
      <div
        className="w-full overflow-hidden select-none [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        }}
      >
        {/* Contenedor flexible con animación continua e ininterrumpida (Sin hover:pause) */}
        <div className="flex whitespace-nowrap w-max animate-marquee-infinite animate-[marquee_30s_linear_infinite] py-1">
          {/* Renderizado doble del array para garantizar bucle infinito sin saltos */}
          {[...alliados, ...alliados].map((aliado, index) => (
            <div
              key={`${aliado.id}-${index}`}
              className="inline-flex items-center shrink-0"
            >
              {/* Tarjeta de Aliado: Alto contraste con contenedor blanco para logos y texto brillante */}
              <div className="inline-flex items-center gap-3 sm:gap-4 px-3.5 sm:px-4 py-2 sm:py-2.5 mx-1.5 sm:mx-2 rounded-xl bg-zinc-950/90 border border-green-500/40 shadow-[0_0_15px_rgba(34,197,94,0.18)] hover:border-purple-500/70 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all">
                {/* Contenedor del Logo con fondo blanco para máximo contraste */}
                {aliado.logo && (
                  <div className="h-10 sm:h-12 md:h-14 px-2 sm:px-3 py-1 bg-white rounded-lg flex items-center justify-center shrink-0 shadow-md border border-white/40">
                    <img
                      src={aliado.logo}
                      alt={aliado.name}
                      className="h-8 sm:h-9 md:h-11 w-auto max-w-[100px] sm:max-w-[130px] md:max-w-[150px] object-contain"
                      loading="lazy"
                    />
                  </div>
                )}
                {/* Nombre de la empresa con tipografía monoespaciada en alto contraste */}
                <div className="flex flex-col">
                  <span className="font-mono text-white text-xs sm:text-sm md:text-base tracking-wider uppercase font-extrabold drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
                    {aliado.name}
                  </span>
                  <span className="font-mono text-[9px] sm:text-[10px] text-green-400/90 tracking-widest uppercase font-semibold">
                    PARTNER_OFICIAL
                  </span>
                </div>
              </div>

              {/* Separador Tecnológico Cyberpunk */}
              <span
                className="text-purple-400 font-mono font-black text-sm sm:text-base md:text-xl select-none px-2 sm:px-3 drop-shadow-[0_0_8px_rgba(168,85,247,0.7)]"
                aria-hidden="true"
              >
                //
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

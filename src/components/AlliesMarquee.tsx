export interface Ally {
  id: string;
  name: string;
  logo: string;
  url?: string;
}

export const alliados: Ally[] = [
  {
    id: 'peru-tech-week',
    name: 'PERU TECH WEEK',
    logo: '/PERU-TECH-WEEK.png',
  },
  {
    id: 'itnova',
    name: 'ITNOVA+',
    logo: '/ITNOVA+.png',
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
    id: 'lead-upn-trujillo',
    name: 'LEAD UPN TRUJILLO',
    logo: '/LEAD%20UPN%20TRUJILLO.png',
  },
  {
    id: 'aneic',
    name: 'ANEIC',
    logo: '/ANEIC.png',
  },
  {
    id: 'upn-eureka',
    name: 'UPN EUREKA',
    logo: '/UPN%20EUREKA.png',
  },
];

export function AlliesBar() {
  return (
    <div className="w-full px-4 sm:px-8 mt-10 md:mt-14">
      {/* Etiqueta / Subtítulo */}
      <div className="flex items-center justify-center gap-2 mb-3">
        <span className="w-1.5 h-1.5 rounded-full bg-[#C11776]"></span>
        <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-white/85 font-tech">
          Aliados Estratégicos & Ecosistema de Innovación
        </p>
        <span className="w-1.5 h-1.5 rounded-full bg-[#C11776]"></span>
      </div>

      {/* Contenedor tipo cápsula horizontal alargada */}
      <div className="w-full mx-auto rounded-2xl md:rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-lg shadow-black/5 py-3.5 px-4 sm:px-8">
        <div className="flex flex-wrap items-center justify-center md:justify-between gap-4 sm:gap-6 md:gap-8">
          {alliados.map((aliado) => (
            <div
              key={aliado.id}
              className="group flex items-center justify-center px-3 py-1.5 rounded-xl bg-white/80 hover:bg-white backdrop-blur-sm border border-white/40 shadow-sm transition-all duration-300 hover:scale-105"
              title={aliado.name}
            >
              <img
                src={aliado.logo}
                alt={aliado.name}
                className="h-6 sm:h-7 md:h-8 w-auto max-w-[90px] sm:max-w-[110px] md:max-w-[125px] object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Versión Marquee para vista continua si se desea animación fluida
export function AlliesMarquee() {
  return (
    <section className="w-full py-6 md:py-8 overflow-hidden relative z-10">
      <div className="w-full px-4 sm:px-8">
        {/* Etiqueta Superior */}
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="w-2 h-2 rounded-full bg-[#C11776]"></span>
          <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-white/90 font-tech">
            Aliados Estratégicos & Patrocinadores
          </span>
          <span className="w-2 h-2 rounded-full bg-white"></span>
        </div>

        {/* Cápsula Horizontal Alargada */}
        <div className="w-full mx-auto rounded-3xl md:rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-lg shadow-black/5 py-3 sm:py-4 px-4 sm:px-6 overflow-hidden">
          <div
            className="w-full overflow-hidden select-none"
            style={{
              maskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
            }}
          >
            <div className="flex whitespace-nowrap w-max animate-marquee-infinite items-center gap-6 sm:gap-8 py-1">
              {[...alliados, ...alliados].map((aliado, idx) => (
                <div
                  key={`${aliado.id}-${idx}`}
                  className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-white/90 hover:bg-white shadow-sm border border-white/50 transition-all duration-300 hover:scale-105 shrink-0"
                >
                  <img
                    src={aliado.logo}
                    alt={aliado.name}
                    className="h-6 sm:h-7 md:h-8 w-auto max-w-[100px] sm:max-w-[120px] object-contain"
                  />
                  <span className="text-xs font-bold text-[#1E4B14] hidden sm:inline-block font-tech">
                    {aliado.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

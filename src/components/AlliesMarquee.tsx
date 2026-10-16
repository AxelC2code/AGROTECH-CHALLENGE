export interface Ally {
  id: string;
  name: string;
  logo: string;
  url?: string;
}

export const alliados: Ally[] = [
  {
    id: '1-peru-tech-week',
    name: 'PERU TECH WEEK',
    logo: '/PERU-TECH-WEEK.png',
    url: 'https://techweek.pe/'
  },
  {
    id: '2-lead-upn-trujillo',
    name: 'LEAD UPN TRUJILLO',
    logo: '/LEAD%20UPN%20TRUJILLO.png',
    url: 'https://www.instagram.com/leadupn_trujillo/'
  },
  {
    id: '3-aneic',
    name: 'ANEIC',
    logo: '/ANEIC.png',
    url: 'https://www.instagram.com/aneicupntrujillo/'
  },
  {
    id: '4-upn-eureka',
    name: 'UPN EUREKA',
    logo: '/UPN%20EUREKA.png',
    url: 'https://www.upn.edu.pe/sostenibilidad/eureka-upn'
  },
  {
    id: '5-figma-trujillo',
    name: 'FIGMA TRUJILLO',
    logo: '/FIGMA.PNG',
    url: 'https://www.instagram.com/fof_trujillo/'
  },
  {
    id: '6-itnova',
    name: 'ITNOVA+',
    logo: '/ITNOVA+.png',
    url: 'https://itnovaplus.com/'
  },
  {
    id: '7-ing-empresarial',
    name: 'ING EMPRESARIAL',
    logo: '/ING%20EMPRESARIAL.png',
    url: 'https://www.instagram.com/iemp_oficiall/'
  },
  {
    id: 'dijkstraidos',
    name: 'DIJKSTRAIDOS',
    logo: '/DIJKSTRAIDOS.png',
    url: 'https://instagram.com/dijkstraidos?srtk=NGVtN2RodDR5Znlh'
  },
  {
    id: 'ing-empresarial',
    name: 'ING EMPRESARIAL',
    logo: '/ING%20EMPRESARIAL.png',
    url: 'https://www.instagram.com/iemp_oficiall/'
  },
  {
    id: 'lead-upn-trujillo',
    name: 'LEAD UPN TRUJILLO',
    logo: '/LEAD%20UPN%20TRUJILLO.png',
    url: 'https://www.instagram.com/leadupn_trujillo/'
  },
  {
    id: 'aneic',
    name: 'ANEIC',
    logo: '/ANEIC.png',
    url: 'https://www.instagram.com/aneicupntrujillo/'
  },
  {
    id: 'upn-eureka',
    name: 'UPN EUREKA',
    logo: '/UPN%20EUREKA.png',
    url: 'https://www.upn.edu.pe/sostenibilidad/eureka-upn'
  },
  {
    id: 'figma-trujillo',
    name: 'FIGMA TRUJILLO',
    logo: '/FIGMA.PNG',
    url: 'https://www.instagram.com/fof_trujillo/'
  },
  {
    id: 'prodaseii',
    name: 'PRODASEII',
    logo: '/Prodaseii.jpg',
    url: 'https://www.instagram.com/prodaseii/'
  },
];

export function AlliesBar() {
  return (
    <div className="w-full px-4 sm:px-8 mt-10 md:mt-14">
      {/* Título de la sección */}
      <div className="flex flex-col items-center justify-center mb-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="w-2 h-2 rounded-full bg-[#C11776] animate-pulse"></span>
          <span className="text-xs font-tech tracking-widest uppercase text-white/80 font-bold">
            Ecosistema de Innovación
          </span>
          <span className="w-2 h-2 rounded-full bg-[#C11776] animate-pulse"></span>
        </div>
        <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl tracking-wide uppercase text-white drop-shadow-md">
          ALIADOS ESTRATÉGICOS <span className="text-[#C11776] font-display">.</span>
        </h2>
      </div>

      {/* Contenedor tipo cápsula horizontal alargada */}
      <div className="w-full mx-auto rounded-2xl md:rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-lg shadow-black/5 py-3.5 px-4 sm:px-8">
        <div className="flex flex-wrap items-center justify-center md:justify-between gap-4 sm:gap-6 md:gap-8">
          {alliados.map((aliado) => (
            <a
              key={aliado.id}
              href={aliado.url || '#'}
              target={aliado.url && aliado.url !== '#' ? '_blank' : undefined}
              rel={aliado.url && aliado.url !== '#' ? 'noopener noreferrer' : undefined}
              title={`Visitar ${aliado.name}`}
              className="group flex items-center justify-center px-3 py-1.5 rounded-xl bg-white/80 hover:bg-white backdrop-blur-sm border border-white/40 shadow-sm transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <img
                src={aliado.logo}
                alt={aliado.name}
                className="h-6 sm:h-7 md:h-8 w-auto max-w-[90px] sm:max-w-[110px] md:max-w-[125px] object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                loading="lazy"
              />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

// Versión Marquee para vista continua (Carrusel Infinito Continuo)
export function AlliesMarquee() {
  return (
    <section className="w-full py-8 md:py-12 overflow-hidden relative z-10">
      <div className="w-full px-4 sm:px-8">
        {/* Título de la sección */}
        <div className="flex flex-col items-center justify-center mb-6 sm:mb-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#C11776] animate-pulse"></span>
            <span className="text-xs font-tech tracking-widest uppercase text-white/80 font-bold">
              Ecosistema de Innovación
            </span>
            <span className="w-2 h-2 rounded-full bg-[#C11776] animate-pulse"></span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl tracking-wide uppercase text-white drop-shadow-md">
            ALIADOS ESTRATÉGICOS <span className="text-[#C11776] font-display">.</span>
          </h2>
        </div>

        {/* Cápsula Horizontal Alargada con Carrusel Infinito */}
        <div className="w-full mx-auto rounded-3xl md:rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-lg shadow-black/5 py-3 sm:py-4 px-4 sm:px-6 overflow-hidden">
          <div
            className="w-full overflow-hidden select-none"
            style={{
              maskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
            }}
          >
            <div className="flex whitespace-nowrap w-max animate-marquee-infinite hover:[animation-play-state:paused] items-center gap-6 sm:gap-8 py-1">
              {[...alliados, ...alliados].map((aliado, idx) => (
                <a
                  key={`${aliado.id}-${idx}`}
                  href={aliado.url || '#'}
                  target={aliado.url && aliado.url !== '#' ? '_blank' : undefined}
                  rel={aliado.url && aliado.url !== '#' ? 'noopener noreferrer' : undefined}
                  title={`Visitar ${aliado.name}`}
                  className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-white/90 hover:bg-white shadow-sm border border-white/50 transition-all duration-300 hover:scale-105 active:scale-95 shrink-0 cursor-pointer group"
                >
                  <img
                    src={aliado.logo}
                    alt={aliado.name}
                    className="h-7 sm:h-8 md:h-9 w-auto max-w-[100px] sm:max-w-[125px] object-contain transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="text-xs font-bold text-[#1E4B14] group-hover:text-[#C11776] hidden sm:inline-block font-tech transition-colors">
                    {aliado.name}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

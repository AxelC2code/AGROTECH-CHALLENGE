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
    <div className="w-full py-4 sm:py-6 overflow-hidden relative z-10">
      {/* Contenedor Principal con Máscara de Gradiente para desvanecer bordes */}
      <div
        className="w-full overflow-hidden select-none [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
        }}
      >
        {/* Contenedor flexible con animación continua e ininterrumpida (Sin hover:pause) */}
        <div className="flex whitespace-nowrap w-max animate-marquee-infinite animate-[marquee_30s_linear_infinite]">
          {/* Renderizado doble del array para garantizar bucle infinito sin saltos */}
          {[...alliados, ...alliados].map((aliado, index) => (
            <div
              key={`${aliado.id}-${index}`}
              className="inline-flex items-center shrink-0"
            >
              {/* Elemento de Aliado: Logo y Nombre */}
              <div className="inline-flex items-center gap-2.5 sm:gap-3.5 px-3 sm:px-4 py-1.5 rounded-md hover:bg-white/[0.02] transition-colors">
                {aliado.logo && (
                  <img
                    src={aliado.logo}
                    alt={aliado.name}
                    className="h-6 sm:h-7 md:h-8 w-auto max-w-[90px] sm:max-w-[120px] object-contain filter brightness-95 contrast-125 drop-shadow-[0_0_10px_rgba(255,255,255,0.1)]"
                    loading="lazy"
                  />
                )}
                <span className="font-mono text-zinc-400 text-xs sm:text-sm md:text-base tracking-wider uppercase font-medium">
                  {aliado.name}
                </span>
              </div>

              {/* Separador Tecnológico Cyberpunk */}
              <span
                className="text-purple-500 font-mono font-bold text-xs sm:text-sm md:text-base select-none px-2.5 sm:px-4"
                aria-hidden="true"
              >
                //
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

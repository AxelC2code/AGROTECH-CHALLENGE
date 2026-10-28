import { Users, GraduationCap, HeartHandshake, Sparkles, Sprout, Cpu, Rocket } from 'lucide-react';

export function GratitudePillars() {
  const pillars = [
    {
      id: 'hackers',
      icon: Users,
      badge: 'El Corazón del Reto',
      title: 'A los Hackers & Equipos',
      accentColor: 'from-[#3E9422] to-emerald-400',
      tagColor: 'bg-emerald-100 text-emerald-800',
      description:
        'A cada estudiante, desarrollador, agrónomo y diseñador que dedicó más de 12 horas seguidas a programar, validar y defender sus ideas. Su pasión y resiliencia demostraron que el futuro agrícola está en las mejores manos.',
      highlight: 'Prototipos innovadores creados desde cero con impacto tangible.',
      iconBg: 'bg-emerald-500/20 text-emerald-300',
    },
    {
      id: 'mentores',
      icon: GraduationCap,
      badge: 'Guía & Conocimiento',
      title: 'A los Mentores & Jurados',
      accentColor: 'from-[#C11776] to-[#FF2E93]',
      tagColor: 'bg-pink-100 text-[#C11776]',
      description:
        'A los expertos técnicos, docentes y líderes del sector que compartieron su sabiduría sin reservas, afinando arquitecturas, modelos de negocio y enfoques de sostenibilidad para elevar cada solución.',
      highlight: 'Horas de mentoría personalizada y retroalimentación constructiva.',
      iconBg: 'bg-[#C11776]/20 text-pink-300',
    },
    {
      id: 'comunidad',
      icon: HeartHandshake,
      badge: 'Impulso Colectivo',
      title: 'A los Aliados & Organizadores',
      accentColor: 'from-amber-400 to-amber-600',
      tagColor: 'bg-amber-100 text-amber-800',
      description:
        'A PERU TECH WEEK, LEAD UPN Trujillo y todas las comunidades académicas y tecnológicas que hicieron posible la logística, los espacios y la sinergia para que esta gran fiesta tecnológica fuera una realidad.',
      highlight: 'Una red comprometida con la descentralización del talento e innovación.',
      iconBg: 'bg-amber-500/20 text-amber-300',
    },
  ];

  return (
    <section className="relative w-full py-12 sm:py-16 px-4 sm:px-8 z-20">
      <div className="max-w-6xl mx-auto">
        
        {/* Cabecera de Sección */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs font-tech font-bold uppercase tracking-wider text-emerald-100 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Reconocimiento Especial</span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-white drop-shadow-md">
            LOS PILARES DE ESTE <span className="text-[#C11776]">ÉXITO</span>.
          </h2>

          <p className="mt-2 text-sm sm:text-base text-white/80 max-w-xl mx-auto font-sans leading-relaxed">
            Una hackathon no se mide solo en líneas de código, sino en las personas y conexiones que la hacen vibrar.
          </p>
        </div>

        {/* Grid de 3 Tarjetas de Gratitud */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <div
                key={pillar.id}
                className="relative rounded-3xl bg-white/95 text-[#1E4B14] p-6 sm:p-7 shadow-xl shadow-green-950/20 border border-white/80 backdrop-blur-md flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl group"
              >
                {/* Indicador de barra de gradiente superior */}
                <div
                  className={`absolute top-0 left-8 right-8 h-1.5 rounded-b-full bg-gradient-to-r ${pillar.accentColor}`}
                ></div>

                <div>
                  {/* Badge & Icono */}
                  <div className="flex items-center justify-between mb-5 mt-1">
                    <span className={`text-[10px] font-tech font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${pillar.tagColor}`}>
                      {pillar.badge}
                    </span>

                    <div className={`p-2.5 rounded-2xl ${pillar.iconBg} group-hover:scale-110 transition-transform`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Título */}
                  <h3 className="font-display font-black text-2xl uppercase tracking-tight text-[#1E4B14] mb-3">
                    {pillar.title}
                  </h3>

                  {/* Descripción */}
                  <p className="text-xs sm:text-sm text-gray-600 font-sans leading-relaxed mb-4">
                    {pillar.description}
                  </p>
                </div>

                {/* Resalte Final */}
                <div className="pt-3 border-t border-gray-100 flex items-center gap-2 text-xs font-tech font-semibold text-[#1E4B14]">
                  <Sprout className="w-3.5 h-3.5 text-[#3E9422] shrink-0" />
                  <span>{pillar.highlight}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Frase / Banner de Cierre Inspiracional */}
        <div className="mt-10 rounded-2xl bg-gradient-to-r from-white/15 via-white/20 to-white/10 backdrop-blur-md border border-white/30 p-6 text-center text-white shadow-lg">
          <div className="flex items-center justify-center gap-2 mb-1.5">
            <Cpu className="w-4 h-4 text-emerald-300" />
            <span className="text-xs font-tech font-bold uppercase tracking-widest text-emerald-200">
              El Futuro Empieza en el Campo
            </span>
            <Rocket className="w-4 h-4 text-[#FF2E93]" />
          </div>
          <p className="font-display text-lg sm:text-xl md:text-2xl uppercase tracking-wide text-white">
            "No solo creamos prototipos; sembramos la semilla de una comunidad que seguirá transformando la agricultura del Perú."
          </p>
        </div>

      </div>
    </section>
  );
}

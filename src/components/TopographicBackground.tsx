export function TopographicBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {/* Capa de atmósfera y degradado base agrícola */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2b6818] via-[#1b4315] to-[#112d0c] opacity-95"></div>

      {/* Halo de luz natural superior (simulando luz solar de campo matutina) */}
      <div className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[120vw] max-w-[1100px] h-[55vw] max-h-[500px] bg-gradient-to-b from-[#64d830]/20 via-[#4CA626]/10 to-transparent blur-[80px] md:blur-[120px]"></div>

      {/* Destello sutil de Bio-Tech Magenta / Pitahaya en el cuadrante derecho */}
      <div className="absolute top-[25%] -right-[10%] w-[50vw] max-w-[500px] h-[50vw] max-h-[500px] bg-gradient-to-bl from-[#C11776]/15 via-[#FF2E93]/8 to-transparent blur-[90px] md:blur-[130px]"></div>

      {/* ========================================================================= */}
      {/* CAPA 1: CURVAS DE NIVEL PRINCIPALES (TOPOGRAPHIC CONTOURS DRIFT)         */}
      {/* ========================================================================= */}
      <div className="absolute -inset-[15%] w-[130%] h-[130%] animate-topo-drift-slow will-change-transform">
        <svg
          viewBox="0 0 1600 1200"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full stroke-white/[0.09] fill-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Curvas de Nivel Exteriores y Valles */}
          <path
            d="M-100 150 C250 80, 550 240, 900 130 C1250 20, 1500 200, 1800 120"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M-100 220 C220 170, 580 310, 920 210 C1260 110, 1480 270, 1800 200"
            strokeWidth="1.2"
            strokeDasharray="4 6"
            className="stroke-white/[0.06]"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M-100 310 C200 250, 620 390, 950 290 C1280 190, 1460 340, 1800 280"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M-100 410 C180 340, 650 480, 980 380 C1300 280, 1450 420, 1800 370"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />

          {/* Sistema de Terrazas / Elevaciones Agrícolas (Meseta 1) */}
          <path
            d="M200 600 C200 460, 480 430, 650 480 C820 530, 850 670, 780 770 C710 870, 420 890, 290 820 C220 770, 200 700, 200 600 Z"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M250 600 C250 490, 470 470, 610 510 C750 550, 770 660, 710 740 C650 820, 430 840, 330 780 C270 740, 250 680, 250 600 Z"
            strokeWidth="1.2"
            strokeDasharray="3 5"
            className="stroke-white/[0.07]"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M310 600 C310 520, 470 500, 570 530 C670 560, 690 640, 640 700 C590 760, 430 770, 360 730 C320 700, 310 650, 310 600 Z"
            strokeWidth="1.3"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M370 600 C370 550, 470 530, 530 550 C590 570, 610 620, 580 660 C550 700, 440 710, 390 680 C370 660, 370 630, 370 600 Z"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
          <circle
            cx="460"
            cy="610"
            r="15"
            strokeWidth="1"
            className="stroke-white/[0.12]"
            vectorEffect="non-scaling-stroke"
          />

          {/* Marcadores Topográficos / Datos de Elevación (Agro-Modernismo) */}
          <text
            x="490"
            y="615"
            className="fill-white/[0.18] text-[11px] font-mono tracking-widest select-none"
          >
            +320m
          </text>
          <text
            x="680"
            y="520"
            className="fill-white/[0.15] text-[10px] font-mono tracking-widest select-none"
          >
            +280m
          </text>
          <text
            x="810"
            y="760"
            className="fill-white/[0.15] text-[10px] font-mono tracking-widest select-none"
          >
            +240m
          </text>

          {/* Curvas Inferiores / Cuenca Baja y Riego */}
          <path
            d="M-100 530 C200 480, 500 610, 920 540 C1300 470, 1520 620, 1800 560"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M-100 660 C250 610, 540 760, 980 680 C1350 610, 1550 770, 1800 700"
            strokeWidth="1.3"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M-100 790 C220 740, 590 890, 1020 810 C1380 740, 1520 900, 1800 840"
            strokeWidth="1.2"
            strokeDasharray="5 7"
            className="stroke-white/[0.07]"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M-100 920 C260 860, 640 1020, 1070 940 C1420 870, 1560 1030, 1800 970"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M-100 1050 C300 990, 680 1150, 1120 1070 C1450 1000, 1600 1160, 1800 1100"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />

          {/* Sistema de Terrazas 2 (Sector Oriental) */}
          <path
            d="M1000 350 C1000 240, 1220 220, 1370 260 C1520 300, 1560 410, 1500 500 C1430 590, 1180 610, 1070 540 C1010 500, 1000 430, 1000 350 Z"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M1050 350 C1050 260, 1220 240, 1330 280 C1440 320, 1470 400, 1420 470 C1360 540, 1190 550, 1110 500 C1060 470, 1050 410, 1050 350 Z"
            strokeWidth="1.2"
            strokeDasharray="4 6"
            className="stroke-white/[0.07]"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M1100 350 C1100 290, 1220 270, 1300 300 C1380 330, 1400 390, 1360 440 C1310 490, 1190 500, 1140 460 C1110 440, 1100 390, 1100 350 Z"
            strokeWidth="1.3"
            vectorEffect="non-scaling-stroke"
          />
          <text
            x="1220"
            y="360"
            className="fill-white/[0.18] text-[11px] font-mono tracking-widest select-none"
          >
            +410m
          </text>
        </svg>
      </div>

      {/* ========================================================================= */}
      {/* CAPA 2: ONDULACIÓN SECUNDARIA (PARALLAX CONTRALATERAL SUAVE)              */}
      {/* ========================================================================= */}
      <div className="absolute -inset-[15%] w-[130%] h-[130%] animate-topo-drift-counter will-change-transform opacity-75">
        <svg
          viewBox="0 0 1600 1200"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full stroke-white/[0.06] fill-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Ondulaciones cruzadas simulando viento edáfico */}
          <path
            d="M-50 80 C320 220, 700 60, 1100 190 C1450 310, 1680 140, 1850 250"
            strokeWidth="1.1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M-50 240 C340 370, 720 220, 1130 350 C1470 460, 1690 300, 1850 400"
            strokeWidth="1.1"
            strokeDasharray="6 8"
            className="stroke-white/[0.04]"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M-50 480 C350 610, 740 450, 1150 580 C1490 700, 1700 540, 1850 640"
            strokeWidth="1.1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M-50 720 C360 850, 750 690, 1170 820 C1510 940, 1710 780, 1850 880"
            strokeWidth="1.1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M-50 960 C370 1090, 760 930, 1190 1060 C1530 1180, 1720 1020, 1850 1120"
            strokeWidth="1.1"
            strokeDasharray="4 6"
            className="stroke-white/[0.05]"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      {/* Cuadrícula técnica sutil de coordenadas georreferenciadas (GIS) */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      ></div>
    </div>
  );
}

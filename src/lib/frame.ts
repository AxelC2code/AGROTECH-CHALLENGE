import { alliados } from '../components/AlliesMarquee';

export const MARCO = {
  ancho: 1080,
  alto: 1350,
  plantilla: '/marco/marco-agrotech-2026.jpg',
  video: '/marco/marco-agrotech-2026.mp4',
  foto: { x: 312, y: 386, w: 456, h: 600, radio: 30, sangrado: 2, focoY: 0.35 },
  nombre: {
    x: 261,
    y: 996,
    w: 558,
    h: 97,
    arriba: '#E81578',
    abajo: '#D3076A',
    borde: 3,
    cx: 540,
    cy: 1045,
    maxW: 480,
    maxPx: 64,
    minPx: 26,
  },
  panel: { x: 47, y: 1159, w: 986, h: 123, radio: 24 },
  logoMax: { w: 105, h: 80 },
  maxLetras: 30,
} as const;

export interface DibujarMarcoOptions {
  foto: CanvasImageSource | null;
  nombre: string;
}

export interface RecursosMarco {
  plantilla: HTMLImageElement;
  logos: HTMLImageElement[];
}

const LOGO_SRCS = alliados.map((a) => a.logo);

let recursosPromise: Promise<RecursosMarco> | null = null;

function dibujarRectanguloRedondeado(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  radio: number
): void {
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, w, h, radio);
  } else {
    const r = Math.min(radio, w / 2, h / 2);
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.arcTo(x + w, y, x + w, y + r, r);
    ctx.lineTo(x + w, y + h - r);
    ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
    ctx.lineTo(x + r, y + h);
    ctx.arcTo(x, y + h, x, y + h - r, r);
    ctx.lineTo(x, y + r);
    ctx.arcTo(x, y, x + r, y, r);
  }
}

export function limpiarNombre(nombre: string): string {
  return nombre.trim().replace(/\s+/g, ' ').slice(0, MARCO.maxLetras).toUpperCase();
}

export function generarNombreArchivo(nombre: string): string {
  const limpio = nombre
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return limpio ? `agrotech-2026-${limpio}.png` : 'agrotech-2026-marco.png';
}

export function cargarRecursos(): Promise<RecursosMarco> {
  if (!recursosPromise) {
    recursosPromise = (async () => {
      // 1. Fuentes
      if (typeof document !== 'undefined' && 'fonts' in document) {
        await Promise.allSettled([
          document.fonts.load('150px "Bebas Neue"', 'ÁÉÍÓÚÑ'),
          document.fonts.load('600 34px "Space Grotesk"'),
        ]);
      }

      // 2. Plantilla y Logos
      const cargarImagen = (src: string): Promise<HTMLImageElement> =>
        new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = () => resolve(img);
          img.onerror = () => reject(new Error(`Error cargando imagen ${src}`));
          img.src = src;
        });

      const [plantilla, ...logos] = await Promise.all([
        cargarImagen(MARCO.plantilla),
        ...LOGO_SRCS.map((src) => cargarImagen(src)),
      ]);

      return { plantilla, logos };
    })();
  }
  return recursosPromise;
}

export async function abrirFoto(file: File): Promise<ImageBitmap> {
  if (!file.type.startsWith('image/')) {
    throw new Error('No pudimos abrir esa imagen. Prueba con una foto JPG o PNG.');
  }
  if (file.size > 20 * 1024 * 1024) {
    throw new Error('Esa foto pesa más de 20 MB. Prueba con otra.');
  }

  let bmp: ImageBitmap;
  try {
    bmp = await createImageBitmap(file);
  } catch {
    throw new Error('No pudimos abrir esa imagen. Prueba con una foto JPG o PNG.');
  }

  const maxSide = Math.max(bmp.width, bmp.height);
  if (maxSide > 2000) {
    const scale = 2000 / maxSide;
    const targetW = Math.round(bmp.width * scale);
    const targetH = Math.round(bmp.height * scale);

    const offscreen = document.createElement('canvas');
    offscreen.width = targetW;
    offscreen.height = targetH;
    const offCtx = offscreen.getContext('2d');
    if (!offCtx) {
      bmp.close();
      throw new Error('No pudimos abrir esa imagen. Prueba con una foto JPG o PNG.');
    }
    offCtx.drawImage(bmp, 0, 0, targetW, targetH);
    bmp.close();

    const scaledBmp = await createImageBitmap(offscreen);
    return scaledBmp;
  }

  return bmp;
}

function dibujarCapas(
  ctx: CanvasRenderingContext2D,
  { foto, nombre }: DibujarMarcoOptions,
  recursos: RecursosMarco
): void {
  // 1 / 2. La foto o texto TU FOTO AQUÍ
  const { x: fx, y: fy, w: fw, h: fh, radio: fRadio, sangrado, focoY } = MARCO.foto;

  if (foto) {
    let anchoFoto = 0;
    let altoFoto = 0;
    if ('videoWidth' in foto) {
      anchoFoto = (foto as HTMLVideoElement).videoWidth;
      altoFoto = (foto as HTMLVideoElement).videoHeight;
    } else if ('displayWidth' in foto) {
      anchoFoto = (foto as VideoFrame).displayWidth;
      altoFoto = (foto as VideoFrame).displayHeight;
    } else if ('width' in foto && 'height' in foto) {
      const w = foto.width;
      const h = foto.height;
      anchoFoto = typeof w === 'number' ? w : (w as SVGAnimatedLength).baseVal.value;
      altoFoto = typeof h === 'number' ? h : (h as SVGAnimatedLength).baseVal.value;
    }

    if (anchoFoto > 0 && altoFoto > 0) {
      const boxX = fx - sangrado;
      const boxY = fy - sangrado;
      const boxW = fw + sangrado * 2;
      const boxH = fh + sangrado * 2;

      const escala = Math.max(boxW / anchoFoto, boxH / altoFoto);
      const sw = boxW / escala;
      const sh = boxH / escala;
      const sx = (anchoFoto - sw) / 2;
      const sy = (altoFoto - sh) * focoY;

      ctx.save();
      ctx.beginPath();
      dibujarRectanguloRedondeado(ctx, boxX, boxY, boxW, boxH, fRadio);
      ctx.clip();
      ctx.drawImage(foto, sx, sy, sw, sh, boxX, boxY, boxW, boxH);
      ctx.restore();
    }
  } else {
    // 2. Sin foto: solo el texto TU FOTO AQUÍ centrado en (540, 686)
    ctx.save();
    ctx.font = '600 34px "Space Grotesk", sans-serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.70)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('TU FOTO AQUÍ', 540, 686);
    ctx.restore();
  }

  // 3. El nombre, solo si hay nombre
  const nombreLimpio = limpiarNombre(nombre);
  if (nombreLimpio) {
    const { x: nx, y: ny, w: nw, h: nh, arriba, abajo, borde, cx, cy, maxW, maxPx, minPx } =
      MARCO.nombre;

    // Pastilla nueva completa con degradado vertical y borde blanco
    ctx.save();
    const grad = ctx.createLinearGradient(0, ny, 0, ny + nh);
    grad.addColorStop(0, arriba);
    grad.addColorStop(1, abajo);

    ctx.beginPath();
    dibujarRectanguloRedondeado(ctx, nx, ny, nw, nh, nh / 2);
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = borde;
    ctx.stroke();
    ctx.restore();

    // Texto en Bebas Neue, blanco y centrado en (cx, cy)
    ctx.save();
    let tamanoFuente = maxPx;
    ctx.font = `${tamanoFuente}px "Bebas Neue", sans-serif`;
    while (tamanoFuente > minPx && ctx.measureText(nombreLimpio).width > maxW) {
      tamanoFuente -= 1;
      ctx.font = `${tamanoFuente}px "Bebas Neue", sans-serif`;
    }

    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(nombreLimpio, cx, cy);
    ctx.restore();
  }

  // 4. Logos sobre un solo fondo blanco
  const { x: px, y: py, w: pw, h: ph, radio: pRadio } = MARCO.panel;

  // Pintar el panel de blanco puro
  ctx.save();
  ctx.beginPath();
  dibujarRectanguloRedondeado(ctx, px, py, pw, ph, pRadio);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.restore();

  // Dibujar logos con multiply
  const numLogos = Math.max(recursos.logos.length, 1);
  const anchoCelda = pw / numLogos;
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';

  for (let i = 0; i < recursos.logos.length; i++) {
    const img = recursos.logos[i];
    if (!img) continue;

    const celdaX = px + i * anchoCelda;
    const celdaCentroX = celdaX + anchoCelda / 2;
    const celdaCentroY = py + ph / 2;

    const natW = img.naturalWidth || img.width;
    const natH = img.naturalHeight || img.height;

    if (natW <= 0 || natH <= 0) continue;

    const escalaBase = Math.min(MARCO.logoMax.w / natW, MARCO.logoMax.h / natH);
    const escalaFinal = Math.min(escalaBase, 2);

    const drawW = natW * escalaFinal;
    const drawH = natH * escalaFinal;
    const drawX = celdaCentroX - drawW / 2;
    const drawY = celdaCentroY - drawH / 2;

    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }

  ctx.globalCompositeOperation = 'source-over';
  ctx.restore();
}

export async function dibujarVistaPrevia(
  canvas: HTMLCanvasElement,
  datos: DibujarMarcoOptions
): Promise<void> {
  const recursos = await cargarRecursos();
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  if (canvas.width !== MARCO.ancho) canvas.width = MARCO.ancho;
  if (canvas.height !== MARCO.alto) canvas.height = MARCO.alto;

  ctx.clearRect(0, 0, MARCO.ancho, MARCO.alto);
  dibujarCapas(ctx, datos, recursos);
}

export async function generarPng(datos: DibujarMarcoOptions): Promise<Blob> {
  const recursos = await cargarRecursos();
  const offscreen = document.createElement('canvas');
  offscreen.width = MARCO.ancho;
  offscreen.height = MARCO.alto;
  const ctx = offscreen.getContext('2d');
  if (!ctx) {
    throw new Error('No se pudo crear el contexto de dibujo.');
  }

  // Plantilla a tamaño completo
  ctx.drawImage(recursos.plantilla, 0, 0, MARCO.ancho, MARCO.alto);

  // Capas encima
  dibujarCapas(ctx, datos, recursos);

  return new Promise<Blob>((resolve, reject) => {
    offscreen.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error('No se pudo generar la imagen.'));
      }
    }, 'image/png');
  });
}

export async function descargarPng(datos: DibujarMarcoOptions): Promise<void> {
  const blob = await generarPng(datos);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = generarNombreArchivo(datos.nombre);
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}

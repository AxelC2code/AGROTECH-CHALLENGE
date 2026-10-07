<div align="center">
  <img src="./public/PERU%20TECH%20WEEK.png" alt="Agrotech Challenge Logo" width="280" />

  # Agrotech Challenge 2026
  ### Plataforma Oficial de Inscripciones y Conexión de Equipos
  
  [![React](https://img.shields.io/badge/React-19.3.0-61DAFB?logo=react&logoColor=black)](https://react.dev/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
  [![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![Google Apps Script](https://img.shields.io/badge/Google_Apps_Script-Sheets_API-34A853?logo=google-sheets&logoColor=white)](https://developers.google.com/apps-script)
  [![pnpm](https://img.shields.io/badge/pnpm-10.22-F69220?logo=pnpm&logoColor=white)](https://pnpm.io/)
</div>

---

## 📌 Descripción del Proyecto

**Agrotech Challenge 2026** es una aplicación web (SPA) *mobile-first* diseñada para centralizar, agilizar y modernizar el proceso de inscripción y formación de equipos para la hackathon de innovación agro-tecnológica.

La plataforma permite a estudiantes y profesionales registrar nuevos grupos, explorar vacantes disponibles y conectarse de inmediato con sus futuros compañeros de equipo a través de WhatsApp.

---

## 🎯 Objetivos

### 🎯 Objetivo General
Desarrollar una plataforma web moderna, fluida y sin fricción técnica que automatice la gestión de cupos por equipo y facilite el *networking* entre participantes para la hackathon **Agrotech Challenge 2026**.

### 🎯 Objetivos Específicos
1. **Formación de Equipos:** Permitir la creación de nuevos grupos y la incorporación a equipos existentes con un límite estricto de hasta 5 integrantes por equipo.
2. **Conexión Directa entre Participantes:** Integrar enlaces directos a WhatsApp (`wa.me`) con mensajes contextuales predefinidos para que los miembros coordinen roles y canales de comunicación en un solo clic.
3. **Persistencia Accesible y en Tiempo Real:** Utilizar **Google Sheets** como base de datos mediante **Google Apps Script**, permitiendo a los organizadores consultar, auditar y exportar los registros sin costos de infraestructura.
4. **Experiencia de Usuario Móvil de Alto Rendimiento:**
   - Cero latencia percibida gracias a actualizaciones optimistas (*Optimistic UI*) y caché local (*Stale-While-Revalidate*).
   - Manejo inteligente del botón "Atrás" en dispositivos móviles (gestos de retroceso en Android/iOS) mediante la **History API** para evitar el cierre accidental de la aplicación.
5. **Estética Tech de Vanguardia:** Implementar un sistema de diseño serio, corporativo y tecnológico inspirado en startups B2B y eventos tech de primer nivel.

---

## 🚀 Características Principales

* 👥 **Gestión Dinámica de Equipos:** Visualización de tarjetas con barras de progreso de capacidad (ej. 3/5 integrantes). Bloqueo automático al llegar a 5 integrantes (*Equipo Lleno*).
* 💬 **Integración Nativa con WhatsApp (`wa.me`):** Directorio interactivo de integrantes con iniciales, carrera profesional y botón de chat directo de WhatsApp (100% gratuito, sin necesidad de APIs pagas de Meta).
* 📱 **Mobile-First con History API (`popstate`):** Al presionar "Atrás" en celulares o hacer gestos de deslizamiento, se cierran los modales sin abandonar la aplicación web.
* ⚡ **Arquitectura de Alto Rendimiento:**
   - Caché en memoria y `localStorage` para renderizado inicial en 0 milisegundos.
   - Revalidación silenciosa en segundo plano (*Background Sync* / *Polling* cada 20 segundos y al re-enfocar la pestaña).
   - Servidor Google Apps Script acelerado con `CacheService`.
* 🛡️ **Validaciones en Tiempo Real:** Control de campos obligatorios, formato de correo Gmail y números telefónicos.
* 🔔 **Sistema de Notificaciones Toast:** Mensajes de confirmación visuales con acento verde neón y auto-desvanecimiento.

---

## 🛠️ Stack Tecnológico

| Capa | Tecnología | Propósito |
| :--- | :--- | :--- |
| **Frontend** | React 19 + TypeScript | Librería de interfaz declarativa y tipado estricto |
| **Bundler** | Vite 8 | Servidor de desarrollo ultrarrápido y empaquetador optimizado |
| **Estilos** | Tailwind CSS + Vanilla CSS | Sistema de diseño tech, glassmorphism y modo oscuro |
| **Tipografía** | Plus Jakarta Sans & JetBrains Mono | Tipografía geométrica y números/etiquetas monoespaciadas |
| **Iconos** | Lucide React | Iconografía vectorial moderna y consistente |
| **Backend / BD** | Google Sheets + Google Apps Script | Base de datos accesible, serverless y sin costos |
| **Gestor de Paquetes** | pnpm | Gestión eficiente y veloz de dependencias |

---

<div align="center">
  <sub>Desarrollado para el <strong>Agrotech Challenge 2026</strong> en el marco de la <strong>Perú Tech Week</strong>.</sub>
</div>

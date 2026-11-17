# 📈 Market Viewer

> **Dashboard financiero minimalista y profesional de gráficos y precios en tiempo real con estética Glassmorphism (interfaz translúcida con desenfoque de fondo) y soporte PWA.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![PWA](https://img.shields.io/badge/PWA-Ready-5A0FC8?style=flat-square&logo=pwa&logoColor=white)
![TradingView](https://img.shields.io/badge/TradingView-Advanced%20Charts-2962FF?style=flat-square)
![Licencia](https://img.shields.io/badge/Licencia-MIT-green?style=flat-square)

---

## 🌟 Características Principales

- **💎 Interfaz Glassmorphism con Blur:** Botones, controles y paneles con fondo translúcido, bordes con reflejo de luz y efecto `backdrop-filter: blur(...)` estilo Apple / visión futurista.
- **📊 Gráficos Avanzados con TradingView:** Integración completa con velas japonesas, controles interactivos, zoom y desplazamiento fluido.
- **⚡ Precios Cripto en Tiempo Real:** Cotizaciones en vivo mediante la API de Binance con efectos visuales de destello (*glow*) en verde (subida) y rojo (bajada).
- **⏱️ Selector de Temporalidades Flexible:**
  - Rápidos: `1m`, `5m`, `15m`, `1h`
  - Desplegable extendido: `30m`, `4h`, `1D`, `1W`, `1M`
- **🖥️ Modos de Visualización:**
  - **Modo Normal:** Cabecera completa con selector de activos y temporalidades.
  - **Pantalla Completa:** Experiencia inmersiva que ocupa el 100% del monitor o pantalla móvil.
  - **Modo Solo Gráfico (Foco):** Oculta distracciones y muestra una píldora translúcida con el precio flotante en vivo.
- **📱 Progressive Web App (PWA):** Instalable en teléfonos móviles (iOS/Android) y sistemas de escritorio (Chrome, Edge).
- **🔄 Soporte Sin Conexión (Offline):** Service Worker optimizado (`v2`) que almacena en caché los recursos estáticos y alerta cuando no hay internet.
- **🧩 Código Modular en Español:** Modularización limpia por responsabilidades con funciones, variables y comentarios en español.

---

## 📁 Estructura del Proyecto

El proyecto está organizado en carpetas modulares para facilitar su mantenimiento y escalabilidad:

```
market-viewer/
├── css/
│   ├── variables.css      # Variables CSS: paleta, glassmorphism, blur, gradientes y sombras
│   ├── botones.css        # Botones translúcidos con blur, pestañas y controles flotantes
│   └── styles.css         # Layout maestro, cabecera, contenedor del gráfico y responsive
├── js/
│   ├── configuracion.js   # Diccionario de activos, mapeo Binance y parámetros de TradingView
│   ├── servicios-api.js   # Conexión a la API de Binance y formateador de precios
│   ├── gestor-grafico.js  # Control del ciclo de vida del widget de TradingView y redimensión
│   ├── interfaz-usuario.js# Gestión de eventos del DOM, pestañas, pantalla completa y avisos
│   └── app.js             # Punto de entrada principal y registro del Service Worker
├── index.html             # Estructura semántica de la aplicación
├── manifest.json          # Manifiesto de la PWA (iconos, colores, modo standalone)
├── service-worker.js      # Estrategia de caché y soporte offline
├── vercel.json            # Encabezados de caché y despliegue para Vercel
├── .gitignore             # Exclusiones completas para Git
└── README.md              # Documentación detallada del proyecto
```

---

## 🚀 Inicio Rápido

No se requieren herramientas de compilación pesadas ni pasos de instalación complicados. Puedes ejecutarlo directamente:

### Opción 1: Servidor Local Ligero (Recomendado)

Con **Node.js**:
```bash
# Usando npx serve
npx serve .

# O con http-server
npx http-server -p 3000
```

Con **Python**:
```bash
# Python 3
python -m http.server 8000
```

Con **VS Code / Cursor**:
- Instala la extensión **Live Server** y haz clic en *"Go Live"*.

### Opción 2: Abrir Directamente

Haz doble clic sobre `index.html` en tu navegador favorito. Gracias a la arquitectura modular sin dependencias externas bloqueantes, la interfaz se renderizará de inmediato.

---

## 🪙 Activos Soportados por Defecto

| Símbolo en Interfaz | Activo | Proveedor de Gráfico | Fuente de Precio en Vivo |
| :---: | :---: | :---: | :---: |
| **BTC** | Bitcoin | `BINANCE:BTCUSDT` | API Binance |
| **ETH** | Ethereum | `BINANCE:ETHUSDT` | API Binance |
| **SOL** | Solana | `BINANCE:SOLUSDT` | API Binance |
| **XRP** | Ripple | `BINANCE:XRPUSDT` | API Binance |
| **ORO** | Oro | `TVC:GOLD` | TradingView |
| **PLATA** | Plata | `TVC:SILVER` | TradingView |

---

## 🛠️ Personalización

### Añadir o Modificar Activos

Para agregar un nuevo par o criptomoneda, edita `js/configuracion.js`:

```javascript
// 1. Añade el nombre descriptivo:
const NOMBRES_ACTIVOS = {
    'BINANCE:BTCUSDT': 'Bitcoin',
    'BINANCE:ADAUSDT': 'Cardano', // Nuevo activo
    // ...
};

// 2. Si es cripto en Binance, añade el mapeo:
const MAPA_SIMBOLOS_BINANCE = {
    'BINANCE:ADAUSDT': 'ADAUSDT',
    // ...
};
```

Luego añade el botón en el menú de navegación dentro de `index.html`:

```html
<button class="asset-tab" data-symbol="BINANCE:ADAUSDT">ADA</button>
```

### Ajustar Frecuencia de Actualización

En `js/configuracion.js`, cambia el valor de `intervaloActualizacionPreciosMs`:

```javascript
const CONFIGURACION_INICIAL = {
    intervaloActualizacionPreciosMs: 5000 // Actualizar cada 5 segundos
};
```

---

## 🌐 Despliegue en la Nube

### Despliegue en Vercel
1. Conecta el repositorio en [Vercel](https://vercel.com).
2. El archivo `vercel.json` incluido gestionará automáticamente las cabeceras de caché del Service Worker y el Manifest.
3. Despliegue listo en segundos con HTTPS automático.

### Despliegue en Netlify
1. Arrastra la carpeta del repositorio a [Netlify Drop](https://app.netlify.com/drop) o vincula tu cuenta de Git.
2. Despliegue automático con soporte PWA.

### Despliegue en GitHub Pages
1. Ve a **Settings** → **Pages** en tu repositorio de GitHub.
2. Selecciona la rama `main` y la carpeta raíz `/ (root)`.
3. Guarda los cambios.

---

## 📱 Instalación como Aplicación (PWA)

1. Abre la aplicación en un navegador compatible (**Chrome**, **Edge**, **Safari iOS**).
2. En computadoras: haz clic en el icono de **"Instalar aplicación"** en la barra de direcciones.
3. En Android / iOS: abre el menú de opciones del navegador y selecciona **"Agregar a la pantalla principal"** / **"Instalar aplicación"**.
4. ¡Disfruta de una experiencia nativa sin barras del navegador!

---

## 📄 Licencia

Este proyecto está bajo la Licencia **MIT**. Consulta el código fuente para más detalles.

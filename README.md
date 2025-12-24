# Market Viewer - PWA de Precios en Tiempo Real

Dashboard minimalista y profesional que muestra precios en tiempo real usando TradingView Advanced Chart Widget. Progressive Web App (PWA) instalable.

## 🎯 Características

- ✨ UI flotante estilo Apple (glassmorphism)
- 📊 Precios en tiempo real con TradingView Advanced Chart
- ⏱️ Selector de temporalidad (1m, 5m, 15m, 30m, 1h, 4h, 1D, 1W, 1M)
- 💰 Precio actual visible en tiempo real
- 🎨 Diseño oscuro, minimalista y premium
- 📱 Responsive (mobile + desktop)
- ⚡ Ultra liviano y estable
- 📲 PWA instalable (Progressive Web App)
- 🔄 Funciona offline con Service Worker
- 🖥️ Fullscreen y modo "Chart Only"

## 🚀 Uso

Abrir `index.html` en un navegador moderno. El widget se carga automáticamente.

### Instalación como PWA

1. Abrir la app en un navegador compatible (Chrome, Edge, Safari iOS)
2. Buscar el botón "Instalar" en la barra de direcciones
3. O usar el menú del navegador → "Instalar aplicación"

## 📊 Activos

- BTC (Bitcoin) → BINANCE:BTCUSDT
- ETH (Ethereum) → BINANCE:ETHUSDT
- SOL (Solana) → BINANCE:SOLUSDT
- XRP (Ripple) → BINANCE:XRPUSDT
- Oro → TVC:GOLD
- Plata → TVC:SILVER

## 📁 Estructura

```
/
├── index.html
├── styles.css
├── app.js
├── manifest.json
├── service-worker.js
├── vercel.json
└── README.md
```

## 🎨 Personalización

Editar `app.js` para cambiar símbolos:
```javascript
const assetNames = {
    'BINANCE:BTCUSDT': 'Bitcoin',  // Cambiar aquí
    // ...
};
```

## 📦 Deploy

### Vercel (Recomendado)

1. Conectar el repositorio a Vercel
2. El proyecto se despliega automáticamente
3. HTTPS y PWA funcionan automáticamente

### Netlify

1. Arrastrar la carpeta del proyecto
2. Deploy automático
3. HTTPS incluido

### GitHub Pages

1. Subir el proyecto a GitHub
2. Activar GitHub Pages en Settings
3. Seleccionar la rama `main`

## 🔧 Configuración

- **Service Worker**: Cache automático de assets estáticos
- **Manifest**: Configurado para pantalla completa (standalone)
- **Vercel**: Configurado para evitar cache del service worker

## ⚠️ Requisitos

- Navegador moderno con soporte para Service Workers
- HTTPS (requerido para PWA en producción)
- TradingView requiere conexión a internet para cargar datos

## 📝 Licencia

MIT

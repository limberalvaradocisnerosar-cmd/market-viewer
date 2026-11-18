# ₿ Gráfico Simple BTC

> **Herramienta financiera de alto rendimiento diseñada bajo principios de funcionalismo puro y ergonomía visual para el seguimiento de Bitcoin en tiempo real.**

![Licencia](https://img.shields.io/badge/Licencia-MIT-green?style=flat-square)
![PWA](https://img.shields.io/badge/PWA-Instalable-5A0FC8?style=flat-square&logo=pwa&logoColor=white)
![TradingView](https://img.shields.io/badge/TradingView-Advanced%20Charts-2962FF?style=flat-square)
![Binance](https://img.shields.io/badge/Binance-24hr%20Ticker-F0B90B?style=flat-square&logo=binance&logoColor=black)

---

## 🧭 Filosofía de Diseño: Funcionalismo Puro

Diseñado bajo la premisa de que **la forma sigue a la función** y **el buen diseño es el menor diseño posible** (Dieter Rams):

1. **Jerarquía por Valor:** La atención del usuario es el recurso más escaso. La interfaz coloca en primer plano los datos críticos (Precio actual de BTC, variación 24h, rango de precios Mín/Máx y velas interactivas), eliminando elementos decorativos superfluos.
2. **Funcionalidad sobre Decoración:** Cada elemento en pantalla responde a un propósito utilitario tangible:
   - Los números usan espaciado tabular (`tabular-nums`) para evitar que la interfaz "salte" visualmente al actualizar precios.
   - Los botones utilizan controles segmentados táctiles con retroalimentación instantánea.
   - Las transparencias con desenfoque (`backdrop-filter: blur`) sirven para priorizar capas de información sin ocultar la lectura del gráfico inferior.
3. **Precisión de Datos:** Integración dual de datos:
   - **Velas y Acción del Precio:** Alimentado por el motor de gráficos de TradingView.
   - **Cotización y Rango 24h:** Alimentado en vivo por la API de Binance (`/ticker/24hr`), ofreciendo porcentaje de cambio y rango diario sin demora.
4. **Escalabilidad y Navegación:**
   - Acceso inmediato a temporalidades críticas (`1m`, `5m`, `15m`, `1h`, `4h`, `1D`, `1S`) en un solo toque, sin menús ocultos.
   - **Modo Foco (Zen):** Oculta la cabecera completa con un clic para centrarse al 100% en la lectura de velas, manteniendo una cápsula flotante con el precio y % en vivo.
   - **Pantalla Completa:** Experiencia inmersiva nativa.

---

## 📁 Arquitectura Modular

```
market-viewer/
├── css/
│   ├── variables.css      # Sistema de diseño funcionalista, paleta de alto contraste y blur
│   ├── botones.css        # Controles segmentados, botones de acción y píldora flotante
│   └── styles.css         # Disposición espacial, hero de precios, gráfico y responsive
├── js/
│   ├── configuracion.js   # Parámetros de BTC, benchmarks (ETH, SOL) y TradingView
│   ├── servicios-api.js   # Conexión en tiempo real con Binance API (24h ticker)
│   ├── gestor-grafico.js  # Ciclo de vida y redimensión adaptativa de TradingView
│   ├── interfaz-usuario.js# Gestión de eventos, modo foco, pantalla completa y métricas
│   └── app.js             # Punto de entrada y orquestador del ciclo en vivo
├── index.html             # Documento HTML5 semántico y accesible
├── manifest.json          # Configuración PWA independiente
├── service-worker.js      # Caché y soporte sin conexión
├── vercel.json            # Encabezados de caché HTTP
└── README.md              # Documentación técnica
```

---

## ⚡ Inicio Rápido

### Servidor Local

Con **Node.js**:
```bash
npx serve .
```

Con **Python 3**:
```bash
python -m http.server 8000
```

Con **Navegador**:
Abre directamente `index.html`. Funciona de forma inmediata sin dependencias complejas de compilación.

---

## 📲 Instalación PWA (Progressive Web App)

- **Escritorio (Chrome, Edge):** Clic en el icono de instalación en la barra de navegación para tener una app de escritorio nativa sin marco del explorador.
- **Móvil (Android, iOS):** *"Agregar a la pantalla principal"* para ejecutarla en pantalla completa con soporte fuera de línea.

---

## 📄 Licencia

Código abierto bajo la licencia **MIT**.

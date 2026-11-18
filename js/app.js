/**
 * Módulo Principal - Gráfico Simple BTC
 * Orquesta la carga de datos, el ciclo de vida del widget y la sincronización en vivo.
 */
(function(ventana) {
    'use strict';

    const { CONFIGURACION_INICIAL } = ventana.ConfiguracionMercado;
    const { ServiciosApi, GestorGrafico, InterfazUsuario } = ventana;

    let simboloActual = CONFIGURACION_INICIAL.simboloPredeterminado;
    let intervaloActual = CONFIGURACION_INICIAL.intervaloPredeterminado;
    let identificadorIntervalo = null;

    /**
     * Consulta las métricas de mercado y actualiza la interfaz.
     */
    async function actualizarMercado() {
        const datosTicker = await ServiciosApi.obtenerDatosTicker24h(simboloActual);
        InterfazUsuario.actualizarMetricasMercado(simboloActual, datosTicker);
    }

    /**
     * Cambia el activo activo (BTC, ETH, SOL).
     * @param {string} nuevoSimbolo - Nuevo símbolo.
     */
    function cambiarActivo(nuevoSimbolo) {
        if (nuevoSimbolo === simboloActual) return;
        simboloActual = nuevoSimbolo;
        GestorGrafico.inicializarGrafico(simboloActual, intervaloActual);
        actualizarMercado();
    }

    /**
     * Cambia la temporalidad de velas (1m, 5m, 15m, 1h, 4h, 1D, 1W).
     * @param {string} nuevoIntervalo - Nueva temporalidad.
     */
    function cambiarTemporalidad(nuevoIntervalo) {
        if (nuevoIntervalo === intervaloActual) return;
        intervaloActual = nuevoIntervalo;
        GestorGrafico.inicializarGrafico(simboloActual, intervaloActual);
    }

    /**
     * Inicia el bucle de actualización en tiempo real.
     */
    function iniciarBucleActualizacion() {
        if (identificadorIntervalo) {
            clearInterval(identificadorIntervalo);
        }

        actualizarMercado();
        identificadorIntervalo = setInterval(
            actualizarMercado,
            CONFIGURACION_INICIAL.intervaloActualizacionPreciosMs
        );
    }

    /**
     * Registra el Service Worker de la PWA.
     */
    function registrarServiceWorker() {
        if ('serviceWorker' in navigator) {
            ventana.addEventListener('load', () => {
                navigator.serviceWorker.register('/service-worker.js')
                    .then(reg => console.log('Service Worker registrado:', reg.scope))
                    .catch(err => console.log('Error de Service Worker:', err));
            });
        }
    }

    /**
     * Espera a la librería de TradingView antes de montar la app.
     */
    function esperarLibreriaTradingView() {
        if (typeof ventana.TradingView !== 'undefined') {
            inicializarApp();
        } else {
            setTimeout(esperarLibreriaTradingView, 100);
        }
    }

    /**
     * Inicialización centralizada.
     */
    function inicializarApp() {
        InterfazUsuario.inicializar({
            alCambiarActivo: cambiarActivo,
            alCambiarTemporalidad: cambiarTemporalidad
        });

        GestorGrafico.inicializarGrafico(simboloActual, intervaloActual);
        GestorGrafico.configurarObservadorRedimension();

        iniciarBucleActualizacion();
        registrarServiceWorker();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', esperarLibreriaTradingView);
    } else {
        esperarLibreriaTradingView();
    }

    ventana.GraficoSimpleBTCApp = {
        cambiarActivo,
        cambiarTemporalidad,
        actualizarMercado
    };
})(window);

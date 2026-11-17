/**
 * Módulo Principal - Market Viewer (Punto de entrada de la aplicación)
 * Orquesta la configuración, la API, el gráfico, la interfaz y el Service Worker.
 */
(function(ventana) {
    'use strict';

    const { CONFIGURACION_INICIAL } = ventana.ConfiguracionMercado;
    const { ServiciosApi, GestorGrafico, InterfazUsuario } = ventana;

    let simboloActual = CONFIGURACION_INICIAL.simboloPredeterminado;
    let intervaloActual = CONFIGURACION_INICIAL.intervaloPredeterminado;
    let identificadorIntervaloPrecios = null;

    /**
     * Consulta el precio del activo actual y lo actualiza en la interfaz.
     */
    async function actualizarPrecioActual() {
        let precioObtenido = null;

        if (simboloActual.startsWith('BINANCE:')) {
            precioObtenido = await ServiciosApi.obtenerPrecioCripto(simboloActual);
        }

        const textoFormateado = precioObtenido !== null
            ? ServiciosApi.formatearPrecioUSD(precioObtenido)
            : '-';

        InterfazUsuario.mostrarPrecioEnPantalla(simboloActual, textoFormateado, precioObtenido);
    }

    /**
     * Cambia el activo seleccionado, reinicia el gráfico y actualiza el precio.
     * @param {string} nuevoSimbolo - Nuevo símbolo a visualizar.
     */
    function cambiarActivo(nuevoSimbolo) {
        if (nuevoSimbolo === simboloActual) return;

        simboloActual = nuevoSimbolo;
        GestorGrafico.inicializarGrafico(simboloActual, intervaloActual);
        actualizarPrecioActual();
    }

    /**
     * Cambia la temporalidad del gráfico y reinicializa el widget.
     * @param {string} nuevoIntervalo - Nuevo intervalo (ej: '1', '5', 'D').
     */
    function cambiarIntervalo(nuevoIntervalo) {
        if (nuevoIntervalo === intervaloActual) return;

        intervaloActual = nuevoIntervalo;
        GestorGrafico.inicializarGrafico(simboloActual, intervaloActual);
    }

    /**
     * Inicia la consulta periódica del precio en tiempo real.
     */
    function iniciarBucleActualizacionPrecios() {
        if (identificadorIntervaloPrecios) {
            clearInterval(identificadorIntervaloPrecios);
        }

        actualizarPrecioActual();

        identificadorIntervaloPrecios = setInterval(
            actualizarPrecioActual,
            CONFIGURACION_INICIAL.intervaloActualizacionPreciosMs
        );
    }

    /**
     * Registra el Service Worker para funcionamiento PWA y soporte sin conexión.
     */
    function registrarServiceWorker() {
        if ('serviceWorker' in navigator) {
            ventana.addEventListener('load', () => {
                navigator.serviceWorker.register('/service-worker.js')
                    .then(registro => {
                        console.log('Service Worker registrado correctamente con alcance:', registro.scope);
                    })
                    .catch(errorRegistro => {
                        console.log('Error al registrar Service Worker:', errorRegistro);
                    });
            });
        }
    }

    /**
     * Espera a que el script externo de TradingView esté completamente cargado antes de iniciar.
     */
    function esperarLibreriaTradingView() {
        if (typeof ventana.TradingView !== 'undefined') {
            inicializarAplicacion();
        } else {
            setTimeout(esperarLibreriaTradingView, 100);
        }
    }

    /**
     * Inicializa todos los componentes de la aplicación.
     */
    function inicializarAplicacion() {
        // Inicializar eventos de la interfaz
        InterfazUsuario.inicializarEventosInterfaz({
            alSeleccionarActivo: cambiarActivo,
            alSeleccionarTemporalidad: cambiarIntervalo
        });

        // Inicializar gráfico y observador
        GestorGrafico.inicializarGrafico(simboloActual, intervaloActual);
        GestorGrafico.configurarObservadorRedimension();

        // Iniciar actualización de precios
        iniciarBucleActualizacionPrecios();

        // Registrar Service Worker para PWA
        registrarServiceWorker();
    }

    // Arranque según el estado de carga del documento
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', esperarLibreriaTradingView);
    } else {
        esperarLibreriaTradingView();
    }

    ventana.MarketViewerApp = {
        cambiarActivo,
        cambiarIntervalo,
        actualizarPrecioActual,
        inicializarAplicacion
    };
})(window);

/**
 * Módulo Gestor de Gráfico - Market Viewer
 * Administra la creación, redimensionamiento y destrucción del widget de TradingView.
 */
(function(ventana) {
    'use strict';

    const { CONFIGURACION_INICIAL, generarOpcionesTradingView } = ventana.ConfiguracionMercado;

    let instanciaWidgetTradingView = null;
    let observadorRedimension = null;
    let temporizadorRedimension = null;

    /**
     * Inicializa o reinicializa el widget de TradingView con un símbolo e intervalo dados.
     * @param {string} simbolo - Símbolo activo (ej: 'BINANCE:BTCUSDT').
     * @param {string} intervalo - Intervalo temporal (ej: '1', '5', 'D').
     */
    function inicializarGrafico(simbolo, intervalo) {
        const elementoContenedor = document.getElementById(CONFIGURACION_INICIAL.contenedorGraficoId);

        if (!elementoContenedor || typeof ventana.TradingView === 'undefined') {
            return;
        }

        destruirGrafico();
        elementoContenedor.innerHTML = '';

        const opcionesWidget = generarOpcionesTradingView(simbolo, intervalo);
        instanciaWidgetTradingView = new ventana.TradingView.widget(opcionesWidget);

        // Referencia global para compatibilidad
        ventana.tvWidget = instanciaWidgetTradingView;
    }

    /**
     * Ejecuta el redimensionamiento del widget con un breve retraso para estabilidad.
     * @param {number} retrasoMs - Tiempo de espera en milisegundos.
     */
    function redimensionarGrafico(retrasoMs = 250) {
        clearTimeout(temporizadorRedimension);
        temporizadorRedimension = setTimeout(function() {
            if (instanciaWidgetTradingView && typeof instanciaWidgetTradingView.resize === 'function') {
                try {
                    instanciaWidgetTradingView.resize();
                } catch (errorRedimension) {
                    console.warn('Advertencia al redimensionar gráfico:', errorRedimension);
                }
            }
        }, retrasoMs);
    }

    /**
     * Configura el ResizeObserver para adaptar el gráfico automáticamente si el contenedor cambia de tamaño.
     */
    function configurarObservadorRedimension() {
        const elementoContenedor = document.getElementById(CONFIGURACION_INICIAL.contenedorGraficoId);

        if (!elementoContenedor || !ventana.ResizeObserver) {
            return;
        }

        if (observadorRedimension) {
            observadorRedimension.disconnect();
        }

        observadorRedimension = new ResizeObserver(function() {
            redimensionarGrafico(250);
        });

        observadorRedimension.observe(elementoContenedor);

        // Escuchar también el evento nativo resize de la ventana
        ventana.addEventListener('resize', function() {
            redimensionarGrafico(250);
        });
    }

    /**
     * Destruye de forma segura la instancia activa del widget de TradingView.
     */
    function destruirGrafico() {
        if (instanciaWidgetTradingView) {
            try {
                instanciaWidgetTradingView.remove();
            } catch (errorDestruccion) {
                // Silencioso si ya no existe el nodo DOM
            }
            instanciaWidgetTradingView = null;
            ventana.tvWidget = null;
        }
    }

    /**
     * Obtiene la instancia activa del widget de TradingView.
     * @returns {Object|null}
     */
    function obtenerInstanciaActiva() {
        return instanciaWidgetTradingView;
    }

    ventana.GestorGrafico = {
        inicializarGrafico,
        redimensionarGrafico,
        configurarObservadorRedimension,
        destruirGrafico,
        obtenerInstanciaActiva
    };
})(window);

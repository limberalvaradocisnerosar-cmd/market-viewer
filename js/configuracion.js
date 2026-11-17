/**
 * Módulo de Configuración - Market Viewer
 * Contiene los nombres, símbolos, intervalos y opciones del gráfico en español.
 */
(function(ventana) {
    'use strict';

    const NOMBRES_ACTIVOS = {
        'BINANCE:BTCUSDT': 'Bitcoin',
        'BINANCE:ETHUSDT': 'Ethereum',
        'BINANCE:SOLUSDT': 'Solana',
        'BINANCE:XRPUSDT': 'Ripple',
        'TVC:GOLD': 'Oro',
        'TVC:SILVER': 'Plata'
    };

    const MAPA_SIMBOLOS_BINANCE = {
        'BINANCE:BTCUSDT': 'BTCUSDT',
        'BINANCE:ETHUSDT': 'ETHUSDT',
        'BINANCE:SOLUSDT': 'SOLUSDT',
        'BINANCE:XRPUSDT': 'XRPUSDT'
    };

    const CONFIGURACION_INICIAL = {
        simboloPredeterminado: 'BINANCE:BTCUSDT',
        intervaloPredeterminado: '1',
        intervaloActualizacionPreciosMs: 3000,
        contenedorGraficoId: 'tradingview-widget'
    };

    /**
     * Genera el objeto de opciones para instanciar el widget de TradingView.
     * @param {string} simboloActivo - Símbolo del activo (ej: 'BINANCE:BTCUSDT').
     * @param {string} intervaloTemporal - Intervalo de tiempo (ej: '1', '5', 'D').
     * @returns {Object} Configuración para TradingView.widget
     */
    function generarOpcionesTradingView(simboloActivo, intervaloTemporal) {
        return {
            autosize: true,
            width: '100%',
            height: '100%',
            symbol: simboloActivo,
            interval: intervaloTemporal,
            theme: 'dark',
            locale: 'es',
            container_id: CONFIGURACION_INICIAL.contenedorGraficoId,
            hide_top_toolbar: true,
            hide_legend: false,
            studies: [],
            disabled_features: [
                'use_localstorage_for_settings',
                'volume_force_overlay',
                'create_volume_indicator_by_default',
                'left_toolbar',
                'header_widget',
                'timeframes_toolbar',
                'edit_buttons_in_legend',
                'context_menus',
                'control_bar',
                'header_chart_type',
                'header_compare',
                'header_undo_redo',
                'header_screenshot',
                'header_widget_dom_node',
                'header_saveload',
                'header_symbol_search',
                'header_resolutions',
                'header_fullscreen_button'
            ],
            enabled_features: [
                'side_toolbar_in_fullscreen_mode'
            ],
            overrides: {
                'paneProperties.background': '#0b0b0f',
                'paneProperties.backgroundType': 'solid',
                'mainSeriesProperties.candleStyle.upColor': '#30d158',
                'mainSeriesProperties.candleStyle.downColor': '#ff453a',
                'mainSeriesProperties.candleStyle.borderUpColor': '#30d158',
                'mainSeriesProperties.candleStyle.borderDownColor': '#ff453a',
                'mainSeriesProperties.candleStyle.wickUpColor': '#30d158',
                'mainSeriesProperties.candleStyle.wickDownColor': '#ff453a'
            }
        };
    }

    ventana.ConfiguracionMercado = {
        NOMBRES_ACTIVOS,
        MAPA_SIMBOLOS_BINANCE,
        CONFIGURACION_INICIAL,
        generarOpcionesTradingView
    };
})(window);

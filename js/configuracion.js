/**
 * Módulo de Configuración - Gráfico Simple BTC
 * Parámetros del activo principal, temporalidades y opciones de visualización.
 */
(function(ventana) {
    'use strict';

    const NOMBRE_APLICACION = 'Gráfico Simple BTC';

    // Activos con liquidez real y cotización 24h garantizada
    const DICCIONARIO_ACTIVOS = {
        'BINANCE:BTCUSDT': {
            nombre: 'Bitcoin',
            simboloCorto: 'BTC',
            par: 'BTC/USDT',
            simboloBinance: 'BTCUSDT'
        },
        'BINANCE:ETHUSDT': {
            nombre: 'Ethereum',
            simboloCorto: 'ETH',
            par: 'ETH/USDT',
            simboloBinance: 'ETHUSDT'
        },
        'BINANCE:SOLUSDT': {
            nombre: 'Solana',
            simboloCorto: 'SOL',
            par: 'SOL/USDT',
            simboloBinance: 'SOLUSDT'
        }
    };

    const CONFIGURACION_INICIAL = {
        simboloPredeterminado: 'BINANCE:BTCUSDT',
        intervaloPredeterminado: '15', // 15 minutos: estándar balanceado para cripto
        intervaloActualizacionPreciosMs: 2500,
        contenedorGraficoId: 'tradingview-widget'
    };

    /**
     * Genera la configuración limpia y minimalista para el widget de TradingView.
     * @param {string} simboloActivo - Símbolo TradingView (ej: 'BINANCE:BTCUSDT').
     * @param {string} intervaloTemporal - Temporalidad (ej: '15', '60', '240', 'D').
     * @returns {Object} Configuración del widget.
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
                'paneProperties.background': '#090a0f',
                'paneProperties.backgroundType': 'solid',
                'mainSeriesProperties.candleStyle.upColor': '#10b981',
                'mainSeriesProperties.candleStyle.downColor': '#ef4444',
                'mainSeriesProperties.candleStyle.borderUpColor': '#10b981',
                'mainSeriesProperties.candleStyle.borderDownColor': '#ef4444',
                'mainSeriesProperties.candleStyle.wickUpColor': '#10b981',
                'mainSeriesProperties.candleStyle.wickDownColor': '#ef4444'
            }
        };
    }

    ventana.ConfiguracionMercado = {
        NOMBRE_APLICACION,
        DICCIONARIO_ACTIVOS,
        CONFIGURACION_INICIAL,
        generarOpcionesTradingView
    };
})(window);

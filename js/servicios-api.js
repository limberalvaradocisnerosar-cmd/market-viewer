/**
 * Módulo de Servicios API - Gráfico Simple BTC
 * Obtiene métricas financieras reales (precio actual, % 24h, máximos y mínimos).
 */
(function(ventana) {
    'use strict';

    const { DICCIONARIO_ACTIVOS } = ventana.ConfiguracionMercado;

    /**
     * Consulta el resumen de mercado 24h desde la API de Binance.
     * @param {string} simboloActivo - Símbolo interno (ej: 'BINANCE:BTCUSDT').
     * @returns {Promise<Object|null>} Datos procesados de cotización o null si falla.
     */
    async function obtenerDatosTicker24h(simboloActivo) {
        const infoActivo = DICCIONARIO_ACTIVOS[simboloActivo];
        if (!infoActivo || !infoActivo.simboloBinance) {
            return null;
        }

        try {
            const respuesta = await fetch(
                `https://api.binance.com/api/v3/ticker/24hr?symbol=${infoActivo.simboloBinance}`
            );

            if (!respuesta.ok) {
                throw new Error(`Error en API Binance: ${respuesta.status}`);
            }

            const datos = await respuesta.json();
            const precio = parseFloat(datos.lastPrice);
            const cambio24h = parseFloat(datos.priceChangePercent);
            const maximo24h = parseFloat(datos.highPrice);
            const minimo24h = parseFloat(datos.lowPrice);
            const volumen24h = parseFloat(datos.volume);

            return {
                precio: isNaN(precio) ? null : precio,
                cambio24h: isNaN(cambio24h) ? 0 : cambio24h,
                maximo24h: isNaN(maximo24h) ? null : maximo24h,
                minimo24h: isNaN(minimo24h) ? null : minimo24h,
                volumen24h: isNaN(volumen24h) ? null : volumen24h
            };
        } catch (error) {
            console.error('Error al consultar datos de mercado:', error);
            return null;
        }
    }

    /**
     * Formatea un valor numérico como precio en dólares ($ 1,234.56).
     * @param {number|null} valorPrecio - Valor numérico.
     * @returns {string} Precio formateado.
     */
    function formatearPrecioUSD(valorPrecio) {
        if (typeof valorPrecio !== 'number' || isNaN(valorPrecio)) {
            return '-';
        }

        return '$' + valorPrecio.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    /**
     * Formatea el porcentaje de cambio en 24h (+2.35% o -1.10%).
     * @param {number} valorPorcentaje - Porcentaje numérico.
     * @returns {string} Cadena con signo y símbolo %.
     */
    function formatearPorcentaje(valorPorcentaje) {
        if (typeof valorPorcentaje !== 'number' || isNaN(valorPorcentaje)) {
            return '0.00%';
        }

        const signo = valorPorcentaje > 0 ? '+' : '';
        return `${signo}${valorPorcentaje.toFixed(2)}%`;
    }

    ventana.ServiciosApi = {
        obtenerDatosTicker24h,
        formatearPrecioUSD,
        formatearPorcentaje
    };
})(window);

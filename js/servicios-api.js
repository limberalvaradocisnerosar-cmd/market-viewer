/**
 * Módulo de Servicios API - Market Viewer
 * Obtiene precios en tiempo real de criptomonedas y formatea valores monetarios.
 */
(function(ventana) {
    'use strict';

    const { MAPA_SIMBOLOS_BINANCE } = ventana.ConfiguracionMercado;

    /**
     * Consulta el precio de un activo cripto usando la API pública de Binance.
     * @param {string} simboloActivo - Símbolo interno (ej: 'BINANCE:BTCUSDT').
     * @returns {Promise<number|null>} Precio numérico o null en caso de error.
     */
    async function obtenerPrecioCripto(simboloActivo) {
        const simboloBinance = MAPA_SIMBOLOS_BINANCE[simboloActivo];
        if (!simboloBinance) {
            return null;
        }

        try {
            const respuesta = await fetch(
                `https://api.binance.com/api/v3/ticker/price?symbol=${simboloBinance}`
            );

            if (!respuesta.ok) {
                throw new Error(`Respuesta HTTP no exitosa: ${respuesta.status}`);
            }

            const datosRespuesta = await respuesta.json();
            const precioConvertido = parseFloat(datosRespuesta.price);

            return isNaN(precioConvertido) ? null : precioConvertido;
        } catch (errorConsulta) {
            console.error('Error al obtener el precio desde Binance:', errorConsulta);
            return null;
        }
    }

    /**
     * Formatea un valor numérico como cadena de precio en dólares ($ 0.00).
     * @param {number} valorPrecio - Valor numérico a formatear.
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

    ventana.ServiciosApi = {
        obtenerPrecioCripto,
        formatearPrecioUSD
    };
})(window);

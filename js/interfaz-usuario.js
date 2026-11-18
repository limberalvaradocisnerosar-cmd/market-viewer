/**
 * Módulo de Interfaz de Usuario (UI) - Gráfico Simple BTC
 * Principio: Jerarquía por valor, alineación estricta y control geométrico.
 */
(function(ventana) {
    'use strict';

    const { DICCIONARIO_ACTIVOS } = ventana.ConfiguracionMercado;
    const { ServiciosApi, GestorGrafico } = ventana;

    const estadoUI = {
        esModoFoco: false,
        esPantallaCompleta: false
    };

    let dom = {};

    function cachearElementos() {
        dom = {
            cabecera: document.querySelector('.header'),
            contenedorGrafico: document.getElementById('chart-container'),
            pestañasActivos: document.querySelectorAll('.asset-tab'),
            botonesTiempo: document.querySelectorAll('.time-btn'),
            etiquetaPar: document.getElementById('asset-pair'),
            etiquetaPrecio: document.getElementById('asset-price'),
            insigniaCambio: document.getElementById('price-change-badge'),
            etiquetaMin24h: document.getElementById('stat-low-24h'),
            etiquetaMax24h: document.getElementById('stat-high-24h'),
            botonFoco: document.getElementById('focus-mode-btn'),
            botonPantallaCompleta: document.getElementById('fullscreen-btn'),
            botonSalirFoco: document.getElementById('exit-focus-btn'),
            focusTopBar: document.getElementById('focus-top-bar'),
            floatingSymbol: document.getElementById('floating-symbol'),
            floatingPrice: document.getElementById('floating-price'),
            floatingChange: document.getElementById('floating-change'),
            bannerSinConexion: document.getElementById('offline-banner')
        };
    }

    /**
     * Actualiza todas las métricas de mercado en el hero principal y la barra de foco.
     * @param {string} simboloActivo - Símbolo activo.
     * @param {Object|null} datosTicker - Objeto con { precio, cambio24h, maximo24h, minimo24h }.
     */
    function actualizarMetricasMercado(simboloActivo, datosTicker) {
        const info = DICCIONARIO_ACTIVOS[simboloActivo] || { par: 'BTC/USDT', simboloCorto: 'BTC' };

        // Símbolo / Par
        if (dom.etiquetaPar) {
            dom.etiquetaPar.textContent = info.par;
        }
        if (dom.floatingSymbol) {
            dom.floatingSymbol.textContent = info.par;
        }

        if (!datosTicker || datosTicker.precio === null) {
            return;
        }

        const textoPrecio = ServiciosApi.formatearPrecioUSD(datosTicker.precio);
        const textoCambio = ServiciosApi.formatearPorcentaje(datosTicker.cambio24h);
        const esAlza = datosTicker.cambio24h > 0;
        const esBaja = datosTicker.cambio24h < 0;
        const claseTendencia = esAlza ? 'up' : esBaja ? 'down' : 'neutral';

        // 1. Precio actual
        if (dom.etiquetaPrecio) {
            const precioAnterior = parseFloat(dom.etiquetaPrecio.textContent.replace(/[^0-9.]/g, ''));
            dom.etiquetaPrecio.classList.remove('up', 'down');

            if (!isNaN(precioAnterior) && precioAnterior !== datosTicker.precio) {
                dom.etiquetaPrecio.classList.add(datosTicker.precio > precioAnterior ? 'up' : 'down');
            }

            dom.etiquetaPrecio.textContent = textoPrecio;
        }

        // 2. Insignia % 24h
        if (dom.insigniaCambio) {
            dom.insigniaCambio.textContent = textoCambio;
            dom.insigniaCambio.className = `stat-chip change-chip ${claseTendencia}`;
        }

        // 3. Mínimo y Máximo 24h
        if (dom.etiquetaMin24h && datosTicker.minimo24h !== null) {
            dom.etiquetaMin24h.textContent = ServiciosApi.formatearPrecioUSD(datosTicker.minimo24h);
        }
        if (dom.etiquetaMax24h && datosTicker.maximo24h !== null) {
            dom.etiquetaMax24h.textContent = ServiciosApi.formatearPrecioUSD(datosTicker.maximo24h);
        }

        // 4. Barra Superior en Modo Foco / Pantalla Completa
        if (dom.floatingPrice) {
            dom.floatingPrice.textContent = textoPrecio;
        }
        if (dom.floatingChange) {
            dom.floatingChange.textContent = textoCambio;
            dom.floatingChange.className = `stat-chip change-chip ${claseTendencia}`;
        }
    }

    /**
     * Alterna el Modo Foco (Zen / Solo Gráfico sin cabecera).
     */
    function alternarModoFoco() {
        const { contenedorGrafico } = dom;
        if (!contenedorGrafico) return;

        estadoUI.esModoFoco = !estadoUI.esModoFoco;

        if (estadoUI.esModoFoco) {
            contenedorGrafico.classList.add('focus-mode');
            document.body.classList.add('focus-mode-active');
        } else {
            contenedorGrafico.classList.remove('focus-mode');
            document.body.classList.remove('focus-mode-active');
        }

        GestorGrafico.redimensionarGrafico(250);
    }

    /**
     * Alterna la pantalla completa nativa del gráfico.
     */
    function alternarPantallaCompleta() {
        const { contenedorGrafico } = dom;
        if (!contenedorGrafico) return;

        if (!estadoUI.esPantallaCompleta) {
            const entrar = () => {
                estadoUI.esPantallaCompleta = true;
                contenedorGrafico.classList.add('fullscreen');
                document.body.classList.add('fullscreen-active');
                GestorGrafico.redimensionarGrafico(300);
            };

            if (contenedorGrafico.requestFullscreen) {
                contenedorGrafico.requestFullscreen().then(entrar).catch(entrar);
            } else {
                entrar();
            }
        } else {
            const salir = () => {
                estadoUI.esPantallaCompleta = false;
                contenedorGrafico.classList.remove('fullscreen');
                document.body.classList.remove('fullscreen-active');
                GestorGrafico.redimensionarGrafico(300);
            };

            if (document.exitFullscreen) {
                document.exitFullscreen().then(salir).catch(salir);
            } else {
                salir();
            }
        }
    }

    /**
     * Actualiza el aviso sin conexión.
     */
    function actualizarBannerConexion() {
        if (!dom.bannerSinConexion) return;
        if (!navigator.onLine) {
            dom.bannerSinConexion.classList.add('visible');
        } else {
            dom.bannerSinConexion.classList.remove('visible');
        }
    }

    /**
     * Inicializa eventos e interactividad.
     * @param {Object} callbacks - { alCambiarActivo, alCambiarTemporalidad }
     */
    function inicializar(callbacks) {
        cachearElementos();

        // Pestañas de Activos
        dom.pestañasActivos.forEach(tab => {
            tab.addEventListener('click', function() {
                dom.pestañasActivos.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                const simbolo = this.getAttribute('data-symbol');
                if (simbolo && typeof callbacks.alCambiarActivo === 'function') {
                    callbacks.alCambiarActivo(simbolo);
                }
            });
        });

        // Botones de Temporalidad
        dom.botonesTiempo.forEach(btn => {
            btn.addEventListener('click', function() {
                dom.botonesTiempo.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                const intervalo = this.getAttribute('data-interval');
                if (intervalo && typeof callbacks.alCambiarTemporalidad === 'function') {
                    callbacks.alCambiarTemporalidad(intervalo);
                }
            });
        });

        // Acciones de Vista
        if (dom.botonFoco) {
            dom.botonFoco.addEventListener('click', alternarModoFoco);
        }
        if (dom.botonSalirFoco) {
            dom.botonSalirFoco.addEventListener('click', () => {
                if (estadoUI.esModoFoco) {
                    alternarModoFoco();
                } else if (estadoUI.esPantallaCompleta) {
                    alternarPantallaCompleta();
                }
            });
        }
        if (dom.botonPantallaCompleta) {
            dom.botonPantallaCompleta.addEventListener('click', alternarPantallaCompleta);
        }

        // Detección de salida nativa de pantalla completa
        document.addEventListener('fullscreenchange', function() {
            if (!document.fullscreenElement && dom.contenedorGrafico) {
                estadoUI.esPantallaCompleta = false;
                dom.contenedorGrafico.classList.remove('fullscreen');
                document.body.classList.remove('fullscreen-active');
                GestorGrafico.redimensionarGrafico(300);
            }
        });

        // Eventos de conectividad
        ventana.addEventListener('online', actualizarBannerConexion);
        ventana.addEventListener('offline', actualizarBannerConexion);
        actualizarBannerConexion();
    }

    ventana.InterfazUsuario = {
        inicializar,
        actualizarMetricasMercado,
        alternarModoFoco,
        alternarPantallaCompleta
    };
})(window);

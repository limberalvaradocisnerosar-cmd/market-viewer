/**
 * Módulo de Interfaz de Usuario (UI) - Market Viewer
 * Maneja eventos del DOM, pestañas, botones con efecto glassmorphism, pantalla completa y avisos.
 */
(function(ventana) {
    'use strict';

    const { NOMBRES_ACTIVOS } = ventana.ConfiguracionMercado;
    const { GestorGrafico } = ventana;

    // Estado interno de la interfaz
    const estadoInterfaz = {
        simboloSeleccionado: '',
        intervaloSeleccionado: '',
        esPantallaCompleta: false,
        esModoSoloGrafico: false
    };

    // Referencias a elementos de la interfaz en caché
    let elementosDOM = {};

    /**
     * Cachea las referencias a elementos clave del DOM.
     */
    function cachearElementosDOM() {
        elementosDOM = {
            cabeceraPrincipal: document.querySelector('.header'),
            contenedorGrafico: document.getElementById('chart-container'),
            pestañasActivos: document.querySelectorAll('.asset-tab'),
            botonesTiempo: document.querySelectorAll('.time-btn'),
            botonMasTemporalidades: document.getElementById('more-timeframes-btn'),
            menuTemporalidadesExtra: document.getElementById('timeframes-extra'),
            etiquetaNombreActivo: document.getElementById('asset-name'),
            etiquetaPrecioActivo: document.getElementById('asset-price'),
            botonExpandirPantalla: document.getElementById('expand-btn'),
            botonSoloGrafico: document.getElementById('chart-only-btn'),
            botonSalirSoloGrafico: document.getElementById('exit-chart-only-btn'),
            contenedorPrecioFlotante: document.getElementById('floating-price'),
            valorPrecioFlotante: document.getElementById('floating-price-value'),
            bannerSinConexion: document.getElementById('offline-banner')
        };
    }

    /**
     * Actualiza la visualización del nombre y precio del activo en pantalla.
     * @param {string} simboloActivo - Símbolo activo.
     * @param {string} precioTexto - Texto formateado del precio.
     * @param {number|null} precioNumerico - Valor numérico para calcular subida/bajada.
     */
    function mostrarPrecioEnPantalla(simboloActivo, precioTexto, precioNumerico) {
        const { etiquetaNombreActivo, etiquetaPrecioActivo } = elementosDOM;

        if (etiquetaNombreActivo && NOMBRES_ACTIVOS[simboloActivo]) {
            etiquetaNombreActivo.textContent = NOMBRES_ACTIVOS[simboloActivo];
        }

        if (!etiquetaPrecioActivo) return;

        if (precioNumerico !== null && !isNaN(precioNumerico)) {
            const textoPrecioAnterior = etiquetaPrecioActivo.textContent.replace(/[^0-9.]/g, '');
            const precioAnteriorNumerico = textoPrecioAnterior ? parseFloat(textoPrecioAnterior) : NaN;

            etiquetaPrecioActivo.classList.remove('up', 'down');

            if (!isNaN(precioAnteriorNumerico) && precioAnteriorNumerico !== precioNumerico) {
                const claseTendencia = precioNumerico > precioAnteriorNumerico ? 'up' : 'down';
                etiquetaPrecioActivo.classList.add(claseTendencia);
            }

            etiquetaPrecioActivo.textContent = precioTexto;

            if (estadoInterfaz.esModoSoloGrafico) {
                actualizarPildoraPrecioFlotante(precioTexto, etiquetaPrecioActivo.className);
            }
        } else if (simboloActivo.startsWith('TVC:')) {
            etiquetaPrecioActivo.textContent = '-';
            etiquetaPrecioActivo.classList.remove('up', 'down');
            if (estadoInterfaz.esModoSoloGrafico) {
                actualizarPildoraPrecioFlotante('-', 'floating-price');
            }
        }
    }

    /**
     * Sincroniza la píldora flotante del precio en modo solo gráfico.
     * @param {string} textoPrecio - Precio formateado.
     * @param {string} claseOrigen - Clases que indican tendencia up/down.
     */
    function actualizarPildoraPrecioFlotante(textoPrecio, claseOrigen) {
        const { contenedorPrecioFlotante, valorPrecioFlotante } = elementosDOM;
        if (!contenedorPrecioFlotante || !valorPrecioFlotante) return;

        valorPrecioFlotante.textContent = textoPrecio;
        const tieneSubida = claseOrigen.includes('up');
        const tieneBajada = claseOrigen.includes('down');

        contenedorPrecioFlotante.className = 'floating-price' +
            (tieneSubida ? ' up' : '') +
            (tieneBajada ? ' down' : '');
    }

    /**
     * Alterna la pantalla completa nativa del contenedor del gráfico.
     */
    function alternarPantallaCompleta() {
        const { contenedorGrafico, cabeceraPrincipal } = elementosDOM;
        if (!contenedorGrafico) return;

        if (!estadoInterfaz.esPantallaCompleta) {
            const activarClaseCompleta = () => {
                estadoInterfaz.esPantallaCompleta = true;
                contenedorGrafico.classList.add('fullscreen');
                document.body.classList.add('fullscreen-active');
                if (cabeceraPrincipal) cabeceraPrincipal.style.display = 'none';
                GestorGrafico.redimensionarGrafico(300);
            };

            if (contenedorGrafico.requestFullscreen) {
                contenedorGrafico.requestFullscreen()
                    .then(activarClaseCompleta)
                    .catch(activarClaseCompleta);
            } else {
                activarClaseCompleta();
            }
        } else {
            const desactivarClaseCompleta = () => {
                estadoInterfaz.esPantallaCompleta = false;
                contenedorGrafico.classList.remove('fullscreen');
                document.body.classList.remove('fullscreen-active');
                if (cabeceraPrincipal && !estadoInterfaz.esModoSoloGrafico) {
                    cabeceraPrincipal.style.display = '';
                }
                GestorGrafico.redimensionarGrafico(300);
            };

            if (document.exitFullscreen) {
                document.exitFullscreen()
                    .then(desactivarClaseCompleta)
                    .catch(desactivarClaseCompleta);
            } else {
                desactivarClaseCompleta();
            }
        }
    }

    /**
     * Alterna el modo minimalista de "Solo Gráfico" (Foco).
     */
    function alternarModoSoloGrafico() {
        const { contenedorGrafico, cabeceraPrincipal } = elementosDOM;
        if (!contenedorGrafico) return;

        estadoInterfaz.esModoSoloGrafico = !estadoInterfaz.esModoSoloGrafico;

        if (estadoInterfaz.esModoSoloGrafico) {
            if (estadoInterfaz.esPantallaCompleta) {
                if (document.exitFullscreen) {
                    document.exitFullscreen().catch(() => {});
                }
                estadoInterfaz.esPantallaCompleta = false;
                contenedorGrafico.classList.remove('fullscreen');
                document.body.classList.remove('fullscreen-active');
            }

            contenedorGrafico.classList.add('chart-only');
            document.body.classList.add('chart-only-active');
            if (cabeceraPrincipal) cabeceraPrincipal.style.display = 'none';

            const precioActual = elementosDOM.etiquetaPrecioActivo ? elementosDOM.etiquetaPrecioActivo.textContent : '-';
            const claseActual = elementosDOM.etiquetaPrecioActivo ? elementosDOM.etiquetaPrecioActivo.className : '';
            actualizarPildoraPrecioFlotante(precioActual, claseActual);
        } else {
            contenedorGrafico.classList.remove('chart-only');
            document.body.classList.remove('chart-only-active');
            if (cabeceraPrincipal && !estadoInterfaz.esPantallaCompleta) {
                cabeceraPrincipal.style.display = '';
            }
        }

        GestorGrafico.redimensionarGrafico(300);
    }

    /**
     * Sale del modo solo gráfico.
     */
    function salirModoSoloGrafico() {
        if (estadoInterfaz.esModoSoloGrafico) {
            alternarModoSoloGrafico();
        }
    }

    /**
     * Actualiza la visibilidad del aviso de desconexión según el estado de red.
     */
    function actualizarBannerConexion() {
        const { bannerSinConexion } = elementosDOM;
        if (!bannerSinConexion) return;

        if (!navigator.onLine) {
            bannerSinConexion.classList.add('visible');
        } else {
            bannerSinConexion.classList.remove('visible');
        }
    }

    /**
     * Configura y enlaza todos los escuchadores de eventos de la interfaz.
     * @param {Object} controladores - Callbacks al interactuar con activos y temporalidades.
     */
    function inicializarEventosInterfaz(controladores) {
        cachearElementosDOM();

        const {
            pestañasActivos,
            botonesTiempo,
            botonMasTemporalidades,
            menuTemporalidadesExtra,
            botonExpandirPantalla,
            botonSoloGrafico,
            botonSalirSoloGrafico,
            contenedorGrafico,
            cabeceraPrincipal
        } = elementosDOM;

        // Selección de pestaña de activo
        pestañasActivos.forEach(pestaña => {
            pestaña.addEventListener('click', function() {
                pestañasActivos.forEach(p => p.classList.remove('active'));
                this.classList.add('active');

                const simboloSeleccionado = this.getAttribute('data-symbol');
                if (simboloSeleccionado && typeof controladores.alSeleccionarActivo === 'function') {
                    controladores.alSeleccionarActivo(simboloSeleccionado);
                }
            });
        });

        // Botones de temporalidad
        botonesTiempo.forEach(boton => {
            if (!boton.classList.contains('more-btn')) {
                boton.addEventListener('click', function() {
                    const todosLosBotonesTiempo = document.querySelectorAll('.time-btn:not(.more-btn)');
                    todosLosBotonesTiempo.forEach(b => b.classList.remove('active'));
                    this.classList.add('active');

                    const intervalo = this.getAttribute('data-interval');
                    if (intervalo && typeof controladores.alSeleccionarTemporalidad === 'function') {
                        controladores.alSeleccionarTemporalidad(intervalo);
                    }

                    if (menuTemporalidadesExtra) {
                        menuTemporalidadesExtra.classList.remove('visible');
                    }
                });
            }
        });

        // Menú desplegable de temporalidades adicionales
        if (botonMasTemporalidades && menuTemporalidadesExtra) {
            botonMasTemporalidades.addEventListener('click', function(evento) {
                evento.stopPropagation();
                menuTemporalidadesExtra.classList.toggle('visible');
            });

            document.addEventListener('click', function(evento) {
                if (!menuTemporalidadesExtra.contains(evento.target) && !botonMasTemporalidades.contains(evento.target)) {
                    menuTemporalidadesExtra.classList.remove('visible');
                }
            });
        }

        // Botón Pantalla Completa
        if (botonExpandirPantalla) {
            botonExpandirPantalla.addEventListener('click', alternarPantallaCompleta);
        }

        // Botón Solo Gráfico
        if (botonSoloGrafico) {
            botonSoloGrafico.addEventListener('click', alternarModoSoloGrafico);
        }

        // Botón Salir de Solo Gráfico
        if (botonSalirSoloGrafico) {
            botonSalirSoloGrafico.addEventListener('click', salirModoSoloGrafico);
        }

        // Detección de salida de pantalla completa nativa
        document.addEventListener('fullscreenchange', function() {
            if (!document.fullscreenElement && contenedorGrafico) {
                estadoInterfaz.esPantallaCompleta = false;
                contenedorGrafico.classList.remove('fullscreen');
                document.body.classList.remove('fullscreen-active');
                if (cabeceraPrincipal && !estadoInterfaz.esModoSoloGrafico) {
                    cabeceraPrincipal.style.display = '';
                }
                GestorGrafico.redimensionarGrafico(300);
            }
        });

        // Escucha de estado de red
        ventana.addEventListener('online', actualizarBannerConexion);
        ventana.addEventListener('offline', actualizarBannerConexion);
        actualizarBannerConexion();
    }

    ventana.InterfazUsuario = {
        inicializarEventosInterfaz,
        mostrarPrecioEnPantalla,
        actualizarBannerConexion,
        alternarPantallaCompleta,
        alternarModoSoloGrafico,
        salirModoSoloGrafico
    };
})(window);

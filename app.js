(function() {
    'use strict';

    const assetNames = {
        'BINANCE:BTCUSDT': 'Bitcoin',
        'BINANCE:ETHUSDT': 'Ethereum',
        'BINANCE:SOLUSDT': 'Solana',
        'BINANCE:XRPUSDT': 'Ripple',
        'TVC:GOLD': 'Oro',
        'TVC:SILVER': 'Plata'
    };

    let widget = null;
    let currentSymbol = 'BINANCE:BTCUSDT';
    let currentInterval = '1';

    function initWidget() {
        const container = document.getElementById('tradingview-widget');
        if (!container || typeof TradingView === 'undefined') {
            return;
        }

        if (widget) {
            try {
                widget.remove();
            } catch (e) {}
            widget = null;
        }

        container.innerHTML = '';

        widget = new TradingView.widget({
            autosize: true,
            width: '100%',
            height: '100%',
            symbol: currentSymbol,
            interval: currentInterval,
            theme: 'dark',
            locale: 'es',
            container_id: 'tradingview-widget',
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
        });

        window.tvWidget = widget;
    }

    async function fetchCryptoPrice(symbol) {
        const symbolMap = {
            'BINANCE:BTCUSDT': 'BTCUSDT',
            'BINANCE:ETHUSDT': 'ETHUSDT',
            'BINANCE:SOLUSDT': 'SOLUSDT',
            'BINANCE:XRPUSDT': 'XRPUSDT'
        };
        
        const binanceSymbol = symbolMap[symbol];
        if (!binanceSymbol) return null;
        
        try {
            const response = await fetch(`https://api.binance.com/api/v3/ticker/price?symbol=${binanceSymbol}`);
            const data = await response.json();
            return parseFloat(data.price);
        } catch (error) {
            console.error('Error fetching crypto price:', error);
            return null;
        }
    }

    async function updatePrice() {
        const priceElement = document.getElementById('asset-price');
        const nameElement = document.getElementById('asset-name');

        if (nameElement && assetNames[currentSymbol]) {
            nameElement.textContent = assetNames[currentSymbol];
        }

        if (!priceElement) return;

        let price = null;
        
        if (currentSymbol.startsWith('BINANCE:')) {
            price = await fetchCryptoPrice(currentSymbol);
        } else if (currentSymbol.startsWith('TVC:')) {
            price = null;
        }

        if (price !== null && !isNaN(price)) {
            const currentPriceText = priceElement.textContent.replace(/[^0-9.]/g, '');
            const currentPrice = currentPriceText ? parseFloat(currentPriceText) : NaN;
            
            priceElement.classList.remove('up', 'down');
            
            if (!isNaN(currentPrice) && currentPrice !== price) {
                priceElement.classList.add(price > currentPrice ? 'up' : 'down');
            }
            
            priceElement.textContent = '$' + price.toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });

            if (isChartOnly) {
                updateFloatingPrice();
            }
        } else if (currentSymbol.startsWith('TVC:')) {
            priceElement.textContent = '-';
            priceElement.classList.remove('up', 'down');
        }
    }

    function changeSymbol(symbol) {
        if (symbol === currentSymbol) return;
        
        currentSymbol = symbol;
        
        const assetTabs = document.querySelectorAll('.asset-tab');
        assetTabs.forEach(tab => {
            if (tab.getAttribute('data-symbol') === symbol) {
                tab.classList.add('active');
            } else {
                tab.classList.remove('active');
            }
        });
        
        initWidget();
        updatePrice();
    }

    function changeInterval(interval) {
        if (interval === currentInterval) return;
        
        currentInterval = interval;
        initWidget();
    }

    function init() {
        const assetTabs = document.querySelectorAll('.asset-tab');
        const timeButtons = document.querySelectorAll('.time-btn');
        const moreBtn = document.getElementById('more-timeframes-btn');
        const timeframesExtra = document.getElementById('timeframes-extra');

        if (assetTabs.length > 0) {
            assetTabs.forEach(tab => {
                tab.addEventListener('click', function() {
                    assetTabs.forEach(t => t.classList.remove('active'));
                    this.classList.add('active');
                    const symbol = this.getAttribute('data-symbol');
                    changeSymbol(symbol);
                });
            });
        }

        timeButtons.forEach(btn => {
            if (!btn.classList.contains('more-btn')) {
                btn.addEventListener('click', function() {
                    const allTimeButtons = document.querySelectorAll('.time-btn:not(.more-btn)');
                    allTimeButtons.forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                    const interval = this.getAttribute('data-interval');
                    if (interval) {
                        changeInterval(interval);
                        if (timeframesExtra) {
                            timeframesExtra.classList.remove('visible');
                        }
                    }
                });
            }
        });

        if (moreBtn && timeframesExtra) {
            moreBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                timeframesExtra.classList.toggle('visible');
            });

            document.addEventListener('click', function(e) {
                if (!timeframesExtra.contains(e.target) && !moreBtn.contains(e.target)) {
                    timeframesExtra.classList.remove('visible');
                }
            });
        }

        initFullscreen();

        setInterval(function() {
            updatePrice();
        }, 3000);
    }

    let isFullscreen = false;
    let isChartOnly = false;

    function toggleFullscreen() {
        const container = document.getElementById('chart-container');
        const header = document.querySelector('.header');
        
        if (!container) return;

        if (!isFullscreen) {
            if (container.requestFullscreen) {
                container.requestFullscreen().then(() => {
                    isFullscreen = true;
                    container.classList.add('fullscreen');
                    document.body.classList.add('fullscreen-active');
                    if (header) header.style.display = 'none';
                    handleResize();
                }).catch(() => {
                    container.classList.add('fullscreen');
                    document.body.classList.add('fullscreen-active');
                    isFullscreen = true;
                    if (header) header.style.display = 'none';
                    handleResize();
                });
            } else {
                container.classList.add('fullscreen');
                document.body.classList.add('fullscreen-active');
                isFullscreen = true;
                if (header) header.style.display = 'none';
                handleResize();
            }
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen().then(() => {
                    isFullscreen = false;
                    container.classList.remove('fullscreen');
                    document.body.classList.remove('fullscreen-active');
                    if (header && !isChartOnly) header.style.display = '';
                    handleResize();
                });
            } else {
                isFullscreen = false;
                container.classList.remove('fullscreen');
                document.body.classList.remove('fullscreen-active');
                if (header && !isChartOnly) header.style.display = '';
                handleResize();
            }
        }
    }

    function handleResize() {
        setTimeout(() => {
            if (window.tvWidget && typeof window.tvWidget.resize === 'function') {
                window.tvWidget.resize();
            }
        }, 300);
    }

    function toggleChartOnly() {
        const container = document.getElementById('chart-container');
        const header = document.querySelector('.header');
        
        if (!container) return;

        isChartOnly = !isChartOnly;

        if (isChartOnly) {
            if (isFullscreen) {
                if (document.exitFullscreen) {
                    document.exitFullscreen();
                }
                isFullscreen = false;
                container.classList.remove('fullscreen');
                document.body.classList.remove('fullscreen-active');
            }
            container.classList.add('chart-only');
            document.body.classList.add('chart-only-active');
            if (header) header.style.display = 'none';
            updateFloatingPrice();
        } else {
            container.classList.remove('chart-only');
            document.body.classList.remove('chart-only-active');
            if (header && !isFullscreen) header.style.display = '';
        }

        handleResize();
    }

    function exitChartOnly() {
        if (isChartOnly) {
            toggleChartOnly();
        }
    }

    function updateFloatingPrice() {
        const priceElement = document.getElementById('asset-price');
        const floatingPrice = document.getElementById('floating-price');
        const floatingValue = document.getElementById('floating-price-value');
        
        if (priceElement && floatingPrice && floatingValue) {
            const price = priceElement.textContent;
            floatingValue.textContent = price;
            floatingPrice.className = 'floating-price ' + (priceElement.classList.contains('up') ? 'up' : priceElement.classList.contains('down') ? 'down' : '');
        }
    }


    function initFullscreen() {
        const expandBtn = document.getElementById('expand-btn');
        const chartOnlyBtn = document.getElementById('chart-only-btn');
        const exitChartOnlyBtn = document.getElementById('exit-chart-only-btn');
        
        if (expandBtn) {
            expandBtn.addEventListener('click', toggleFullscreen);
        }

        if (chartOnlyBtn) {
            chartOnlyBtn.addEventListener('click', toggleChartOnly);
        }

        if (exitChartOnlyBtn) {
            exitChartOnlyBtn.addEventListener('click', exitChartOnly);
        }

        document.addEventListener('fullscreenchange', function() {
            const container = document.getElementById('chart-container');
            const header = document.querySelector('.header');
            
            if (!document.fullscreenElement && container) {
                isFullscreen = false;
                container.classList.remove('fullscreen');
                document.body.classList.remove('fullscreen-active');
                if (header && !isChartOnly) header.style.display = '';
                handleResize();
            }
        });
    }

    let resizeObserver;
    let resizeTimeout;
    
    function setupResizeObserver() {
        const container = document.getElementById('tradingview-widget');
        if (!container || !window.ResizeObserver) return;

        resizeObserver = new ResizeObserver(function() {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(function() {
                if (window.tvWidget && typeof window.tvWidget.resize === 'function') {
                    window.tvWidget.resize();
                }
            }, 250);
        });

        resizeObserver.observe(container);
    }

    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(function() {
            if (window.tvWidget && typeof window.tvWidget.resize === 'function') {
                window.tvWidget.resize();
            }
        }, 250);
    });

    function waitForTradingView() {
        if (typeof TradingView !== 'undefined') {
            init();
            initWidget();
            setupResizeObserver();
        } else {
            setTimeout(waitForTradingView, 100);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', waitForTradingView);
    } else {
        waitForTradingView();
    }

    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/service-worker.js')
                .then(registration => {
                    console.log('Service Worker registrado:', registration.scope);
                })
                .catch(error => {
                    console.log('Error al registrar Service Worker:', error);
                });
        });
    }

    function updateOfflineBanner() {
        const banner = document.getElementById('offline-banner');
        if (!banner) return;

        if (!navigator.onLine) {
            banner.classList.add('visible');
        } else {
            banner.classList.remove('visible');
        }
    }

    window.addEventListener('online', updateOfflineBanner);
    window.addEventListener('offline', updateOfflineBanner);
    
    updateOfflineBanner();
})();

class MenuPrincipal {
    constructor() {
        this.mensajesRedireccion = {
            deposit: "💰 Redireccionando al depósito...",
            sendmoney: "💸 Redireccionando para enviar dinero...",
            transactions: "📊 Cargando historial de transacciones..."
        };
        this.init();
    }

    init() {
        this.cacheDOM();
        this.bindEvents();
        this.mostrarSaldo();
    }

    cacheDOM() {
        this.$saldoElement = $("#monto-saldo");
        this.$mensajeRedireccion = $("#mensaje-redireccion");
        this.$actionCards = $(".action-card");
    }

    bindEvents() {
        this.$actionCards.on("click", (e) => this.redireccionar(e));
    }

    mostrarSaldo() {
        // Asume que 'saldo' viene de logica_global.js
        const saldoFormateado = saldo?.toLocaleString('es-CL') || '0';
        this.$saldoElement.text(saldoFormateado);
    }

    redireccionar(event) {
        event.preventDefault();
        const $target = $(event.currentTarget);
        const page = $target.data('page');
        const mensaje = this.mensajesRedireccion[page];
        const url = $target.attr('href');
        
        // Mostrar mensaje
        this.$mensajeRedireccion.find('.alert').html(`<i class="fas fa-spinner fa-spin mr-2"></i>${mensaje}`);
        this.$mensajeRedireccion.show();
        
        // Redirigir
        setTimeout(() => {
            window.location.href = url;
        }, 2000);
    }
}

// 🚀 Inicializar cuando DOM esté listo
$(() => {
    if (typeof saldo !== 'undefined') {
        new MenuPrincipal();
    }
});

class DepositoApp {
    constructor() {
        this.init();
    }

    init() {
        this.cacheDOM();
        this.bindEvents();
        this.mostrarSaldo();
    }

    cacheDOM() {
        this.$saldoElement = $("#monto-saldo");
        this.$formDeposit = $("#form-deposit");
        this.$depositAmount = $("#depositAmount");
        this.$depositSummary = $("#depositSummary");
        this.$depositConfirmTitle = $("#depositConfirmTitle");
        this.$depositConfirmAmount = $("#depositConfirmAmount");
    }

    bindEvents() {
        this.$formDeposit.on("submit", (e) => this.realizarDeposito(e));
        this.$depositAmount.on("input", () => this.validarMonto());
    }

    mostrarSaldo() {
        const saldoFormateado = saldo?.toLocaleString('es-CL') || '0';
        this.$saldoElement.text(saldoFormateado);
        this.$depositAmount.attr("max", saldo * 2); // Límite razonable
    }

    validarMonto() {
        const monto = parseFloat(this.$depositAmount.val()) || 0;
        this.$depositAmount.toggleClass("is-valid", monto >= 1000);
        this.$depositAmount.toggleClass("is-invalid", monto < 1000 && monto > 0);
    }

    realizarDeposito(e) {
        e.preventDefault();
        
        const monto = parseFloat(this.$depositAmount.val());
        
        if (monto < 1000) {
            alert("❌ Mínimo $1.000");
            this.$depositAmount.focus();
            return;
        }

        // Actualizar saldo
        this.aumentarSaldo(monto);
        
        // Mostrar confirmación
        this.mostrarConfirmacion(monto);
        
        // Reset form
        this.$formDeposit[0].reset();
        this.$depositAmount.val("");
    }

    aumentarSaldo(monto) {
        saldo = (saldo || 0) + monto;
        localStorage.setItem("saldo", saldo);
        this.mostrarSaldo();
    }

    mostrarConfirmacion(monto) {
        const mensaje = `¡Depósito exitoso!`;
        const montoFormateado = monto.toLocaleString('es-CL');
        
        this.$depositConfirmTitle.text(mensaje);
        this.$depositConfirmAmount.text(`$${montoFormateado}`);
        this.$depositSummary.slideDown().addClass("deposit-success");
        
        // Auto-ocultar
        setTimeout(() => {
            this.$depositSummary.slideUp();
        }, 5000);
    }
}

// 🚀 Inicializar cuando DOM esté listo
$(() => {
    if (typeof saldo !== 'undefined') {
        new DepositoApp();
    }
});

class TransaccionesApp {
    constructor() {
        this.transaccionesFiltradas = [];
        this.init();
    }

    init() {
        this.cacheDOM();
        this.bindEvents();
        this.render();
    }

    cacheDOM() {
        this.$listaTransacciones = $("#historialTransaccionesDOM");
        this.$searchTransactions = $("#searchTransactions");
        this.$filterType = $("#filterType");
        this.$totalTransacciones = $("#totalTransacciones");
        this.$emptyState = $("#emptyState");
    }

    bindEvents() {
        this.$searchTransactions.on("input", debounce(() => this.filtrar(), 300));
        this.$filterType.on("change", () => this.filtrar());
    }

    render() {
        if (!historialTransacciones || historialTransacciones.length === 0) {
            this.mostrarEstadoVacio();
            return;
        }

        this.transaccionesFiltradas = [...historialTransacciones];
        this.generarHTML();
        this.actualizarContador();
    }

    filtrar() {
        const query = this.$searchTransactions.val().toLowerCase().trim();
        const tipo = this.$filterType.val();

        this.transaccionesFiltradas = historialTransacciones.filter(t => {
            const matchesQuery = !query || 
                t.glosa.toLowerCase().includes(query) ||
                moment(t.fecha).format('DD/MM/YY').includes(query);
            
            const matchesType = !tipo || 
                (tipo === 'ingreso' && t.ingreso) || 
                (tipo === 'egreso' && t.egreso);

            return matchesQuery && matchesType;
        });

        this.generarHTML();
        this.actualizarContador();
    }

    generarHTML() {
        if (this.transaccionesFiltradas.length === 0) {
            this.mostrarEstadoVacio();
            return;
        }

        const html = this.transaccionesFiltradas.map(t => {
            const fecha = moment(t.fecha).format('DD/MM/YY HH:mm');
            const monto = t.monto.toLocaleString('es-CL');
            const tipoClase = t.ingreso ? 'ingreso' : 'egreso';
            const montoClase = t.ingreso ? 'monto-ingreso' : 'monto-egreso';

            return `
                <div class="transaction-card list-group-item ${tipoClase}" title="${t.glosa}">
                    <div class="transaction-header">
                        <div class="transaction-date">${fecha}</div>
                        <div class="badge badge-${tipoClase}">${t.ingreso ? 'INGRESO' : 'EGRESO'}</div>
                    </div>
                    <div class="transaction-glosa">${t.glosa}</div>
                    <div class="transaction-monto ${montoClase}">$${monto}</div>
                </div>
            `;
        }).join('');

        this.$listaTransacciones.html(html).parent().show();
        this.$emptyState.hide();
    }

    mostrarEstadoVacio() {
        this.$listaTransacciones.parent().hide();
        this.$emptyState.show();
        this.$totalTransacciones.text('0');
    }

    actualizarContador() {
        this.$totalTransacciones.text(this.transaccionesFiltradas.length);
    }
}

// 🛠️ UTILIDAD DEBUNCE
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 🚀 Inicializar
$(() => {
    if (typeof historialTransacciones !== 'undefined') {
        new TransaccionesApp();
    }
});

class WalletApp {
    constructor() {
        this.contactos = [
            {id:1, nombre:"Pedro", apellido:"Soto", cbu:"111111111", alias:"Pedrito", banco:"Banco Estado"},
            {id:2, nombre:"Carlos", apellido:"Pereira", cbu:"222222222", alias:"Carlitos", banco:"Banco Estado"},
            {id:3, nombre:"Marta", apellido:"Osorio", cbu:"333333333", alias:"Martita", banco:"Banco Falabella"}
        ];
        this.saldo = 1234567.89;
        this.selectedContact = null;
        this.init();
    }

    init() {
        this.bindEvents();
        this.renderContactos();
        this.updateSaldo();
    }

    bindEvents() {
        // Buscador
        $("#searchContact").on("input", () => this.buscar());
        
        // Agregar contacto
        $("#formAddContacto").on("submit", (e) => this.agregarContacto(e));
        
        // Transferencia
        $("#formTransfer").on("submit", (e) => this.transferir(e));
        
        // Seleccionar contacto
        $(document).on("click", ".contact-card", (e) => this.seleccionarContacto(e));
    }

    // 🎨 RENDERIZADO
    renderContactos(filtrados = this.contactos) {
        const html = filtrados.map(c => `
            <div class="contact-card list-group-item ${c.id === this.selectedContact?.id ? 'selected' : ''}" data-id="${c.id}">
                <span class="contact-name">${c.nombre} ${c.apellido}</span>
                <span class="contact-details">
                    CBU: ${c.cbu} | ${c.alias}<br>Banco: ${c.banco}
                </span>
            </div>
        `).join('');
        $("#contactList").html(html);
    }

    // 🔍 BÚSQUEDA
    buscar() {
        const query = $("#searchContact").val().toLowerCase().trim();
        if (!query) return this.renderContactos();
        
        const filtrados = this.contactos.filter(c => 
            [c.nombre, c.apellido, c.alias, `${c.nombre} ${c.apellido}`]
                .some(campo => campo.toLowerCase().includes(query))
        );
        this.renderContactos(filtrados);
    }

    // ➕ CONTACTOS
    agregarContacto(e) {
        e.preventDefault();
        const nuevo = {
            id: Date.now(),
            nombre: $("#nombre").val(),
            apellido: $("#apellido").val(),
            cbu: $("#cbu").val(),
            alias: $("#alias").val(),
            banco: $("#banco").val()
        };
        this.contactos.push(nuevo);
        alert(`✅ ${nuevo.nombre} ${nuevo.apellido} agregado`);
        $("#modalAgregar").modal("hide");
        $("#formAddContacto")[0].reset();
        this.renderContactos();
    }

    // 🎯 SELECCIÓN
    seleccionarContacto(e) {
        $(".contact-card").removeClass("selected");
        this.selectedContact = this.contactos.find(c => c.id == $(e.currentTarget).data("id"));
        $(e.currentTarget).addClass("selected");
        $("#contactoInfo").html(`
            <strong>${this.selectedContact.nombre} ${this.selectedContact.apellido}</strong><br>
            CBU: ${this.selectedContact.cbu} | ${this.selectedContact.banco}
        `);
    }

    // 💰 TRANSFERENCIA
    transferir(e) {
        e.preventDefault();
        if (!this.selectedContact) {
            alert("❌ Selecciona un contacto");
            return;
        }
        
        const monto = parseFloat($("#monto").val());
        if (monto > this.saldo) {
            alert(`❌ Saldo insuficiente: $${this.saldo.toLocaleString()}`);
            return;
        }
        
        this.saldo -= monto;
        alert(`✅ Transferido $${monto.toLocaleString()} a ${this.selectedContact.nombre}`);
        $("#modalTransfer").modal("hide");
        this.updateSaldo();
        $("#formTransfer")[0].reset();
    }

    updateSaldo() {
        $(".saldo-display").text(this.saldo.toLocaleString("es-CL"));
        $("#monto").attr("max", this.saldo);
    }
}

// 🚀 INIT
$(() => new WalletApp());

document.addEventListener("DOMContentLoaded", function () {

    const IVA = 19;
    let numeroFactura = 1;

    const form = document.getElementById("facturaForm");

    form.onsubmit = function (e) {
        e.preventDefault();

        const datos = new FormData(form);

        const cliente = datos.get("cliente");
        const producto = datos.get("producto");
        const precio = Number(datos.get("precio"));
        const cantidad = Number(datos.get("cantidad"));

        const subtotal = precio * cantidad;
        const valorIVA = subtotal * IVA / 100;
        const total = subtotal + valorIVA;

        alert(
            "FACTURA N° " + numeroFactura + "\n\n" +
            "Cliente: " + cliente + "\n" +
            "Producto: " + producto + "\n\n" +
            "Subtotal: $" + subtotal + "\n" +
            "IVA (" + IVA + "%): $" + valorIVA + "\n" +
            "TOTAL A PAGAR: $" + total
        );

        numeroFactura++;
        form.reset();
    };

});

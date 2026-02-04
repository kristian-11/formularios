document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("imcForm");

    form.onsubmit = function (e) {
        e.preventDefault();

        const datos = new FormData(form);

        const peso = Number(datos.get("peso"));
        const altura = Number(datos.get("altura"));

        const imc = peso / (altura * altura);

        let mensaje;

        if (imc < 18.5) {
            mensaje = "Bajo peso";
        } else if (imc < 25) {
            mensaje = "Peso normal";
        } else if (imc < 30) {
            mensaje = "Sobrepeso";
        } else {
            mensaje = "Obesidad";
        }

        alert(
            "RESULTADO IMC\n\n" +
            "Peso: " + peso + " kg\n" +
            "Altura: " + altura + " m\n\n" +
            "IMC: " + imc.toFixed(2) + "\n" +
            "Estado: " + mensaje
        );

        form.reset();
    };

});

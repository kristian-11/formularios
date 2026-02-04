document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("myForm");
  const resultados = document.getElementById("resultados");

  form.onsubmit = function (e) {
    e.preventDefault();

    const datos = new FormData(form);
    const n1 = Number(datos.get("num1"));
    const n2 = Number(datos.get("num2"));

    const suma = n1 + n2;
    const resta = n1 - n2;
    const multiplicacion = n1 * n2;
    const division = n2 === 0 ? "No se puede dividir por 0" : n1 / n2;

    alert(
     "Suma: " + suma + "\n" +
     "Resta: " + resta + "\n" +
     "Multiplicación: " + multiplicacion + "\n" +
     "División: " + division
    );
  };
});

document.getElementById('myForm').onsubmit = function (e) {
    e.preventDefault();
    const datos = new FormData(this);
    let texto = '';
    for (const [nombre, valor] of datos) texto += nombre + ': ' + valor + '\n';
    alert(texto);
};



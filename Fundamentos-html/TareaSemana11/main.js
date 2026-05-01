// Seleccionamos los elementos
const formulario = document.getElementById('miFormulario');
const textoConfirmacion = document.getElementById('confirmacion');

// Escuchamos cuando el usuario hace clic en el botón de enviar
formulario.addEventListener('submit', function(event) {
    // 1. Evitamos que la página se recargue
    event.preventDefault();

    // 2. Recopilamos los datos de los inputs
    const nombre = document.getElementById('nombre').value;
    const correo = document.getElementById('email').value;

    // 3. Mostramos el mensaje en pantalla (alert)
    alert(`¡Mensaje enviado!\n\nNombre: ${nombre}\nCorreo: ${correo}`);

    // 4. Mostramos el texto de éxito debajo del formulario
    textoConfirmacion.innerText = `Gracias ${nombre}, tus datos han sido recibidos.`;
    textoConfirmacion.style.display = 'block';

    // 5. Limpiamos el formulario
    formulario.reset();
});
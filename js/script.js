alert("¿Preparad@s para la mejor pagina del mundo mundial?");

function bienvenida(){alert("la receta con más aura")};

const boton = document.getElementById('boton-tema');

boton.addEventListener('click', () => {
  // toggle agrega la clase si no está, y la quita si ya está
  document.body.classList.toggle('modo-oscuro');
});


function Creditos(){alert("Mateo Ozorio alumno de potrero digital")};
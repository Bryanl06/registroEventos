//En esta linea hacemos referencia a los elementos de nuestro archivo html.
const form = document.getElementById('events');
const listEvent = document.getElementById('listaEvent');
const cancelarB = document.getElementById('cancelarB');

//En esta linea cargamos los elementos guardados cuando lo iniciamos
document.addEventListener('DOMContentLoaded', mostrarEvent);

//En esta linea manejamos el formulario.
form.addEventListener('submit', function(e){
    e.preventDefault()

    const nombre = document.getElementById('nombre').value.trim();
    const fecha = document.getElementById('fecha').value;
    const hora = document.getElementById('hora').value;

    if (nombre === '' || fecha === '' || hora === '') {
        alert('Por favor, rellena todos los campos.')
        return;
    }

    const nuevoEvent = { nombre, fecha, hora};

    //En esta linea recibimos los eventos/elementos guardados
    const eventos = JSON.parse(localStorage.getItem('eventos')) || [];
    eventos.push(nuevoEvent);

    //En esta linea guardamos otra vez los elementos.
    localStorage.setItem('eventos', JSON.stringify(eventos));

    mostrarEvent();

   //En esta line limpiamos el formulario
    form.reset();
});

//En esta linea limpiamos los campos, ya que es el boton de cancelar
cancelarB.addEventListener('click', () =>form.reset());

function mostrarEvent() {
    listEvent.innerHTML = '';
    const eventos = JSON.parse(localStorage.getItem('eventos')) || [];

    eventos.forEach((evento,index) => {
        const li = document.createElement('li');
        li.textContent = `${evento.nombre} - ${evento.fecha} - ${evento.hora}`;

        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.onclick = () => eliminarEvent(index);

        li.appendChild(btnEliminar);
        listEvent.appendChild(li);
    });
}


function eliminarEvent(index){
    const eventos = JSON.parse(localStorage.getItem('eventos')) || [];
    eventos.splice(index, 1);
    localStorage.setItem('eventos', JSON.stringify(eventos));
    mostrarEvent();
}
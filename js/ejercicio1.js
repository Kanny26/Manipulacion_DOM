const formulario = document.querySelector('form');
const nombre = document.querySelector('#nombre');
const cuerpo = document.querySelector('#cuerpo');
const tareas = document.querySelector('#tareas');

formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    // Limpiar errores
    nombre.classList.remove('error');
    cuerpo.classList.remove('error');
    
    // Validar
    if (nombre.value === '' || cuerpo.value === '') {
        if (nombre.value.trim() === '') nombre.classList.add('error');
        alert('El campo no puede estar vacío');
        if (cuerpo.value.trim() === '') cuerpo.classList.add('error');
        alert('El campo no puede estar vacío');
        return;
    }
    
    // Crear tarea
    const tarea1 = document.createElement('p');
    tarea1.textContent = `Nombre: ${nombre.value}`;
    tareas.appendChild(tarea1);
    
    const tarea2 = document.createElement('p');
    tarea2.textContent = `Tarea: ${cuerpo.value}`;
    tareas.appendChild(tarea2);

    // Limpiar formulario
    formulario.reset(); 
}); 

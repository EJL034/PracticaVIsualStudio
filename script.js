document.addEventListener('DOMContentLoaded', () => {
    const notaForm = document.getElementById('nota-form');
    const notaInput = document.getElementById('nota-input');
    const listaNotas = document.getElementById('lista-notas');

    notaForm.addEventListener('submit', (e) => {
        e.preventDefault(); 
        const notaTexto = notaInput.value.trim();

        if (notaTexto !== '') {
            agregarNotaALaLista(notaTexto);
            notaInput.value = ''; 
        } else {
            alert('¡La nota no puede estar vacía!');
        }
    });

    /**
     * Crea un elemento <li> con el contenido y los botones de acción.
     * @param {string} texto - El contenido de la nota.
     */
    function agregarNotaALaLista(texto) {
        const nuevaNota = document.createElement('li');

        // 1. Contenedor del Contenido de la Nota
        const contenidoDiv = document.createElement('div');
        contenidoDiv.classList.add('nota-contenido');
        contenidoDiv.textContent = texto;

        // 2. Contenedor de Acciones (Botones)
        const accionesDiv = document.createElement('div');
        accionesDiv.classList.add('nota-acciones');

        // 3. Botón de Editar
        const botonEditar = document.createElement('button');
        botonEditar.textContent = 'Editar';
        botonEditar.classList.add('boton-editar');
        botonEditar.addEventListener('click', () => manejarEdicion(nuevaNota, contenidoDiv, botonEditar));

        // 4. Botón de Eliminar
        const botonEliminar = document.createElement('button');
        botonEliminar.textContent = 'Eliminar';
        botonEliminar.classList.add('boton-eliminar');
        botonEliminar.addEventListener('click', () => manejarEliminacion(nuevaNota));

        // 5. Ensamblar la nota
        accionesDiv.appendChild(botonEditar);
        accionesDiv.appendChild(botonEliminar);
        nuevaNota.appendChild(contenidoDiv);
        nuevaNota.appendChild(accionesDiv);

        // Añadir al contenedor
        listaNotas.prepend(nuevaNota); 
    }


    /**
     * Alterna entre el modo de visualización y edición de la nota.
     * @param {HTMLElement} liElement - El elemento <li> completo de la nota.
     * @param {HTMLElement} contenidoDiv - El <div> que contiene el texto de la nota.
     * @param {HTMLElement} botonEditar - El botón que activó la acción.
     */
    function manejarEdicion(liElement, contenidoDiv, botonEditar) {
        // Modo de Edición: Si el botón dice 'Editar'
        if (botonEditar.textContent === 'Editar') {
            // Crear un <textarea> con el contenido actual
            const textarea = document.createElement('textarea');
            textarea.value = contenidoDiv.textContent;
            
            // Reemplazar el <div> por el <textarea>
            contenidoDiv.innerHTML = '';
            contenidoDiv.appendChild(textarea);

            // Cambiar el texto del botón a "Guardar"
            botonEditar.textContent = 'Guardar';
            textarea.focus(); // Poner el cursor en el campo
        } 
        // Modo de Guardar: Si el botón dice 'Guardar'
        else {
            const textarea = contenidoDiv.querySelector('textarea');
            const nuevoTexto = textarea.value.trim();

            if (nuevoTexto !== '') {
                // Reemplazar el <textarea> por el texto simple
                contenidoDiv.innerHTML = nuevoTexto; 
                
                // Volver a cambiar el texto del botón a "Editar"
                botonEditar.textContent = 'Editar';
            } else {
                alert('No puedes guardar una nota vacía. ¡Elimínala si ya no la necesitas!');
            }
        }
    }


    /**
     * Elimina el elemento <li> completo de la lista.
     * @param {HTMLElement} liElement - El elemento <li> a eliminar.
     */
    function manejarEliminacion(liElement) {
        const confirmar = confirm('¿Estás seguro de que quieres eliminar esta nota?');
        if (confirmar) {
            liElement.remove();
        }
    }
});
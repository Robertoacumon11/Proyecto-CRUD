// ========== Renderizar Contactos ==========

function actualizarStats(total, filtrados) {
    const elTotal = document.getElementById('statTotal');
    const elFiltrados = document.getElementById('statFiltrados');
    if (elTotal) elTotal.textContent = total;
    if (elFiltrados) elFiltrados.textContent = filtrados;
}

function renderizarContactos(contactos) {
    const gridContactos = document.getElementById('gridContactos');
    const mensajeVacio = document.getElementById('mensajeVacio');

    actualizarStats(todosContactos ? todosContactos.length : 0, contactos ? contactos.length : 0);

    if (!contactos || contactos.length === 0) {
        gridContactos.innerHTML = '';
        mensajeVacio.style.display = 'block';
        return;
    }

    mensajeVacio.style.display = 'none';
    gridContactos.innerHTML = contactos.map(contacto => `
        <div class="card-contacto" onclick="abrirModalVer(${contacto.id})">
            <div class="card-header">
                <div class="card-icon">
                    <i class="fas fa-user-circle"></i>
                </div>
                <div class="card-titulo">
                    <h3>${contacto.nombre}</h3>
                    <p>${new Date(contacto.fecha_creacion).toLocaleDateString('es-ES')}</p>
                </div>
            </div>
            
            <div class="card-body">
                <div class="info-item">
                    <i class="fas fa-envelope"></i>
                    <a href="mailto:${contacto.email}">${contacto.email}</a>
                </div>
                <div class="info-item">
                    <i class="fas fa-phone"></i>
                    <a href="tel:${contacto.telefono}">${contacto.telefono}</a>
                </div>
                ${contacto.ciudad ? `
                    <div class="info-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${contacto.ciudad}</span>
                    </div>
                ` : ''}
                ${contacto.notas ? `
                    <div class="info-item">
                        <i class="fas fa-sticky-note"></i>
                        <span>${contacto.notas.substring(0, 50)}...</span>
                    </div>
                ` : ''}
            </div>

            <div class="card-footer">
                <button class="btn btn-sm btn-info" onclick="event.stopPropagation(); abrirModalVer(${contacto.id})">
                    <i class="fas fa-eye"></i> Ver
                </button>
                <button class="btn btn-sm btn-warning" onclick="event.stopPropagation(); abrirModalEditar(${contacto.id})">
                    <i class="fas fa-edit"></i> Editar
                </button>
                <button class="btn btn-sm btn-danger" onclick="event.stopPropagation(); confirmarEliminar(${contacto.id})">
                    <i class="fas fa-trash"></i> Eliminar
                </button>
            </div>
        </div>
    `).join('');
}

// ========== Funciones de Modal ==========

function abrirModal() {
    document.getElementById('modalContacto').classList.add('active');
}

function cerrarModal() {
    document.getElementById('modalContacto').classList.remove('active');
    limpiarFormulario();
}

function abrirModalCrear() {
    document.getElementById('modalTitulo').textContent = 'Nuevo Contacto';
    limpiarFormulario();
    contactoActual = null;
    abrirModal();
}

async function abrirModalEditar(id) {
    contactoActual = await obtenerContactoPorId(id);
    
    if (!contactoActual) return;

    document.getElementById('modalTitulo').textContent = `Editar: ${contactoActual.nombre}`;
    document.getElementById('nombre').value = contactoActual.nombre;
    document.getElementById('email').value = contactoActual.email;
    document.getElementById('telefono').value = contactoActual.telefono;
    document.getElementById('ciudad').value = contactoActual.ciudad || '';
    document.getElementById('notas').value = contactoActual.notas || '';

    abrirModal();
}

async function abrirModalVer(id) {
    contactoActual = await obtenerContactoPorId(id);
    
    if (!contactoActual) return;

    document.getElementById('verNombre').textContent = contactoActual.nombre;
    document.getElementById('verEmail').innerHTML = `<a href="mailto:${contactoActual.email}">${contactoActual.email}</a>`;
    document.getElementById('verTelefono').innerHTML = `<a href="tel:${contactoActual.telefono}">${contactoActual.telefono}</a>`;
    document.getElementById('verCiudad').textContent = contactoActual.ciudad || 'No especificada';
    document.getElementById('verNotas').textContent = contactoActual.notas || 'Sin notas';
    document.getElementById('verFecha').textContent = new Date(contactoActual.fecha_creacion).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    document.getElementById('modalVer').classList.add('active');
}

function cerrarModalVer() {
    document.getElementById('modalVer').classList.remove('active');
    contactoActual = null;
}

function editarContactoModal() {
    if (contactoActual) {
        const id = contactoActual.id;
        cerrarModalVer();
        abrirModalEditar(id);
    }
}

function eliminarContactoModal() {
    if (contactoActual) {
        const id = contactoActual.id;
        cerrarModalVer();
        confirmarEliminar(id);
    }
}

// ========== Guardado de Contactos ==========

async function guardarContacto(event) {
    event.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const ciudad = document.getElementById('ciudad').value.trim();
    const notas = document.getElementById('notas').value.trim();

    // Validación
    if (!nombre || !email || !telefono) {
        mostrarNotificacion('Por favor completa los campos requeridos', 'error');
        return;
    }

    const datos = { nombre, email, telefono, ciudad, notas };

    let resultado;
    if (contactoActual && contactoActual.id) {
        // Actualizar
        resultado = await actualizarContacto(contactoActual.id, datos);
    } else {
        // Crear
        resultado = await crearContacto(datos);
    }

    if (resultado) {
        cerrarModal();
        await obtenerContactos();
    }
}

// ========== Eliminación de Contactos ==========

function confirmarEliminar(id) {
    if (confirm('¿Estás seguro de que deseas eliminar este contacto? Esta acción no se puede deshacer.')) {
        eliminarContactoConfirmado(id);
    }
}

async function eliminarContactoConfirmado(id) {
    const resultado = await eliminarContacto(id);
    if (resultado) {
        await obtenerContactos();
    }
}

// ========== Búsqueda y Filtrado ==========

function filtrarContactos() {
    const buscar = document.getElementById('buscar').value.toLowerCase();

    const contactosFiltrados = todosContactos.filter(contacto => {
        return (
            contacto.nombre.toLowerCase().includes(buscar) ||
            contacto.email.toLowerCase().includes(buscar) ||
            contacto.telefono.toLowerCase().includes(buscar) ||
            (contacto.ciudad && contacto.ciudad.toLowerCase().includes(buscar))
        );
    });

    actualizarStats(todosContactos.length, contactosFiltrados.length);
    renderizarContactos(contactosFiltrados);
}

// ========== Notificaciones ==========

function mostrarNotificacion(mensaje, tipo = 'info') {
    const notificacion = document.getElementById('notificacion');
    notificacion.textContent = mensaje;
    notificacion.className = `notificacion ${tipo} show`;

    setTimeout(() => {
        notificacion.classList.remove('show');
    }, 4000);
}

// ========== Utilidades ==========

function limpiarFormulario() {
    document.getElementById('formContacto').reset();
    contactoActual = null;
}

// ========== Inicialización ==========

document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ Cargando contactos...');
    obtenerContactos();

    // Cerrar modal al hacer click fuera
    window.onclick = (event) => {
        const modalContacto = document.getElementById('modalContacto');
        const modalVer = document.getElementById('modalVer');

        if (event.target === modalContacto) {
            cerrarModal();
        }
        if (event.target === modalVer) {
            cerrarModalVer();
        }
    };

    // Tecla ESC para cerrar modales
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            cerrarModal();
            cerrarModalVer();
        }
    });
});

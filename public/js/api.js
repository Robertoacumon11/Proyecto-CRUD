// Variables globales
const API_URL = 'http://localhost:3000/api/contactos';
let contactoActual = null;
let todosContactos = [];

// ========== Funciones de API ==========

// Obtener todos los contactos
async function obtenerContactos() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Error al obtener contactos');
        
        todosContactos = await response.json();
        renderizarContactos(todosContactos);
        
        return todosContactos;
    } catch (error) {
        console.error('Error:', error);
        mostrarNotificacion('Error al cargar los contactos', 'error');
        return [];
    }
}

// Obtener contacto por ID
async function obtenerContactoPorId(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        if (!response.ok) throw new Error('Contacto no encontrado');
        
        return await response.json();
    } catch (error) {
        console.error('Error:', error);
        mostrarNotificacion('Error al obtener el contacto', 'error');
        return null;
    }
}

// Crear nuevo contacto
async function crearContacto(datos) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(datos)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Error al crear contacto');
        }

        const nuevoContacto = await response.json();
        mostrarNotificacion(`✅ Contacto "${nuevoContacto.nombre}" creado exitosamente`, 'success');
        return nuevoContacto;
    } catch (error) {
        console.error('Error:', error);
        mostrarNotificacion(error.message || 'Error al crear contacto', 'error');
        return null;
    }
}

// Actualizar contacto
async function actualizarContacto(id, datos) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(datos)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Error al actualizar contacto');
        }

        const contactoActualizado = await response.json();
        mostrarNotificacion(`✅ Contacto "${contactoActualizado.nombre}" actualizado exitosamente`, 'success');
        return contactoActualizado;
    } catch (error) {
        console.error('Error:', error);
        mostrarNotificacion(error.message || 'Error al actualizar contacto', 'error');
        return null;
    }
}

// Eliminar contacto
async function eliminarContacto(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            }
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Error al eliminar contacto');
        }

        const resultado = await response.json();
        mostrarNotificacion(`✅ Contacto "${resultado.contacto.nombre}" eliminado exitosamente`, 'success');
        return true;
    } catch (error) {
        console.error('Error:', error);
        mostrarNotificacion(error.message || 'Error al eliminar contacto', 'error');
        return false;
    }
}

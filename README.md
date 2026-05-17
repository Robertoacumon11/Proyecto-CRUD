# 📔 Agenda de Contactos - CRUD con Node.js y PostgreSQL

Una aplicación moderna para gestionar tus contactos con interfaz web responsive. Backend en Node.js/Express y base de datos PostgreSQL.

## 🎯 Características

✅ **Crear** nuevos contactos  
✅ **Leer** y visualizar detalles  
✅ **Actualizar** información existente  
✅ **Eliminar** contactos  
✅ Interfaz moderna con HTML, CSS y JavaScript puro  
✅ Responsive para móviles y desktop  
✅ API REST con Node.js  
✅ Base de datos PostgreSQL  
✅ Búsqueda en tiempo real  

## 📦 Requisitos

- **Node.js** (v14 o superior)
- **npm** (viene con Node.js)
- **PostgreSQL** (v12 o superior)

## 🚀 Instalación y Configuración

### 1. Crear la base de datos en PostgreSQL

```bash
# Accede a PostgreSQL
psql -U postgres

# Crea la base de datos
CREATE DATABASE crud_contactos;

# Salir
\q
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar conexión a base de datos

La app **no crea la base de datos**, solo crea/verifica la tabla `contactos` dentro de una BD existente.

Crea un archivo `.env` en la raíz del proyecto:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=crud_contactos
```

Si ya tienes otra base creada en PostgreSQL, cambia `DB_NAME` por ese nombre exacto.

### 4. Iniciar la aplicación

```bash
# Modo producción
npm start

# Modo desarrollo (con recarga automática)
npm run dev
```

### 5. Abrir en el navegador

```
http://localhost:3000
```

## 📁 Estructura del Proyecto

```
Proyecto CRUD/
├── app.js                    # Servidor backend (API REST)
├── package.json              # Dependencias y scripts
├── public/                   # Archivos estáticos (frontend)
│   ├── index.html           # Página principal
│   ├── css/
│   │   └── styles.css       # Estilos (CSS puro)
│   └── js/
│       ├── api.js           # Funciones para llamadas AJAX
│       └── app.js           # Lógica del frontend
└── README.md                # Este archivo
```

## 🔧 API Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/contactos` | Obtener todos los contactos |
| GET | `/api/contactos/:id` | Obtener un contacto específico |
| POST | `/api/contactos` | Crear nuevo contacto |
| PUT | `/api/contactos/:id` | Actualizar un contacto |
| DELETE | `/api/contactos/:id` | Eliminar un contacto |

### Ejemplos de uso:

**Crear contacto:**
```bash
curl -X POST http://localhost:3000/api/contactos \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Juan García",
    "email": "juan@example.com",
    "telefono": "+34 612 345 678",
    "ciudad": "Madrid",
    "notas": "Contacto importante"
  }'
```

**Obtener todos:**
```bash
curl http://localhost:3000/api/contactos
```

**Actualizar:**
```bash
curl -X PUT http://localhost:3000/api/contactos/1 \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Juan García López",
    "email": "juan.nuevo@example.com",
    "telefono": "+34 623 456 789"
  }'
```

**Eliminar:**
```bash
curl -X DELETE http://localhost:3000/api/contactos/1
```

## 💾 Estructura de Datos en PostgreSQL

```sql
CREATE TABLE contactos (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  telefono VARCHAR(20) NOT NULL,
  ciudad VARCHAR(50),
  notas TEXT,
  fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🎨 Características del Frontend

- **Interfaz moderna y limpia** con gradientes y sombras
- **Tarjetas interactivas** con animaciones suaves
- **Modal para crear/editar** contactos
- **Búsqueda en tiempo real** por nombre, email, teléfono o ciudad
- **Responsivo** en dispositivos móviles
- **Notificaciones flotantes** para feedback del usuario
- **Links directos** para email y teléfono

## 🔌 Tecnologías Usadas

### Backend
- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web
- **PostgreSQL** - Base de datos relacional
- **pg** - Driver PostgreSQL para Node.js
- **CORS** - Manejo de recursos entre orígenes

### Frontend
- **HTML5** - Estructura
- **CSS3** - Estilos (Flexbox, Grid, Animaciones)
- **JavaScript Vanilla** - Lógica e interactividad
- **Font Awesome** - Iconos

## 🐛 Solución de Problemas

### PostgreSQL no está ejecutándose
```bash
# En Windows, inicia el servicio
net start postgresql-x64-14

# En macOS
brew services start postgresql

# En Linux
sudo systemctl start postgresql
```

### Error: "Cannot find module 'pg'"
```bash
npm install pg
```

### Error: "ECONNREFUSED" (conexión rechazada)
- Verifica que PostgreSQL está ejecutándose
- Comprueba el usuario, contraseña y puerto en `.env`
- Asegúrate de que la base de datos existe

### Puerto ya está en uso
```javascript
// En app.js, cambia el puerto:
const PORT = 3001; // o cualquier otro puerto libre
```

## 📝 Notas

- La tabla se crea automáticamente al iniciar la aplicación
- Los datos se persisten en PostgreSQL
- La aplicación es completamente responsiva
- Puedes exportar datos desde PostgreSQL usando `pg_dump`

## 📚 Recursos

- [Node.js Docs](https://nodejs.org/docs/)
- [Express.js Guide](https://expressjs.com/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [pg npm Package](https://www.npmjs.com/package/pg)

## 📄 Licencia

Libre para usar y modificar

---

¡Disfruta tu agenda de contactos profesional! 📞📧✨


# Pastelería Castillo Web

Sitio web con backend Node.js, Express y base de datos relacional SQLite.

## Tecnologías
- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js, Express
- **Base de datos**: SQLite (relacional)
- **ORM**: SQL directo

## Diagrama Entidad-Relación (ER)

```
┌─────────────────┐       ┌─────────────────┐
│   Categories    │       │    Products     │
├─────────────────┤       ├─────────────────┤
│ id (PK)         │◄──────┤ id (PK)         │
│ name            │   1   │ name            │
│ icon            │       │ price           │
└─────────────────┘       │ icon            │
                          │ category_id (FK)│
                          └─────────────────┘
```

### Entidades

**Categories**
- `id`: INTEGER PRIMARY KEY AUTOINCREMENT
- `name`: TEXT NOT NULL
- `icon`: TEXT NOT NULL

**Products**
- `id`: INTEGER PRIMARY KEY AUTOINCREMENT
- `name`: TEXT NOT NULL
- `price`: TEXT NOT NULL
- `icon`: TEXT NOT NULL
- `category_id`: INTEGER FOREIGN KEY → Categories.id

### Relaciones
- Un producto pertenece a una categoría (N:1)
- Una categoría puede tener muchos productos (1:N)

## Instalación y Ejecución

1. Instalar dependencias:
   ```bash
   npm install
   ```

2. Ejecutar el servidor:
   ```bash
   npm start
   ```

3. Abrir el navegador en `http://localhost:3000`

## API Endpoints

### GET /api/products
Obtiene todos los productos agrupados por categoría.

### GET /api/categories
Obtiene todas las categorías.

### POST /api/products
Crea un nuevo producto.
Body: `{ "name": "Producto", "price": "1,00 €", "icon": "fas fa-icon", "category_id": 1 }`

### PUT /api/products/:id
Actualiza un producto.

### DELETE /api/products/:id
Elimina un producto.

## CRUD Operations
- **Create**: POST /api/products
- **Read**: GET /api/products
- **Update**: PUT /api/products/:id
- **Delete**: DELETE /api/products/:id

## Base de Datos
La base de datos SQLite (`pasteleria.db`) se crea automáticamente al iniciar el servidor con datos iniciales.
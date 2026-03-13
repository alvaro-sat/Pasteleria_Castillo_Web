const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Database setup
const db = new sqlite3.Database('./pasteleria.db', (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Connected to SQLite database.');
        initializeDatabase();
    }
});

// Initialize database tables
function initializeDatabase() {
    // Create categories table
    db.run(`CREATE TABLE IF NOT EXISTS categories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        icon TEXT NOT NULL
    )`);

    // Create products table
    db.run(`CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        price TEXT NOT NULL,
        icon TEXT NOT NULL,
        category_id INTEGER,
        FOREIGN KEY (category_id) REFERENCES categories (id)
    )`);

    // Insert initial data
    insertInitialData();
}

// Insert initial categories and products
function insertInitialData() {
    // Check if data already exists
    db.get("SELECT COUNT(*) as count FROM categories", (err, row) => {
        if (err) {
            console.error('Error checking categories:', err);
            return;
        }

        if (row.count === 0) {
            // Insert categories
            const categories = [
                { name: 'Pan', icon: 'fas fa-bread-slice' },
                { name: 'Bollería', icon: 'fas fa-croissant' },
                { name: 'Postres', icon: 'fas fa-ice-cream' }
            ];

            categories.forEach(cat => {
                db.run("INSERT INTO categories (name, icon) VALUES (?, ?)", [cat.name, cat.icon]);
            });

            // Insert products
            const products = [
                // Pan
                ['Alcachofa', '0,50 €', 'fas fa-wheat-awn', 1],
                ['Baguet', '1 €', 'fas fa-bread-slice', 1],
                ['Campestre', '1 €', 'fas fa-wheat-awn', 1],
                ['Candeal Grande', '2,20 €', 'fas fa-wheat-awn', 1],
                ['Candeal Pequeño', '1,50 €', 'fas fa-wheat-awn', 1],
                ['Centeno', '1,20 €', 'fas fa-wheat-awn', 1],
                ['Cereales', '1,10 €', 'fas fa-wheat-awn', 1],
                ['Chapata Grande', '1,80 €', 'fas fa-bread-slice', 1],
                ['Chapata Peq.', '1 €', 'fas fa-bread-slice', 1],
                ['Fabiola', '1,10 €', 'fas fa-wheat-awn', 1],
                ['Integral', '1 €', 'fas fa-wheat-awn', 1],
                ['Interal', '1,50 €', 'fas fa-wheat-awn', 1],
                ['Leña', '1 €', 'fas fa-wheat-awn', 1],
                ['Madrileno', '1 €', 'fas fa-wheat-awn', 1],
                ['Mini Integral', '0,60 €', 'fas fa-wheat-awn', 1],
                ['Pan de Maíz', '1,50 €', 'fas fa-wheat-awn', 1],
                ['Payes Grande', '2,20 €', 'fas fa-wheat-awn', 1],
                ['Payes Pequeño', '1,50 €', 'fas fa-wheat-awn', 1],
                ['Picos', '1 €', 'fas fa-wheat-awn', 1],
                ['Pistola', '0,75 €', 'fas fa-wheat-awn', 1],
                ['Pistolín', '0,60 €', 'fas fa-wheat-awn', 1],
                ['Pueblo', '1 €', 'fas fa-wheat-awn', 1],
                ['Tabla Rústica', '1 €', 'fas fa-wheat-awn', 1],
                ['Tabla', '0,90 €', 'fas fa-wheat-awn', 1],
                ['Tornillo', '1 €', 'fas fa-wheat-awn', 1],
                // Bollería
                ['Croissant de Brillo', '1,25 €', 'fas fa-croissant', 2],
                ['Croissant de Mantequilla', '1,30 €', 'fas fa-croissant', 2],
                ['Croissant Recto', '1X1 € / 3X2 €', 'fas fa-croissant', 2],
                ['Cuerno de Choco', '1,50 €', 'fas fa-croissant', 2],
                ['Donut Azúcar', '0,90 €', 'fas fa-circle', 2],
                ['Donut Choco', '0,95 €', 'fas fa-circle', 2],
                ['Empanada Bonito y Pisto', '1,60 €', 'fas fa-pie', 2],
                ['Empanada Jamón y Queso', '1,50 €', 'fas fa-pie', 2],
                ['Ensaimada Ración', '1,10 €', 'fas fa-croissant', 2],
                ['Lazo Choco', '1,40 €', 'fas fa-croissant', 2],
                ['Mini Donuts', '1X0,40 € / 6X2,10 €', 'fas fa-circle', 2],
                ['Mini-Empanadillas', '12 €/KG', 'fas fa-pie', 2],
                ['Napolitana Choco/Crema', '1,50 €', 'fas fa-croissant', 2],
                ['Napolitana Jamón y Queso', '1,30 €', 'fas fa-croissant', 2],
                ['Palmera Choco / Choco Blanco', '1,40 €', 'fas fa-croissant', 2],
                ['Palmera Glas', '1,30 €', 'fas fa-croissant', 2],
                ['Pepito Azúcar/Choco', '1,50 €', 'fas fa-croissant', 2],
                ['Postre de Manzana', '1,60 €', 'fas fa-apple-alt', 2],
                ['Regla Bayonesa', '1,60 €', 'fas fa-croissant', 2],
                ['Regla Choco', '1,60 €', 'fas fa-croissant', 2],
                ['Resto de Mini Bollería', '16 €/KG', 'fas fa-croissant', 2],
                ['Suizos', '1X0,40 € / 6X2,10 €', 'fas fa-croissant', 2],
                ['Tortel', '1,60 €', 'fas fa-croissant', 2],
                ['Trenza de Azúcar', '1,20 €', 'fas fa-croissant', 2],
                // Postres
                ['Borracho con Nata', '1,85 €', 'fas fa-wine-bottle', 3],
                ['Borracho', '1,70 €', 'fas fa-wine-bottle', 3],
                ['Costrada', '2,10 €', 'fas fa-birthday-cake', 3],
                ['Kruni', '1,70 €', 'fas fa-birthday-cake', 3],
                ['Milhoja', '1,40 €', 'fas fa-birthday-cake', 3],
                ['Negrito', '1,40 €', 'fas fa-birthday-cake', 3],
                ['Palo Catalán (Crema)', '1,65 €', 'fas fa-birthday-cake', 3],
                ['Palo de Frutas', '1,80 €', 'fas fa-birthday-cake', 3],
                ['Porción Especialidad (Satin, Red, o Zanah)', '2,30 €', 'fas fa-birthday-cake', 3],
                ['Porción Tarta (San Marcos o Selva Negra)', '1,90 €', 'fas fa-birthday-cake', 3],
                ['Porción Tarta de la Abuela', '2,30 €', 'fas fa-birthday-cake', 3],
                ['Triángulo Crema, Nata o Trufa', '1,50 €', 'fas fa-birthday-cake', 3]
            ];

            products.forEach(prod => {
                db.run("INSERT INTO products (name, price, icon, category_id) VALUES (?, ?, ?, ?)", prod);
            });

            console.log('Initial data inserted.');
        }
    });
}

// API Routes

// Get all products grouped by category
app.get('/api/products', (req, res) => {
    const query = `
        SELECT p.id, p.name, p.price, p.icon, c.name as category
        FROM products p
        JOIN categories c ON p.category_id = c.id
        ORDER BY c.id, p.name
    `;

    db.all(query, [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }

        // Group by category
        const grouped = rows.reduce((acc, product) => {
            if (!acc[product.category.toLowerCase()]) {
                acc[product.category.toLowerCase()] = [];
            }
            acc[product.category.toLowerCase()].push({
                id: product.id,
                name: product.name,
                price: product.price,
                icon: product.icon
            });
            return acc;
        }, {});

        res.json(grouped);
    });
});

// Get all categories
app.get('/api/categories', (req, res) => {
    db.all("SELECT * FROM categories", [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// Create product
app.post('/api/products', (req, res) => {
    const { name, price, icon, category_id } = req.body;
    db.run("INSERT INTO products (name, price, icon, category_id) VALUES (?, ?, ?, ?)",
        [name, price, icon, category_id], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ id: this.lastID, name, price, icon, category_id });
    });
});

// Update product
app.put('/api/products/:id', (req, res) => {
    const { name, price, icon, category_id } = req.body;
    db.run("UPDATE products SET name = ?, price = ?, icon = ?, category_id = ? WHERE id = ?",
        [name, price, icon, category_id, req.params.id], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ changes: this.changes });
    });
});

// Delete product
app.delete('/api/products/:id', (req, res) => {
    db.run("DELETE FROM products WHERE id = ?", req.params.id, function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ changes: this.changes });
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
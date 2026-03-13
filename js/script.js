// ==========================================
// MENÚ MÓVIL
// ==========================================
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.classList.toggle('active');
});

// Cerrar menú cuando se hace clic en un enlace
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    });
});

// ==========================================
// DROPDOWN MENÚ PRODUCTOS
// ==========================================
const productosBtn = document.getElementById('productosBtn');
const productosDropdown = document.getElementById('productosDropdown');

productosBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    productosDropdown.classList.toggle('active');
});

// Cerrar dropdown cuando se hace clic fuera
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-dropdown')) {
        productosDropdown.classList.remove('active');
    }
});

// ==========================================
// CERRAR DROPDOWN AL HACER CLIC EN UN ENLACE
// ==========================================
document.querySelectorAll('.dropdown-content a').forEach(link => {
    link.addEventListener('click', () => {
        productosDropdown.classList.remove('active');
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    });
});

// ==========================================
// CARRITO DE COMPRA
// ==========================================
let cartCount = 0;

document.querySelectorAll('.btn-producto').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        cartCount++;
        updateCartCount();
        
        // Animación visual
        btn.textContent = 'Agregado!';
        btn.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            btn.textContent = 'Ver detalles';
            btn.style.transform = 'scale(1)';
        }, 1500);
    });
});

function updateCartCount() {
    const cartCountElement = document.querySelector('.cart-count');
    cartCountElement.textContent = cartCount;
    cartCountElement.style.animation = 'none';
    setTimeout(() => {
        cartCountElement.style.animation = 'pulse 0.5s ease-in-out';
    }, 10);
}

// ==========================================
// FORMULARIO DE CONTACTO
// ==========================================
const contactoForm = document.querySelector('.contacto-form');

if (contactoForm) {
    contactoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nombre = contactoForm.querySelector('input[type="text"]').value;
        const email = contactoForm.querySelector('input[type="email"]').value;
        const mensaje = contactoForm.querySelector('textarea').value;
        
        if (nombre && email && mensaje) {
            const btnSubmit = contactoForm.querySelector('button');
            const originalText = btnSubmit.textContent;
            
            btnSubmit.textContent = '¡Mensaje enviado!';
            btnSubmit.disabled = true;
            
            // Aquí irían las llamadas al servidor
            console.log({
                nombre: nombre,
                email: email,
                mensaje: mensaje
            });
            
            // Resetear formulario
            setTimeout(() => {
                contactoForm.reset();
                btnSubmit.textContent = originalText;
                btnSubmit.disabled = false;
            }, 2000);
        }
    });
}

// ==========================================
// ANIMACIÓN AL HACER SCROLL
// ==========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.product-card, .cuenta-card, .feature').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});

// ==========================================
// SMOOTH SCROLL PARA NAVEGACIÓN INTERNA
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            const offsetTop = target.offsetTop - 80;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ==========================================
// ANIMACIÓN DEL CARRITO AL AGREGAR
// ==========================================
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.2);
        }
        100% {
            transform: scale(1);
        }
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .section-enter {
        animation: fadeInUp 0.6s ease-out;
    }
`;
document.head.appendChild(style);

// ==========================================
// BOTONES DE CUENTA
// ==========================================
document.querySelectorAll('.cuenta-card button').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const cardTitle = this.closest('.cuenta-card').querySelector('h3').textContent;
        alert(`Función de "${cardTitle}" será implementada próximamente.`);
    });
});

// ==========================================
// CARGA DINÁMICA DE PRODUCTOS DESDE JSON
// ==========================================
async function loadProducts() {
    try {
        console.log('Cargando productos desde API...');
        const response = await fetch('http://localhost:3000/api/products');
        console.log('Respuesta:', response);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log('Datos cargados:', data);
        
        // Cargar productos de Pan
        const panGrid = document.querySelector('#pan-category .product-grid');
        if (panGrid && data.pan) {
            panGrid.innerHTML = '';
            data.pan.forEach(product => {
                const productCard = createProductCard(product);
                panGrid.appendChild(productCard);
            });
        }
        
        // Cargar productos de Bollería
        const bolleriaGrid = document.querySelector('#bolleria-category .product-grid');
        if (bolleriaGrid && data.bolleria) {
            bolleriaGrid.innerHTML = '';
            data.bolleria.forEach(product => {
                const productCard = createProductCard(product);
                bolleriaGrid.appendChild(productCard);
            });
        }
        
        // Cargar productos de Postres
        const postresGrid = document.querySelector('#postres-category .product-grid');
        if (postresGrid && data.postres) {
            postresGrid.innerHTML = '';
            data.postres.forEach(product => {
                const productCard = createProductCard(product);
                postresGrid.appendChild(productCard);
            });
        }
        
        // Re-inicializar eventos del carrito para los nuevos productos
        initializeCartEvents();
        
    } catch (error) {
        console.error('Error cargando productos:', error);
        // Mostrar mensaje de error en la página
        const productosSection = document.querySelector('#productos');
        if (productosSection) {
            productosSection.innerHTML += '<p style="color: red; text-align: center;">Error cargando productos. Revisa la consola para más detalles.</p>';
        }
    }
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.id = product.id;
    
    card.innerHTML = `
        <div class="product-image">
            <i class="${product.icon}"></i>
        </div>
        <h4>${product.name}</h4>
        <p>Precio: ${product.price}</p>
        <button class="btn-producto">Ver detalles</button>
    `;
    
    return card;
}

function initializeCartEvents() {
    document.querySelectorAll('.btn-producto').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            cartCount++;
            updateCartCount();
            
            // Animación visual
            btn.textContent = 'Agregado!';
            btn.style.transform = 'scale(0.95)';
            
            setTimeout(() => {
                btn.textContent = 'Ver detalles';
                btn.style.transform = 'scale(1)';
            }, 1500);
        });
    });
}

// Cargar productos cuando se carga la página
document.addEventListener('DOMContentLoaded', loadProducts);

// ==========================================
// RESPONSIVE - Ajustar altura del header en móvil
// ==========================================
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    }
});

console.log('✓ Script cargado correctamente en Pastelería Castillo');

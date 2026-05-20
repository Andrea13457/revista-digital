// ============================================
// ZARA LUXE - REVISTA DE MODA INTERACTIVA
// Funcionalidades: Productos, Moneda, Slider, Búsqueda, Comentarios
// ============================================

// ===== DATOS DE PRODUCTOS (15 por categoría) =====
const productos = {
    deportiva: [
        { nombre: "Legging Ultra Stretch", precio: 39.99, categoria: "Deportiva", img: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80", descuento: 20 },
        { nombre: "Top Deportivo Transpirable", precio: 29.99, categoria: "Deportiva", img: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=600&q=80" },
        { nombre: "Sudadera Running Tech", precio: 59.99, categoria: "Deportiva", img: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&q=80", descuento: 15 },
        { nombre: "Short Deportivo Elite", precio: 34.99, categoria: "Deportiva", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80" },
        { nombre: "Chaqueta Impermeable Run", precio: 89.99, categoria: "Deportiva", img: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600&q=80" },
        { nombre: "Conjunto Yoga Flow", precio: 69.99, categoria: "Deportiva", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80", descuento: 25 },
        { nombre: "Camiseta Dry-Fit Pro", precio: 24.99, categoria: "Deportiva", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80" },
        { nombre: "Pantalón Térmico Training", precio: 54.99, categoria: "Deportiva", img: "https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=600&q=80" },
        { nombre: "Sujetador Deportivo Impact", precio: 44.99, categoria: "Deportiva", img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80" },
        { nombre: "Chaqueta Cortavientos Lite", precio: 79.99, categoria: "Deportiva", img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80", descuento: 10 },
        { nombre: "Mallas Compresión Active", precio: 49.99, categoria: "Deportiva", img: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=600&q=80" },
        { nombre: "Camiseta Manga Larga Gym", precio: 32.99, categoria: "Deportiva", img: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&q=80" },
        { nombre: "Pantalón Jogger Sport", precio: 44.99, categoria: "Deportiva", img: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&q=80" },
        { nombre: "Top Crop Deportivo", precio: 19.99, categoria: "Deportiva", img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80", descuento: 30 },
        { nombre: "Calcetines Running Pack 3", precio: 14.99, categoria: "Deportiva", img: "https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?w=600&q=80" }
    ],
    zapatos: [
        { nombre: "Botín Chelsea Cuero", precio: 89.99, categoria: "Zapatos", img: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600&q=80" },
        { nombre: "Zapatilla Running Cloud", precio: 129.99, categoria: "Zapatos", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80", descuento: 20 },
        { nombre: "Tacón Stiletto Elegancia", precio: 99.99, categoria: "Zapatos", img: "https://images.unsplash.com/photo-1543163521-1bf539c16dd2?w=600&q=80" },
        { nombre: "Mocasín Piel Italiana", precio: 119.99, categoria: "Zapatos", img: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=600&q=80" },
        { nombre: "Sneaker Urban Style", precio: 79.99, categoria: "Zapatos", img: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=600&q=80" },
        { nombre: "Sandalia Plataforma", precio: 59.99, categoria: "Zapatos", img: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&q=80", descuento: 15 },
        { nombre: "Bota Montaña Trek", precio: 149.99, categoria: "Zapatos", img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80" },
        { nombre: "Zapato Oxford Formal", precio: 109.99, categoria: "Zapatos", img: "https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?w=600&q=80" },
        { nombre: "Alpargata Verano Lino", precio: 39.99, categoria: "Zapatos", img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80" },
        { nombre: "Bota Ankle Plataforma", precio: 109.99, categoria: "Zapatos", img: "https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=600&q=80" },
        { nombre: "Zapatilla Skate Suede", precio: 69.99, categoria: "Zapatos", img: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&q=80", descuento: 25 },
        { nombre: "Bailarina Piel Soft", precio: 74.99, categoria: "Zapatos", img: "https://images.unsplash.com/photo-1534653299131-6de8b0a68e4e?w=600&q=80" },
        { nombre: "Deportiva Retro 90s", precio: 94.99, categoria: "Zapatos", img: "https://images.unsplash.com/photo-1597045566677-8bc03208b612?w=600&q=80" },
        { nombre: "Botín Tacón Medio", precio: 84.99, categoria: "Zapatos", img: "https://images.unsplash.com/photo-1561808843-7adea8ab4038?w=600&q=80" },
        { nombre: "Chancla Premium Pool", precio: 29.99, categoria: "Zapatos", img: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&q=80", descuento: 10 }
    ],
    accesorios: [
        { nombre: "Reloj Minimalista Oro", precio: 159.99, categoria: "Accesorios", img: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&q=80" },
        { nombre: "Gafas Sol Oversized", precio: 49.99, categoria: "Accesorios", img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80", descuento: 20 },
        { nombre: "Bufanda Cachemira", precio: 79.99, categoria: "Accesorios", img: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=600&q=80" },
        { nombre: "Cinturón Piel Hebilla Dorada", precio: 44.99, categoria: "Accesorios", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80" },
        { nombre: "Sombrero Panamá", precio: 59.99, categoria: "Accesorios", img: "https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?w=600&q=80" },
        { nombre: "Collar Cadena Eslabones", precio: 34.99, categoria: "Accesorios", img: "https://images.unsplash.com/photo-1599643478518-a530e7a6b3b2?w=600&q=80", descuento: 15 },
        { nombre: "Pulsera Cuero Trenzado", precio: 24.99, categoria: "Accesorios", img: "https://images.unsplash.com/photo-1573408301185-9146fe1732a6?w=600&q=80" },
        { nombre: "Anillo Plata Ley", precio: 89.99, categoria: "Accesorios", img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80" },
        { nombre: "Pañuelo Seda Estampado", precio: 39.99, categoria: "Accesorios", img: "https://images.unsplash.com/photo-1601924638867-3a6de6b7a500?w=600&q=80" },
        { nombre: "Pendientes Aro XL", precio: 29.99, categoria: "Accesorios", img: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=600&q=80" },
        { nombre: "Gorra Logo Bordado", precio: 34.99, categoria: "Accesorios", img: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&q=80", descuento: 25 },
        { nombre: "Broche Vintage Flor", precio: 19.99, categoria: "Accesorios", img: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600&q=80" },
        { nombre: "Cinturón Cadena Metal", precio: 49.99, categoria: "Accesorios", img: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=600&q=80" },
        { nombre: "Gafas Sol Redondas Retro", precio: 54.99, categoria: "Accesorios", img: "https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&q=80" },
        { nombre: "Cartera Piel Compacta", precio: 64.99, categoria: "Accesorios", img: "https://images.unsplash.com/photo-1606503825008-909a67e63c3d?w=600&q=80", descuento: 10 }
    ],
    bolsos: [
        { nombre: "Tote Bag Piel Premium", precio: 199.99, categoria: "Bolsos", img: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&q=80" },
        { nombre: "Crossbody Minimalista", precio: 89.99, categoria: "Bolsos", img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80", descuento: 20 },
        { nombre: "Clutch Noche Brillante", precio: 69.99, categoria: "Bolsos", img: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f4d?w=600&q=80" },
        { nombre: "Mochila Urbana Chic", precio: 109.99, categoria: "Bolsos", img: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&q=80" },
        { nombre: "Bandolera Cadena Oro", precio: 79.99, categoria: "Bolsos", img: "https://images.unsplash.com/photo-1575037614876-c38a4d44f5b8?w=600&q=80" },
        { nombre: "Bolso Shopper Lona", precio: 59.99, categoria: "Bolsos", img: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&q=80", descuento: 15 },
        { nombre: "Bucket Bag Tendencia", precio: 129.99, categoria: "Bolsos", img: "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?w=600&q=80" },
        { nombre: "Mini Bag Efecto Cocodrilo", precio: 149.99, categoria: "Bolsos", img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80" },
        { nombre: "Bolso Playa Raffia", precio: 44.99, categoria: "Bolsos", img: "https://images.unsplash.com/photo-1608236414773-5ab3a0b07430?w=600&q=80" },
        { nombre: "Satchel Oficina Estructurado", precio: 179.99, categoria: "Bolsos", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80" },
        { nombre: "Riñonera Deportiva Luxe", precio: 39.99, categoria: "Bolsos", img: "https://images.unsplash.com/photo-1620246490340-7fc0e8fc5e4c?w=600&q=80", descuento: 25 },
        { nombre: "Hobo Bag Slouchy", precio: 159.99, categoria: "Bolsos", img: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&q=80" },
        { nombre: "Bolso Térmico Picnic", precio: 49.99, categoria: "Bolsos", img: "https://images.unsplash.com/photo-1608236414773-5ab3a0b07430?w=600&q=80" },
        { nombre: "Cartera Mano Sobre", precio: 94.99, categoria: "Bolsos", img: "https://images.unsplash.com/photo-1575037614876-c38a4d44f5b8?w=600&q=80" },
        { nombre: "Weekender Viaje Lona", precio: 139.99, categoria: "Bolsos", img: "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?w=600&q=80", descuento: 10 }
    ]
};

// ===== CONFIGURACIÓN DE MONEDAS =====
const tasasCambio = {
    EUR: 1,
    USD: 1.08,
    GTQ: 8.35
};

const simbolosMoneda = {
    EUR: '€',
    USD: '$',
    GTQ: 'Q'
};

const nombresMoneda = {
    EUR: 'Euros (€)',
    USD: 'Dólares ($)',
    GTQ: 'Quetzales (Q)'
};

// ===== ESTADO GLOBAL =====
let monedaActual = 'EUR';
let slideActual = 0;
let sliderInterval;
const TIEMPO_ELIMINACION_COMENTARIOS = 30000; // 30 segundos

// ===== FUNCIONES DE CONVERSIÓN DE MONEDA =====
function convertirPrecio(precioEUR) {
    const tasa = tasasCambio[monedaActual];
    return precioEUR * tasa;
}

function formatearPrecio(precioEUR) {
    const convertido = convertirPrecio(precioEUR);
    const simbolo = simbolosMoneda[monedaActual];
    
    if (monedaActual === 'GTQ') {
        return `${simbolo}${convertido.toFixed(2)}`;
    }
    return `${simbolo}${convertido.toFixed(2)}`;
}

function actualizarMoneda(nuevaMoneda) {
    monedaActual = nuevaMoneda;
    
    // Guardar preferencia en localStorage
    localStorage.setItem('monedaPreferida', nuevaMoneda);
    
    // Renderizar todos los productos con la nueva moneda
    renderizarProductos();
    
    // Actualizar resultados de búsqueda si hay
    const resultadosDiv = document.getElementById('resultadosBusqueda');
    if (resultadosDiv && resultadosDiv.children.length > 0) {
        const termino = document.getElementById('inputBusqueda').value;
        if (termino) {
            buscarArticulos(termino);
        }
    }
    
    // Mostrar toast de confirmación
    mostrarToast(`✅ Moneda cambiada a ${nombresMoneda[nuevaMoneda]}`);
}

// ===== RENDERIZAR PRODUCTOS =====
function crearCardProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';
    
    const precioFinal = producto.descuento 
        ? producto.precio * (1 - producto.descuento / 100) 
        : producto.precio;
    
    let precioHTML = '';
    if (producto.descuento) {
        precioHTML = `
            <div style="margin-bottom: 0.3rem;">
                <span class="precio-original">${formatearPrecio(producto.precio)}</span>
                <span class="descuento-badge">-${producto.descuento}%</span>
            </div>
            <span class="precio">${formatearPrecio(precioFinal)}</span>
        `;
    } else {
        precioHTML = `<span class="precio">${formatearPrecio(producto.precio)}</span>`;
    }
    
    card.innerHTML = `
        <img src="${producto.img}" alt="${producto.nombre}" loading="lazy">
        ${producto.descuento ? '<span class="producto-badge">Oferta</span>' : ''}
        <div class="producto-info">
            <span class="categoria">${producto.categoria}</span>
            <h3>${producto.nombre}</h3>
            ${precioHTML}
        </div>
    `;
    
    // Evento click para mostrar detalles
    card.addEventListener('click', () => {
        mostrarToast(`🛍️ ${producto.nombre} - ${formatearPrecio(precioFinal)}`);
    });
    
    return card;
}

function renderizarProductos() {
    const mapeoGrids = {
        deportiva: 'gridDeportiva',
        zapatos: 'gridZapatos',
        accesorios: 'gridAccesorios',
        bolsos: 'gridBolsos'
    };
    
    for (const [categoria, items] of Object.entries(productos)) {
        const gridId = mapeoGrids[categoria];
        const grid = document.getElementById(gridId);
        
        if (grid) {
            grid.innerHTML = '';
            items.forEach(producto => {
                grid.appendChild(crearCardProducto(producto));
            });
        }
    }
}

// ===== SLIDER HERO =====
function cambiarSlide(index) {
    const slides = document.querySelectorAll('.hero-slide');
    const indicadores = document.querySelectorAll('.hero-indicadores span');
    
    if (!slides.length || !indicadores.length) return;
    
    slides.forEach(s => s.classList.remove('activo'));
    indicadores.forEach(i => i.classList.remove('activo'));
    
    slides[index].classList.add('activo');
    indicadores[index].classList.add('activo');
    slideActual = index;
}

function siguienteSlide() {
    const slides = document.querySelectorAll('.hero-slide');
    if (!slides.length) return;
    const nuevo = (slideActual + 1) % slides.length;
    cambiarSlide(nuevo);
}

function anteriorSlide() {
    const slides = document.querySelectorAll('.hero-slide');
    if (!slides.length) return;
    const nuevo = (slideActual - 1 + slides.length) % slides.length;
    cambiarSlide(nuevo);
}

function iniciarSlider() {
    detenerSlider();
    sliderInterval = setInterval(siguienteSlide, 5000);
}

function detenerSlider() {
    if (sliderInterval) {
        clearInterval(sliderInterval);
        sliderInterval = null;
    }
}

function resetearSlider() {
    detenerSlider();
    iniciarSlider();
}

// ===== BUSCADOR DE ARTÍCULOS =====
function buscarArticulos(termino) {
    const resultadosDiv = document.getElementById('resultadosBusqueda');
    const terminoLower = termino.toLowerCase().trim();
    
    if (!terminoLower) {
        resultadosDiv.innerHTML = `
            <p style="text-align:center;color:#888;padding:1rem;grid-column: 1 / -1;">
                ✍️ Escribe algo para buscar artículos...
            </p>`;
        return;
    }
    
    let resultados = [];
    
    // Palabras clave especiales
    const palabrasClave = {
        'tendencia': ['Tendencia', 'Trend', 'Moda'],
        'tendencias': ['Tendencia', 'Trend', 'Moda'],
        'verano': ['Verano', 'Playa', 'Lino', 'Pool', 'Raffia'],
        'invierno': ['Invierno', 'Térmico', 'Cachemira', 'Lana'],
        'oferta': [],
        'descuento': [],
        'cuero': ['Cuero', 'Piel'],
        'piel': ['Cuero', 'Piel'],
        'oro': ['Oro', 'Dorado', 'Dorada'],
        'plata': ['Plata', 'Plateado'],
        'running': ['Running', 'Run', 'Deportiva'],
        'deporte': ['Deportiva', 'Deportivo', 'Sport', 'Running', 'Gym', 'Yoga']
    };
    
    // Buscar en todas las categorías
    for (const [categoria, items] of Object.entries(productos)) {
        const filtrados = items.filter(item => {
            const nombreLower = item.nombre.toLowerCase();
            const catLower = item.categoria.toLowerCase();
            
            // Coincidencia directa
            if (nombreLower.includes(terminoLower) || catLower.includes(terminoLower)) {
                return true;
            }
            
            // Palabras clave
            if (palabrasClave[terminoLower]) {
                if (terminoLower === 'oferta' || terminoLower === 'descuento') {
                    return item.descuento && item.descuento > 0;
                }
                return palabrasClave[terminoLower].some(palabra => 
                    nombreLower.includes(palabra.toLowerCase())
                );
            }
            
            return false;
        });
        
        resultados = resultados.concat(filtrados);
    }
    
    // Eliminar duplicados
    resultados = [...new Map(resultados.map(item => [item.nombre, item])).values()];
    
    if (resultados.length === 0) {
        resultadosDiv.innerHTML = `
            <p style="text-align:center;color:#888;padding:2rem;grid-column: 1 / -1;">
                🔍 No se encontraron artículos para: <strong>"${termino}"</strong>
                <br><small>Prueba con: tendencia, verano, oferta, cuero, running...</small>
            </p>`;
        return;
    }
    
    resultadosDiv.innerHTML = '';
    resultados.forEach(item => {
        const card = document.createElement('div');
        card.className = 'articulo-card';
        
        const precioFinal = item.descuento 
            ? item.precio * (1 - item.descuento / 100) 
            : item.precio;
        
        card.innerHTML = `
            <img src="${item.img}" alt="${item.nombre}" loading="lazy">
            <div class="card-contenido">
                <span class="categoria">${item.categoria}</span>
                <h4>${item.nombre}</h4>
                <span class="precio">${formatearPrecio(precioFinal)}</span>
                ${item.descuento ? `<span class="descuento-badge" style="margin-left:0.5rem;">-${item.descuento}%</span>` : ''}
            </div>
        `;
        
        card.addEventListener('click', () => {
            mostrarToast(`🛍️ ${item.nombre} - ${formatearPrecio(precioFinal)}`);
        });
        
        resultadosDiv.appendChild(card);
    });
    
    mostrarToast(`📊 Se encontraron ${resultados.length} artículos`);
}

// ===== SISTEMA DE COMENTARIOS =====
function crearComentario(nombre, articulo, texto) {
    const lista = document.getElementById('listaComentarios');
    const item = document.createElement('li');
    item.className = 'comentario-item';
    
    const ahora = new Date();
    const hora = ahora.toLocaleTimeString('es-ES', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    const tiempoEliminacion = TIEMPO_ELIMINACION_COMENTARIOS / 1000;
    
    item.innerHTML = `
        <div class="nombre">👤 ${escaparHTML(nombre)}</div>
        <div class="articulo-ref">📌 ${escaparHTML(articulo)}</div>
        <div class="texto">${escaparHTML(texto)}</div>
        <div class="tiempo">🕐 ${hora} · Se eliminará en ${tiempoEliminacion}s</div>
    `;
    
    lista.prepend(item);
    
    // Animación de entrada
    item.style.opacity = '0';
    item.style.transform = 'translateY(-20px)';
    requestAnimationFrame(() => {
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
        item.style.transition = 'all 0.4s ease';
    });
    
    // Temporizador de eliminación
    const intervaloActualizacion = setInterval(() => {
        const tiempoRestante = Math.max(0, TIEMPO_ELIMINACION_COMENTARIOS - (Date.now() - ahora.getTime()));
        const segundosRestantes = Math.ceil(tiempoRestante / 1000);
        const tiempoElem = item.querySelector('.tiempo');
        if (tiempoElem) {
            tiempoElem.textContent = `🕐 ${hora} · Se eliminará en ${segundosRestantes}s`;
        }
    }, 1000);
    
    setTimeout(() => {
        clearInterval(intervaloActualizacion);
        item.style.opacity = '0';
        item.style.transform = 'translateX(50px)';
        item.style.transition = 'all 0.5s ease';
        setTimeout(() => {
            if (item.parentNode) {
                item.remove();
            }
        }, 500);
    }, TIEMPO_ELIMINACION_COMENTARIOS);
}

function escaparHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// ===== SISTEMA DE TOASTS =====
function mostrarToast(mensaje) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = mensaje;
    
    container.appendChild(toast);
    
    // Animación de entrada
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100px)';
    requestAnimationFrame(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(0)';
        toast.style.transition = 'all 0.4s ease';
    });
    
    // Auto-eliminación
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100px)';
        toast.style.transition = 'all 0.4s ease';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.remove();
            }
        }, 400);
    }, 3000);
}

// ===== MENÚ MÓVIL =====
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    const btnMenu = document.getElementById('btnMenu');
    
    navLinks.classList.toggle('activo');
    btnMenu.classList.toggle('activo');
    
    // Prevenir scroll cuando el menú está abierto
    if (navLinks.classList.contains('activo')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

function cerrarMenu() {
    const navLinks = document.getElementById('navLinks');
    const btnMenu = document.getElementById('btnMenu');
    
    navLinks.classList.remove('activo');
    btnMenu.classList.remove('activo');
    document.body.style.overflow = '';
}

// ===== EFECTO SCROLL HEADER =====
function handleScroll() {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scroll-down');
    } else {
        header.classList.remove('scroll-down');
    }
}

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 ZARA LUXE - Inicializando...');
    
    // ===== PRELOADER =====
    setTimeout(() => {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            preloader.classList.add('oculto');
        }
    }, 1500);
    
    // ===== CARGAR MONEDA GUARDADA =====
    const monedaGuardada = localStorage.getItem('monedaPreferida');
    if (monedaGuardada && tasasCambio[monedaGuardada]) {
        monedaActual = monedaGuardada;
        const selectMoneda = document.getElementById('selectMoneda');
        if (selectMoneda) {
            selectMoneda.value = monedaGuardada;
        }
    }
    
    // ===== RENDERIZAR PRODUCTOS =====
    renderizarProductos();
    
    // ===== INICIAR SLIDER =====
    iniciarSlider();
    
    // ===== EVENT LISTENERS =====
    
    // Controles del slider
    const btnNext = document.getElementById('heroNext');
    const btnPrev = document.getElementById('heroPrev');
    
    if (btnNext) {
        btnNext.addEventListener('click', () => {
            siguienteSlide();
            resetearSlider();
        });
    }
    
    if (btnPrev) {
        btnPrev.addEventListener('click', () => {
            anteriorSlide();
            resetearSlider();
        });
    }
    
    // Indicadores del slider
    document.querySelectorAll('.hero-indicadores span').forEach(ind => {
        ind.addEventListener('click', () => {
            cambiarSlide(parseInt(ind.dataset.index));
            resetearSlider();
        });
    });
    
    // Pausar slider al hover
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.addEventListener('mouseenter', detenerSlider);
        heroSection.addEventListener('mouseleave', iniciarSlider);
    }
    
    // Selector de moneda
    const selectMoneda = document.getElementById('selectMoneda');
    if (selectMoneda) {
        selectMoneda.addEventListener('change', (e) => {
            actualizarMoneda(e.target.value);
        });
    }
    
    // Buscador
    const btnBuscar = document.getElementById('btnBuscar');
    const inputBusqueda = document.getElementById('inputBusqueda');
    
    if (btnBuscar) {
        btnBuscar.addEventListener('click', () => {
            const termino = inputBusqueda ? inputBusqueda.value : '';
            buscarArticulos(termino);
        });
    }
    
    if (inputBusqueda) {
        inputBusqueda.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                buscarArticulos(inputBusqueda.value);
            }
        });
        
        // Búsqueda en tiempo real
        let timeoutBusqueda;
        inputBusqueda.addEventListener('input', () => {
            clearTimeout(timeoutBusqueda);
            timeoutBusqueda = setTimeout(() => {
                buscarArticulos(inputBusqueda.value);
            }, 500);
        });
    }
    
    // Comentarios
    const btnEnviarComentario = document.getElementById('btnEnviarComentario');
    const nombreComentario = document.getElementById('nombreComentario');
    const articuloComentario = document.getElementById('articuloComentario');
    const textoComentario = document.getElementById('textoComentario');
    
    if (btnEnviarComentario) {
        btnEnviarComentario.addEventListener('click', () => {
            const nombre = nombreComentario ? nombreComentario.value.trim() : '';
            const articulo = articuloComentario ? articuloComentario.value.trim() : '';
            const texto = textoComentario ? textoComentario.value.trim() : '';
            
            if (!nombre || !articulo || !texto) {
                mostrarToast('⚠️ Por favor completa todos los campos');
                return;
            }
            
            if (nombre.length < 2) {
                mostrarToast('⚠️ El nombre debe tener al menos 2 caracteres');
                return;
            }
            
            if (texto.length < 5) {
                mostrarToast('⚠️ El comentario debe tener al menos 5 caracteres');
                return;
            }
            
            crearComentario(nombre, articulo, texto);
            mostrarToast('✅ ¡Comentario publicado con éxito!');
            
            // Limpiar campos
            nombreComentario.value = '';
            articuloComentario.value = '';
            textoComentario.value = '';
            
            // Focus en el nombre
            nombreComentario.focus();
        });
    }
    
    // Menú hamburguesa
    const btnMenu = document.getElementById('btnMenu');
    if (btnMenu) {
        btnMenu.addEventListener('click', toggleMenu);
    }
    
    // Cerrar menú al hacer clic en enlaces
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', cerrarMenu);
    });
    
    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', (e) => {
        const navLinks = document.getElementById('navLinks');
        const btnMenu = document.getElementById('btnMenu');
        
        if (navLinks && navLinks.classList.contains('activo')) {
            if (!navLinks.contains(e.target) && !btnMenu.contains(e.target)) {
                cerrarMenu();
            }
        }
    });
    
    // Scroll del header
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Teclas de navegación del slider
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            siguienteSlide();
            resetearSlider();
        } else if (e.key === 'ArrowLeft') {
            anteriorSlide();
            resetearSlider();
        } else if (e.key === 'Escape') {
            cerrarMenu();
        }
    });
    
    // Cargar algunos comentarios de ejemplo
    setTimeout(() => {
        const comentariosEjemplo = [
            { nombre: 'María García', articulo: 'Legging Ultra Stretch', texto: '¡Excelente calidad! Muy cómodos para hacer yoga. Los recomiendo totalmente.' },
            { nombre: 'Carlos López', articulo: 'Zapatilla Running Cloud', texto: 'Las mejores zapatillas que he tenido. La amortiguación es increíble para correr largas distancias.' },
            { nombre: 'Ana Martínez', articulo: 'Tote Bag Piel Premium', texto: 'Un bolso espectacular, el cuero es de primera calidad. Perfecto para el día a día en la oficina.' }
        ];
        
        comentariosEjemplo.forEach(comentario => {
            crearComentario(comentario.nombre, comentario.articulo, comentario.texto);
        });
    }, 2000);
    
    console.log('✅ ZARA LUXE - Inicialización completada');
    console.log('💱 Moneda actual:', monedaActual);
    console.log('🛍️ Productos cargados:', 
        Object.values(productos).reduce((total, cat) => total + cat.length, 0)
    );
});

// ===== EXPORTACIONES PARA USO GLOBAL =====
window.ZaraLuxe = {
    cambiarMoneda: actualizarMoneda,
    buscar: buscarArticulos,
    monedaActual: () => monedaActual,
    productos: productos
};
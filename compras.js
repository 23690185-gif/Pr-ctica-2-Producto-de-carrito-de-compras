/**
 * Cambia la imagen principal del producto y destaca la miniatura clickeada.
 * @param {string} newImageSrc - La ruta de la nueva imagen.
 * @param {HTMLElement} element - La miniatura (elemento <img>) que fue clickeada.
 */
function changeImage(newImageSrc, element) {
    const mainImage = document.getElementById('product-image');
    mainImage.src = newImageSrc;

    // 1. Quitar la clase 'active-thumbnail' de todas las miniaturas
    const thumbnails = document.querySelectorAll('.thumbnail');
    thumbnails.forEach(thumb => {
        thumb.classList.remove('active-thumbnail');
    });

    // 2. Añadir la clase 'active-thumbnail' solo al elemento que fue clickeado
    element.classList.add('active-thumbnail');
}

/**
 * Muestra el bloque de descripción del producto.
 */
function showDescription() {
    const description = document.getElementById('product-description');
    description.style.display = 'block';
}

/**
 * Oculta el bloque de descripción del producto.
 */
function hideDescription() {
    const description = document.getElementById('product-description');
    description.style.display = 'none';
}


/**
 * Añade o quita la clase de CSS para resaltar el precio.
 */
function highlightPrice() {
    const price = document.getElementById('product-price');
    price.classList.toggle('price-highlight');
}

/**
 * Función para dar formato de moneda al precio al cargar la página.
 */
function formatPrice(priceElementId) {
    const priceElement = document.getElementById(priceElementId);
    // Quita cualquier espacio o símbolo que pueda tener el precio
    let rawPrice = priceElement.textContent.trim();
    
    // Convertir a número flotante
    let numericPrice = parseFloat(rawPrice);
    
    // Formatear a moneda mexicana (MXN). Cambia 'MXN' por 'USD' o el que necesites.
    const formattedPrice = numericPrice.toLocaleString('es-MX', {
        style: 'currency',
        currency: 'MXN', 
        minimumFractionDigits: 2
    });
    
    priceElement.textContent = formattedPrice;
}


// Ejecutar funciones al cargar completamente el DOM
document.addEventListener('DOMContentLoaded', () => {
    // Aplicar formato de moneda al precio
    formatPrice('product-price');
    
    // Opcional: Asegurar que la imagen principal inicial tenga su miniatura destacada.
    const initialThumbnail = document.querySelector('.thumbnail[src="prin.jpg"]');
    if (initialThumbnail) {
        initialThumbnail.classList.add('active-thumbnail');
    }
});
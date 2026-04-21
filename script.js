// Inicializar AOS
AOS.init({
    duration: 800,
    once: true,
    offset: 100
});

// ========== NAVBAR CON SCROLL ==========
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ========== MENÚ MÓVIL ==========
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');

mobileMenu.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Cerrar menú al hacer click en un link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ========== SCROLL SUAVE ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== DATOS DE CERVEZAS PARA EL MODAL ==========
const cervezasData = {
    rubia: {
        nombre: 'La Rubia',
        descripcion: 'Una cerveza rubia refrescante y fácil de tomar. Ideal para esos momentos de relax después del trabajo o para compartir con amigos en una tarde de verano. Su equilibrio perfecto la hace la favorita de todos.',
        alcohol: '4.5% Vol.',
        ibu: '12 IBU',
        maridaje: 'Ensaladas, pescados blancos, quesos suaves, tapas españolas y comida asiática suave.',
        temperatura: '4°C - 6°C',
        img: 'images/Rubia.png'
    },
    roja: {
        nombre: 'La Roja',
        descripcion: 'Cerveza roja con carácter. Notas a caramelo, un toque frutal y esa calidez que te abraza sin abrumar. Perfecta para momentos de conversación y buena compañía.',
        alcohol: '5.2% Vol.',
        ibu: '25 IBU',
        maridaje: 'Carnes rojas a la parrilla, quesos curados, embutidos, pizzas y pastas con salsas robustas.',
        temperatura: '6°C - 8°C',
        img: 'images/Roja.png'
    },
    negra: {
        nombre: 'La Negra',
        descripcion: 'Intensa, con cuerpo y esas notas tostadas que se quedan en la memoria. Para momentos que merecen ser recordados. Una cerveza con personalidad única.',
        alcohol: '6.0% Vol.',
        ibu: '35 IBU',
        maridaje: 'Carnes ahumadas, chocolates, postres con café, quesos azules y estofados.',
        temperatura: '8°C - 10°C',
        img: 'images/Negra.png'
    }
};

// ========== MODAL DE CERVEZA ==========
const modal = document.getElementById('modal-cerveza');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalAlcohol = document.getElementById('modal-alcohol');
const modalIbu = document.getElementById('modal-ibu');
const modalMaridaje = document.getElementById('modal-maridaje');
const modalTemperatura = document.getElementById('modal-temperatura');
const closeModal = document.querySelector('.modal-close');

// Abrir modal al hacer click en "Ver más"
document.querySelectorAll('.btn-ver-mas').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cerveza = btn.getAttribute('data-cerveza');
        const data = cervezasData[cerveza];
        
        if (data) {
            modalImg.src = data.img;
            modalTitle.textContent = data.nombre;
            modalDesc.textContent = data.descripcion;
            modalAlcohol.textContent = data.alcohol;
            modalIbu.textContent = data.ibu;
            modalMaridaje.textContent = data.maridaje;
            modalTemperatura.textContent = data.temperatura;
            modal.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    });
});

// Cerrar modal
closeModal.addEventListener('click', () => {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
});

// Cerrar modal al hacer click fuera
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
});

// Cerrar con tecla ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
});

// ========== EFECTO HOVER EN EL SCROLL INDICATOR ==========
const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
        document.querySelector('#cervezas').scrollIntoView({
            behavior: 'smooth'
        });
    });
}

// ========== GALERÍA LIGHTBOX ==========
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');

let currentImageIndex = 0;
let galleryImages = [];

// Obtener todas las imágenes de la galería
document.querySelectorAll('.galeria-item').forEach((item, index) => {
    const img = item.querySelector('img');
    galleryImages.push({
        src: img.src,
        alt: img.alt
    });
    
    item.addEventListener('click', () => {
        currentImageIndex = index;
        openLightbox(currentImageIndex);
    });
});

function openLightbox(index) {
    lightbox.classList.add('show');
    updateLightboxImage(index);
    document.body.style.overflow = 'hidden';
}

function updateLightboxImage(index) {
    lightboxImg.src = galleryImages[index].src;
    lightboxCaption.textContent = galleryImages[index].alt;
}

function closeLightbox() {
    lightbox.classList.remove('show');
    document.body.style.overflow = 'auto';
}

function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    updateLightboxImage(currentImageIndex);
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    updateLightboxImage(currentImageIndex);
}

// Eventos
lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', prevImage);
lightboxNext.addEventListener('click', nextImage);

// Cerrar con ESC
document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('show')) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') prevImage();
        if (e.key === 'ArrowRight') nextImage();
    }
});

// Cerrar haciendo clic fuera de la imagen
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});
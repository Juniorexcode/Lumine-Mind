# 🌌 Lumine Mind - Librería Premium Interactiva

Lumine Mind es una plataforma web premium de lectura y adquisición de libros físicos y digitales. Diseñada bajo una estética estelar y de ensueño (inspiración Hoyoverse), implementa Clean Architecture, componentes con efectos 3D fluidos, y un diseño visualmente impactante optimizado con TailwindCSS y React.

---

## 📸 Capturas de Pantalla

### 1. Sección de Bienvenida (Hero Section)
Una experiencia inmersiva con un fondo de video animado, tipografías elegantes y un diseño limpio que invita al usuario a explorar el universo de Lumine Mind.

![Sección de Bienvenida (Hero Section)](public/screenshots/hero-section.png)

---

### 2. Top 20 Libros Destacados (Carrusel 3D)
Carrusel interactivo en 3D que permite al usuario navegar de forma tridimensional por las obras más aclamadas del mes. Cuenta con detección inteligente de arrastre (drag vs click) para garantizar una navegación fluida sin disparar eventos accidentales.

![Top 20 Libros Destacados (Carrusel 3D)](public/screenshots/featured-carousel.png)

---

### 3. Catálogo e Historial de Compra (Biblioteca)
Una cuadrícula moderna y responsiva organizada por categorías literarias. Permite al usuario seleccionar cómodamente el formato de su libro (Físico o Digital) reflejando el precio al instante, todo integrado en un diseño de tarjetas premium.

![Catálogo e Historial de Compra (Biblioteca)](public/screenshots/catalog-grid.png)

---

### 4. Vista de Detalle y Efecto Libro Abierto (Modal 3D)
Al hacer clic en cualquier libro del carrusel o de la biblioteca, se despliega un modal interactivo con efecto de glassmorphism. Incluye una animación 3D de un libro que se abre al pasar el cursor (hover), esquinas desbordantes para no recortar la perspectiva 3D, y un scrollbar compacto para descripciones extensas.

![Vista de Detalle y Efecto Libro Abierto (Modal 3D)](public/screenshots/book-detail-modal.png)

---

## 🛠️ Tecnologías y Características de Diseño

- **React + TypeScript + Vite:** Para una experiencia de desarrollo y renderizado veloz y con tipado estricto.
- **TailwindCSS:** Estilos y micro-animaciones personalizadas usando clases modernas de utilidad.
- **Efectos 3D y Glassmorphism:** Diseños tridimensionales mediante transformaciones CSS GPU-aceleradas (`transform-gpu`, `preserve-3d`, `rotate-y`).
- **Arquitectura Limpia & Patrón Context/Singleton:**
  - **`BookModalContext`**: Mantiene un único modal global en el nivel superior de la aplicación (`App.tsx`), evitando la duplicación de código y permitiendo a cualquier componente abrir los detalles del libro con el hook `useBookModal()`.
  - **Desacoplamiento total:** Lógica de negocio (APIs/servicios) y gestión de estado totalmente aislados de la UI.
- **Responsividad:** Diseñado tanto para pantallas móviles táctiles como para escritorio.

---

## 🚀 Instalación y Desarrollo Local

1. Instala las dependencias:
   ```bash
   npm install
   ```

2. Inicia el servidor de desarrollo local:
   ```bash
   npm run dev
   ```

3. Genera la versión de producción optimizada:
   ```bash
   npm run build
   ```

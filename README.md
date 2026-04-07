# 🤣 Chistoteca

**Chistoteca** es una aplicación web moderna y minimalista diseñada para coleccionar, filtrar y compartir chistes. Construida con **React** y **Firebase**, permite a los usuarios añadir sus propios chistes, navegar por categorías y obtener chistes aleatorios de forma instantánea.

![Vista previa](https://raw.githubusercontent.com/username/chistoteca/main/public/preview.png) *(Reemplaza con una captura real)*

## ✨ Características

- ✍️ **Añadir Chistes**: Formulario intuitivo con categorías (Informática, Humor Negro, Papá/Cuñado, etc.).
- 🎲 **Modo Aleatorio**: ¡Deja que la app elija un chiste por ti!
- 🔍 **Buscador Avanzado**: Filtra por texto o por categoría para encontrar el chiste perfecto.
- 📱 **Diseño Responsive**: Optimizado para una experiencia fluida tanto en móviles como en escritorio.
- ⚡ **Tiempo Real**: Los datos se sincronizan al instante gracias a Firebase Firestore.

## 🛠️ Tecnologías

- **Frontend**: React 19 + Vite
- **Base de Datos**: Firebase Firestore
- **Estilos**: Vanilla CSS & Flexbox

## 🚀 Instalación y Configuración

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/chistoteca.git
cd chistoteca
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
Crea un archivo `.env.local` en la raíz del proyecto y añade tus credenciales de Firebase:
```env
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tu_proyecto_id
VITE_FIREBASE_STORAGE_BUCKET=tu_proyecto.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
VITE_FIREBASE_APP_ID=tu_app_id
```

> [!TIP]
> Puedes usar el archivo `.env.example` como plantilla.

### 4. Ejecutar en modo desarrollo
```bash
npm run dev
```

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - mira el archivo [LICENSE](LICENSE) para más detalles.

---
Hecho con ❤️ por [Tu Nombre]

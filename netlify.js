/**
 * Funciones para la integración con Netlify
 */

// Verificar si el usuario ha iniciado sesión con Netlify Identity
function checkNetlifyUser() {
    if (window.netlifyIdentity) {
        window.netlifyIdentity.on('init', user => {
            console.log('Netlify Identity inicializado');
            if (user) {
                console.log('Usuario autenticado:', user.email);
                // Si estamos en la página de login, redirigir a la página principal
                if (window.location.pathname.includes('login.html')) {
                    window.location.href = 'index.html';
                }
            } else {
                console.log('Usuario no autenticado');
                // Si estamos en una página protegida, redirigir al login
                if (!window.location.pathname.includes('login.html')) {
                    // Verificar si la página actual requiere autenticación
                    const publicPages = ['login.html', 'admin/'];
                    const isPublicPage = publicPages.some(page => window.location.pathname.includes(page));
                    
                    if (!isPublicPage) {
                        window.location.href = 'login.html';
                    }
                }
            }
        });
    }
}

// Iniciar sesión con Netlify Identity
function netlifyLogin() {
    if (window.netlifyIdentity) {
        window.netlifyIdentity.open();
        
        // Redirigir después del inicio de sesión exitoso
        window.netlifyIdentity.on('login', user => {
            console.log('Login exitoso:', user.email);
            window.location.href = 'index.html';
        });
    } else {
        console.error('Netlify Identity Widget no está cargado');
        const errorElement = document.getElementById('error-message');
        if (errorElement) {
            errorElement.textContent = 'Error al cargar el sistema de autenticación';
        }
    }
}

// Cerrar sesión con Netlify Identity
function netlifyLogout() {
    if (window.netlifyIdentity) {
        window.netlifyIdentity.logout();
        window.netlifyIdentity.on('logout', () => {
            console.log('Logout exitoso');
            window.location.href = 'login.html';
        });
    }
}

// Ejecutar la verificación de usuario cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    checkNetlifyUser();
});
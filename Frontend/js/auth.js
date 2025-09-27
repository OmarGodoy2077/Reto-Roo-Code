document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login');
    const registerForm = document.getElementById('register');
    const messageContainer = document.getElementById('auth-message');
    const tabButtons = document.querySelectorAll('.tab-btn');
    const authForms = document.querySelectorAll('.auth-form');

    const API_URL = 'http://localhost:3000/api';

    // --- Manejo de pestañas ---
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tab = button.getAttribute('data-tab');
            
            // Actualizar botones activos
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Mostrar/ocultar formularios
            authForms.forEach(form => form.classList.remove('active'));
            document.getElementById(`${tab}-form`).classList.add('active');
            
            // Limpiar mensajes
            clearMessage();
        });
    });

    // --- Función para mostrar mensajes ---
    const showMessage = (message, type) => {
        messageContainer.textContent = message;
        messageContainer.className = `message message-${type}`;
        
        setTimeout(() => {
            clearMessage();
        }, 5000);
    };

    const clearMessage = () => {
        messageContainer.textContent = '';
        messageContainer.className = 'message-container';
    };

    // --- Manejo del formulario de login ---
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(loginForm);
        const data = Object.fromEntries(formData.entries());

        if (!data.email || !data.password) {
            showMessage('Por favor completa todos los campos', 'error');
            return;
        }

        try {
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (response.ok) {
                // Guardar token y datos del usuario en localStorage
                localStorage.setItem('authToken', result.token);
                localStorage.setItem('userData', JSON.stringify(result.user));
                
                showMessage('Inicio de sesión exitoso. Redirigiendo...', 'success');
                
                // Redirigir al dashboard después de 1.5 segundos
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
                
            } else {
                showMessage(result.error || 'Error en el inicio de sesión', 'error');
            }
        } catch (error) {
            showMessage('Error de conexión con el servidor', 'error');
            console.error('Error:', error);
        }
    });

    // --- Manejo del formulario de registro ---
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(registerForm);
        const data = Object.fromEntries(formData.entries());

        // Validaciones del frontend
        if (!data.name || !data.email || !data.password || !data.confirmPassword) {
            showMessage('Por favor completa todos los campos', 'error');
            return;
        }

        if (data.password !== data.confirmPassword) {
            showMessage('Las contraseñas no coinciden', 'error');
            return;
        }

        if (data.password.length < 6) {
            showMessage('La contraseña debe tener al menos 6 caracteres', 'error');
            return;
        }

        // Preparar datos para envío (sin confirmPassword)
        const registerData = {
            name: data.name,
            email: data.email,
            password: data.password
        };

        try {
            const response = await fetch(`${API_URL}/auth/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(registerData)
            });

            const result = await response.json();

            if (response.ok) {
                // Guardar token y datos del usuario en localStorage
                localStorage.setItem('authToken', result.token);
                localStorage.setItem('userData', JSON.stringify(result.user));
                
                showMessage('Registro exitoso. Redirigiendo...', 'success');
                
                // Redirigir al dashboard después de 1.5 segundos
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
                
            } else {
                showMessage(result.error || 'Error en el registro', 'error');
            }
        } catch (error) {
            showMessage('Error de conexión con el servidor', 'error');
            console.error('Error:', error);
        }
    });

    // --- Verificar si ya está logueado ---
    const checkAuthStatus = () => {
        const token = localStorage.getItem('authToken');
        const userData = localStorage.getItem('userData');
        
        if (token && userData) {
            // Si ya está autenticado, redirigir al dashboard
            window.location.href = 'index.html';
        }
    };

    // Verificar estado de autenticación al cargar la página
    checkAuthStatus();
});

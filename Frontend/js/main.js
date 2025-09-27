document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('appointment-form');
    const messageContainer = document.getElementById('message-container');
    const loadAppointmentsBtn = document.getElementById('load-appointments');
    const appointmentsList = document.getElementById('appointments-list');
    const userNameSpan = document.getElementById('user-name');
    const logoutBtn = document.getElementById('logout-btn');

    const API_URL = 'http://localhost:3000/api';

    // --- Verificar autenticación ---
    const checkAuth = () => {
        const token = localStorage.getItem('authToken');
        const userData = localStorage.getItem('userData');
        
        if (!token || !userData) {
            // Si no está autenticado, redirigir al login
            window.location.href = 'login.html';
            return null;
        }
        
        try {
            const user = JSON.parse(userData);
            userNameSpan.textContent = user.name || 'Usuario';
            return token;
        } catch (error) {
            console.error('Error al parsear datos del usuario:', error);
            logout();
            return null;
        }
    };

    // --- Función para cerrar sesión ---
    const logout = () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('userData');
        window.location.href = 'login.html';
    };

    // --- Event listener para cerrar sesión ---
    logoutBtn.addEventListener('click', logout);

    // Verificar autenticación al cargar la página
    const token = checkAuth();
    if (!token) return;

    // --- Función para mostrar mensajes ---
    const showMessage = (message, type) => {
        messageContainer.textContent = message;
        messageContainer.className = `message-${type}`;
        setTimeout(() => {
            messageContainer.className = '';
            messageContainer.textContent = '';
        }, 5000);
    };

    // --- Evento para enviar el formulario de nueva cita ---
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        // Validación básica del lado del cliente
        if (!data.client_name || !data.service_type || !data.date || !data.time) {
            showMessage('Todos los campos son obligatorios.', 'error');
            return;
        }

        try {
            const response = await fetch(`${API_URL}/appointments`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    client_name: data.client_name,
                    service_type: data.service_type,
                    date: data.date,
                    time: data.time
                })
            });

            const result = await response.json();

            if (response.ok) {
                showMessage('Cita agendada exitosamente.', 'success');
                form.reset();
                loadAppointments(); // Recargar la lista de citas
            } else {
                if (response.status === 401) {
                    showMessage('Sesión expirada. Redirigiendo al login...', 'error');
                    setTimeout(logout, 2000);
                } else {
                    showMessage(result.error || 'Error al agendar la cita.', 'error');
                }
            }
        } catch (error) {
            showMessage('Error de conexión con el servidor.', 'error');
            console.error('Error:', error);
        }
    });

    // --- Función para cargar y mostrar las citas ---
    const loadAppointments = async () => {
        try {
            const response = await fetch(`${API_URL}/appointments`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            const result = await response.json();

            if (response.ok) {
                renderAppointments(result.data);
            } else {
                if (response.status === 401) {
                    showMessage('Sesión expirada. Redirigiendo al login...', 'error');
                    setTimeout(logout, 2000);
                } else {
                    showMessage(result.error || 'Error al cargar las citas.', 'error');
                    appointmentsList.innerHTML = '<p class="no-appointments">No se pudieron cargar las citas.</p>';
                }
            }
        } catch (error) {
            showMessage('Error de conexión con el servidor.', 'error');
            console.error('Error:', error);
        }
    };

    // Cargar citas automáticamente al iniciar
    loadAppointments();

    // --- Evento para el botón de cargar citas ---
    loadAppointmentsBtn.addEventListener('click', loadAppointments);

    // --- Función para renderizar las citas en la lista ---
    const renderAppointments = (appointments) => {
        if (!appointments || appointments.length === 0) {
            appointmentsList.innerHTML = '<p class="no-appointments">No hay citas agendadas.</p>';
            return;
        }

        appointmentsList.innerHTML = ''; // Limpiar la lista
        appointments.forEach(app => {
            const card = document.createElement('div');
            card.className = 'appointment-card';

            const formattedDate = new Date(app.date).toLocaleDateString('es-ES', {
                year: 'numeric', month: 'long', day: 'numeric'
            });

            card.innerHTML = `
                <h3>${app.service_type}</h3>
                <p><strong>Cliente:</strong> ${app.client_name}</p>
                <p><strong>Fecha:</strong> ${formattedDate}</p>
                <p><strong>Hora:</strong> ${app.time}</p>
            `;
            appointmentsList.appendChild(card);
        });
    };
});

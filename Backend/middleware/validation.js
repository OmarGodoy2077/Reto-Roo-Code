// Validación de datos de entrada para citas
const validateAppointmentData = (req, res, next) => {
  const { client_name, date, time, service_type } = req.body;

  // Validar campos requeridos
  if (!client_name || !date || !time || !service_type) {
    return res.status(400).json({ 
      error: 'Todos los campos son requeridos: client_name, date, time, service_type' 
    });
  }

  // Validar formato de fecha (YYYY-MM-DD)
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(date)) {
    return res.status(400).json({ error: 'Formato de fecha inválido. Use YYYY-MM-DD' });
  }

  // Validar formato de hora (HH:MM)
  const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
  if (!timeRegex.test(time)) {
    return res.status(400).json({ error: 'Formato de hora inválido. Use HH:MM' });
  }

  // Validar que la fecha no sea en el pasado
  const appointmentDate = new Date(`${date}T${time}`);
  const now = new Date();
  
  if (appointmentDate < now) {
    return res.status(400).json({ 
      error: 'No se pueden agendar citas en fechas pasadas' 
    });
  }

  // Validar horario comercial
  const [hours, minutes] = time.split(':').map(Number);
  const appointmentMinutes = hours * 60 + minutes;
  
  // Horario comercial por defecto: 9:00 AM a 6:00 PM
  const businessStart = 9 * 60; // 9:00 AM
  const businessEnd = 18 * 60;  // 6:00 PM
  
  if (appointmentMinutes < businessStart || appointmentMinutes >= businessEnd) {
    return res.status(400).json({ 
      error: 'Las citas solo se pueden agendar en horario comercial (9:00 AM - 6:00 PM)' 
    });
  }

  // Validar que la cita sea en intervalos de 30 minutos
  if (minutes % 30 !== 0) {
    return res.status(400).json({ 
      error: 'Las citas solo se pueden agendar en intervalos de 30 minutos (:00 o :30)' 
    });
  }

  // Validar longitud de los campos
  if (client_name.trim().length < 2 || client_name.trim().length > 100) {
    return res.status(400).json({ 
      error: 'El nombre del cliente debe tener entre 2 y 100 caracteres' 
    });
  }

  if (service_type.trim().length < 2 || service_type.trim().length > 50) {
    return res.status(400).json({ 
      error: 'El tipo de servicio debe tener entre 2 y 50 caracteres' 
    });
  }

  next();
};

// Validación para actualización de citas (campos opcionales)
const validateUpdateAppointmentData = (req, res, next) => {
  const { client_name, date, time, service_type } = req.body;

  // Al menos un campo debe ser proporcionado para actualizar
  if (!client_name && !date && !time && !service_type) {
    return res.status(400).json({ 
      error: 'Debe proporcionar al menos un campo para actualizar' 
    });
  }

  // Si se proporciona fecha, validar formato
  if (date) {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(date)) {
      return res.status(400).json({ error: 'Formato de fecha inválido. Use YYYY-MM-DD' });
    }
  }

  // Si se proporciona hora, validar formato
  if (time) {
    const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
    if (!timeRegex.test(time)) {
      return res.status(400).json({ error: 'Formato de hora inválido. Use HH:MM' });
    }

    // Validar intervalos de 30 minutos
    const [, minutes] = time.split(':').map(Number);
    if (minutes % 30 !== 0) {
      return res.status(400).json({ 
        error: 'Las citas solo se pueden agendar en intervalos de 30 minutos (:00 o :30)' 
      });
    }
  }

  // Si se proporcionan fecha y hora, validar que no sea en el pasado
  if (date && time) {
    const appointmentDate = new Date(`${date}T${time}`);
    const now = new Date();
    
    if (appointmentDate < now) {
      return res.status(400).json({ 
        error: 'No se pueden agendar citas en fechas pasadas' 
      });
    }

    // Validar horario comercial
    const [hours, minutes] = time.split(':').map(Number);
    const appointmentMinutes = hours * 60 + minutes;
    
    const businessStart = 9 * 60; // 9:00 AM
    const businessEnd = 18 * 60;  // 6:00 PM
    
    if (appointmentMinutes < businessStart || appointmentMinutes >= businessEnd) {
      return res.status(400).json({ 
        error: 'Las citas solo se pueden agendar en horario comercial (9:00 AM - 6:00 PM)' 
      });
    }
  }

  // Validar longitud de los campos si se proporcionan
  if (client_name && (client_name.trim().length < 2 || client_name.trim().length > 100)) {
    return res.status(400).json({ 
      error: 'El nombre del cliente debe tener entre 2 y 100 caracteres' 
    });
  }

  if (service_type && (service_type.trim().length < 2 || service_type.trim().length > 50)) {
    return res.status(400).json({ 
      error: 'El tipo de servicio debe tener entre 2 y 50 caracteres' 
    });
  }

  next();
};

// Validación de parámetros de consulta para paginación
const validatePaginationParams = (req, res, next) => {
  const { page = 1, limit = 10 } = req.query;

  // Convertir a números y validar
  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);

  if (isNaN(pageNum) || pageNum < 1) {
    return res.status(400).json({ 
      error: 'El parámetro page debe ser un número entero mayor a 0' 
    });
  }

  if (isNaN(limitNum) || limitNum < 1 || limitNum > 100) {
    return res.status(400).json({ 
      error: 'El parámetro limit debe ser un número entero entre 1 y 100' 
    });
  }

  // Adjuntar los valores validados al request
  req.pagination = {
    page: pageNum,
    limit: limitNum,
    offset: (pageNum - 1) * limitNum
  };

  next();
};

module.exports = {
  validateAppointmentData,
  validateUpdateAppointmentData,
  validatePaginationParams
};

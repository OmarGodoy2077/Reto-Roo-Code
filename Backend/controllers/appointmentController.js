const { supabase } = require('../config/supabase');

// Obtener todas las citas con paginación
const getAllAppointments = async (req, res) => {
  try {
    const { page, limit, offset } = req.pagination;
    const { date_from, date_to, service_type } = req.query;

    let query = supabase
      .from('appointments')
      .select('*', { count: 'exact' });

    // Filtros opcionales
    if (date_from) {
      query = query.gte('date', date_from);
    }
    
    if (date_to) {
      query = query.lte('date', date_to);
    }

    if (service_type) {
      query = query.ilike('service_type', `%${service_type}%`);
    }

    // Aplicar paginación y ordenamiento
    const { data, error, count } = await query
      .order('date', { ascending: true })
      .order('time', { ascending: true })
      .range(offset, offset + limit - 1);

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    // Calcular metadatos de paginación
    const totalPages = Math.ceil(count / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;

    res.status(200).json({
      data,
      pagination: {
        currentPage: page,
        totalPages,
        totalRecords: count,
        recordsPerPage: limit,
        hasNextPage,
        hasPrevPage
      }
    });
  } catch (error) {
    console.error('Error al obtener citas:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

// Obtener una cita por ID
const getAppointmentById = async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return res.status(404).json({ error: 'Cita no encontrada' });
      }
      return res.status(500).json({ error: error.message });
    }

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Crear una nueva cita
const createAppointment = async (req, res) => {
  try {
    const { client_name, date, time, service_type } = req.body;
    const { userId } = req.usuario; // Obtener ID del usuario autenticado

    // Verificar si ya existe una cita en la misma fecha y hora
    const { data: existingAppointment, error: fetchError } = await supabase
      .from('appointments')
      .select('*')
      .eq('date', date)
      .eq('time', time);

    if (fetchError) {
      console.error('Error al verificar cita existente:', fetchError);
      return res.status(500).json({ error: 'Error al verificar disponibilidad' });
    }

    if (existingAppointment && existingAppointment.length > 0) {
      return res.status(409).json({ 
        error: 'Ya existe una cita programada para esta fecha y hora' 
      });
    }

    // Crear la nueva cita incluyendo el ID del usuario
    const { data, error } = await supabase
      .from('appointments')
      .insert([{ 
        client_name: client_name.trim(), 
        date, 
        time, 
        service_type: service_type.trim(),
        created_by: userId,
        created_at: new Date().toISOString()
      }])
      .select()
      .single();

    if (error) {
      // Si el error es por restricción única, devolver error 409
      if (error.code === '23505') {
        return res.status(409).json({ 
          error: 'Ya existe una cita programada para esta fecha y hora' 
        });
      }
      console.error('Error al crear cita:', error);
      return res.status(500).json({ error: 'Error al crear la cita' });
    }

    res.status(201).json({
      message: 'Cita creada exitosamente',
      data
    });
  } catch (error) {
    console.error('Error en createAppointment:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

// Actualizar una cita existente
const updateAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const { client_name, date, time, service_type } = req.body;

    // Verificar si la cita existe
    const { data: existingAppointment, error: fetchError } = await supabase
      .from('appointments')
      .select('*')
      .eq('id', id)
      .single();

    if (fetchError) {
      if (fetchError.code === 'PGRST116') {
        return res.status(404).json({ error: 'Cita no encontrada' });
      }
      return res.status(500).json({ error: fetchError.message });
    }

    // Si se están actualizando fecha y hora, verificar si ya existe otra cita en ese horario
    if ((date && time) && (date !== existingAppointment.date || time !== existingAppointment.time)) {
      const { data: conflictingAppointment, error: checkError } = await supabase
        .from('appointments')
        .select('*')
        .eq('date', date)
        .eq('time', time)
        .neq('id', id); // Excluir la cita actual

      if (checkError) {
        return res.status(500).json({ error: checkError.message });
      }

      if (conflictingAppointment && conflictingAppointment.length > 0) {
        return res.status(409).json({ 
          error: 'Ya existe una cita programada para esta fecha y hora' 
        });
      }
    }

    // Actualizar la cita
    const { data, error } = await supabase
      .from('appointments')
      .update({ client_name, date, time, service_type })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      // Si el error es por restricción única, devolver error 409
      if (error.code === '23505') {
        return res.status(409).json({ 
          error: 'Ya existe una cita programada para esta fecha y hora' 
        });
      }
      return res.status(500).json({ error: error.message });
    }

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Eliminar una cita
const deleteAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    // Verificar si la cita existe
    const { data: existingAppointment, error: fetchError } = await supabase
      .from('appointments')
      .select('*')
      .eq('id', id)
      .single();

    if (fetchError) {
      if (fetchError.code === 'PGRST116') {
        return res.status(404).json({ error: 'Cita no encontrada' });
      }
      return res.status(500).json({ error: fetchError.message });
    }

    const { error } = await supabase
      .from('appointments')
      .delete()
      .eq('id', id);

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    res.status(200).json({ message: 'Cita eliminada exitosamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllAppointments,
  getAppointmentById,
  createAppointment,
  updateAppointment,
  deleteAppointment
};
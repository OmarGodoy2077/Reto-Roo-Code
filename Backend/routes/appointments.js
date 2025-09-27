const express = require('express');
const { 
  getAllAppointments, 
  getAppointmentById, 
  createAppointment, 
  updateAppointment, 
  deleteAppointment 
} = require('../controllers/appointmentController');
const { auth } = require('../middleware/auth');
const { 
  validateAppointmentData, 
  validateUpdateAppointmentData,
  validatePaginationParams 
} = require('../middleware/validation');

const router = express.Router();

// Todas las rutas están protegidas con autenticación JWT
router.get('/', auth, validatePaginationParams, getAllAppointments);
router.get('/:id', auth, getAppointmentById);
router.post('/', auth, validateAppointmentData, createAppointment);
router.put('/:id', auth, validateUpdateAppointmentData, updateAppointment);
router.delete('/:id', auth, deleteAppointment);

module.exports = router;
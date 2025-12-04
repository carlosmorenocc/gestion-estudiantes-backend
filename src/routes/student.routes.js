// src/routes/student.routes.js
import { Router } from 'express';
import {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} from '../controllers/student.controller.js';
import { authMiddleware, requireAdmin } from '../middlewares/auth.middleware.js';

const router = Router();

// Público: listar estudiantes con filtros y paginación
router.get('/', getStudents);

// Público: detalle de un estudiante
router.get('/:id', getStudentById);

// Protegido + admin: crear, actualizar y eliminar
router.post('/', authMiddleware, requireAdmin, createStudent);
router.put('/:id', authMiddleware, requireAdmin, updateStudent);
router.delete('/:id', authMiddleware, requireAdmin, deleteStudent);

export default router;

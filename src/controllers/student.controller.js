// src/controllers/student.controller.js
import Student from '../models/student.model.js';

// GET /api/students
export const getStudents = async (req, res) => {
  try {
    const {
      career,
      isActive,
      semesterMin,
      semesterMax,
      page = 1,
      limit = 10,
      name,
    } = req.query;

    const query = {};

    if (career) query.career = career;
    if (typeof isActive !== 'undefined') {
      query.isActive = isActive === 'true';
    }
    if (semesterMin) {
      query.semester = { ...query.semester, $gte: Number(semesterMin) };
    }
    if (semesterMax) {
      query.semester = { ...query.semester, $lte: Number(semesterMax) };
    }
    if (name) {
      query.name = { $regex: name, $options: 'i' };
    }

    const pageNumber = Number(page) || 1;
    const limitNumber = Number(limit) || 10;
    const skip = (pageNumber - 1) * limitNumber;

    const [students, total] = await Promise.all([
      Student.find(query).skip(skip).limit(limitNumber),
      Student.countDocuments(query),
    ]);

    const totalPages = Math.ceil(total / limitNumber);

    return res.status(200).json({
      data: students,
      pagination: {
        total,
        page: pageNumber,
        limit: limitNumber,
        totalPages,
      },
    });
  } catch (error) {
    console.error('Error en getStudents:', error);
    return res.status(500).json({ message: 'Error en el servidor' });
  }
};

// GET /api/students/:id
export const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;

    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ message: 'Estudiante no encontrado' });
    }

    return res.status(200).json(student);
  } catch (error) {
    console.error('Error en getStudentById:', error);
    return res.status(500).json({ message: 'Error en el servidor' });
  }
};

// POST /api/students
export const createStudent = async (req, res) => {
  try {
    const { name, lastName, email, career, semester, isActive } = req.body;

    if (!name || !lastName || !email || !career || !semester) {
      return res.status(400).json({
        message: 'name, lastName, email, career y semester son obligatorios',
      });
    }

    const student = await Student.create({
      name,
      lastName,
      email,
      career,
      semester,
      isActive,
    });

    return res.status(201).json({
      message: 'Estudiante creado correctamente',
      data: student,
    });
  } catch (error) {
    console.error('Error en createStudent:', error);
    return res.status(500).json({ message: 'Error en el servidor' });
  }
};

// PUT /api/students/:id
export const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const student = await Student.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!student) {
      return res.status(404).json({ message: 'Estudiante no encontrado' });
    }

    return res.status(200).json({
      message: 'Estudiante actualizado correctamente',
      data: student,
    });
  } catch (error) {
    console.error('Error en updateStudent:', error);
    return res.status(500).json({ message: 'Error en el servidor' });
  }
};

// DELETE /api/students/:id
export const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const student = await Student.findByIdAndDelete(id);
    if (!student) {
      return res.status(404).json({ message: 'Estudiante no encontrado' });
    }

    return res.status(200).json({
      message: 'Estudiante eliminado correctamente',
    });
  } catch (error) {
    console.error('Error en deleteStudent:', error);
    return res.status(500).json({ message: 'Error en el servidor' });
  }
};

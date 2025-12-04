// src/models/student.model.js
import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'El nombre es obligatorio'],
      trim: true,
    },
    lastName: {
      type: String,
      required: [true, 'El apellido es obligatorio'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'El email es obligatorio'],
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'El email no tiene un formato válido'],
    },
    career: {
      type: String,
      required: [true, 'La carrera es obligatoria'],
      trim: true,
    },
    semester: {
      type: Number,
      required: [true, 'El semestre es obligatorio'],
      min: [1, 'El semestre mínimo es 1'],
      max: [12, 'El semestre máximo es 12'],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Student = mongoose.model('Student', studentSchema);

export default Student;

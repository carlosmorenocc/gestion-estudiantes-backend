// app.js
import express from 'express';
import cors from 'cors';
import authRoutes from './src/routes/auth.routes.js';
import studentRoutes from './src/routes/student.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

// Healthcheck
app.get('/api/health', (req, res) => {
  res.status(200).json({ message: 'API funcionando!' });
});

// Rutas de la API
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);

export default app;

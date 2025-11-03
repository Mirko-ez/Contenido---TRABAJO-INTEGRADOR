import express from "express";
import cors from "cors";
import { db } from "./db.js";
import usuariosRoutes from "./routes/users.js";
import librosRoutes from "./routes/libros.js";
import path from "path";
import { fileURLToPath } from 'url';

const app = express();

// 🟢 CONFIGURAR __dirname PARA ES MODULES
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Middleware CORS completo (acepta DELETE sin problema)
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json({ limit: '10mb' })); // 🟢 LÍMITE 10MB

// 🟢 SERVIR ARCHIVOS ESTÁTICOS DESDE LA CARPETA UPLOADS
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ✅ Manejador especial para preflight de DELETE
app.options("*", (req, res) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  return res.sendStatus(200);
});

// ✅ Rutas
app.use("/usuarios", usuariosRoutes);
app.use("/libros", librosRoutes);

// ✅ Log mínimo de actividad
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// ✅ Servidor
app.listen(3000, () => {
  console.log("✅ Servidor backend corriendo en http://localhost:3000");
  console.log("✅ Servidor de archivos estáticos en /uploads");
});
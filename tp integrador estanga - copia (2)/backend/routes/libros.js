import express from "express";
import { db } from "../db.js";
import upload from "../multerConfig.js";
import path from "path";
import fs from "fs";

const router = express.Router();

// 🟢 SUBIR LIBRO CON IMAGEN Y ARCHIVO - VERSIÓN CORREGIDA
router.post("/crear-con-archivo", upload.fields([
  { name: 'imagen', maxCount: 1 },
  { name: 'archivo', maxCount: 1 }
]), (req, res) => {
  try {
    console.log("📥 Recibiendo libro con archivo...");
    console.log("📸 Archivos recibidos:", req.files);
    console.log("📝 Datos recibidos:", req.body);

    const { titulo, contenido, tipoArchivo, autor_id } = req.body;
    
    if (!titulo || !titulo.trim()) {
      return res.status(400).json({ ok: false, message: "El título es obligatorio." });
    }
    
    if (!req.files || !req.files.imagen) {
      return res.status(400).json({ ok: false, message: "La imagen de portada es obligatoria." });
    }

    // 🟢 IMAGEN GUARDADA EN /uploads
    const imagenUrl = `/uploads/${req.files.imagen[0].filename}`;
    
    // 🟢 ARCHIVO (PDF/Word/TXT) GUARDADO
    let archivoUrl = null;
    let nombreArchivo = null;
    let tieneArchivoBool = 'false';
    
    if (req.files.archivo && req.files.archivo[0]) {
      archivoUrl = `/uploads/${req.files.archivo[0].filename}`;
      nombreArchivo = req.files.archivo[0].originalname;
      tieneArchivoBool = 'true';
    }

    // 🟢 SQL CORREGIDO - VERIFICAR ORDEN DE COLUMNAS
    const sql = `
      INSERT INTO libros (titulo, contenido, tipoArchivo, autor_id, imagen, archivo_url, nombre_archivo, tieneArchivo, estado, fecha_creacion)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pendiente', NOW())
    `;
    
    console.log("🔄 Ejecutando SQL con valores:", [
      titulo.trim(), 
      contenido || "", 
      tipoArchivo || "texto", 
      autor_id, 
      imagenUrl, 
      archivoUrl, 
      nombreArchivo,
      tieneArchivoBool
    ]);
    
    db.query(sql, [
      titulo.trim(), 
      contenido || "", 
      tipoArchivo || "texto", 
      autor_id, 
      imagenUrl, 
      archivoUrl, 
      nombreArchivo,
      tieneArchivoBool
    ], (err, result) => {
      if (err) {
        console.error("❌ Error en BD:", err);
        console.error("❌ Detalles del error:", err.message);
        console.error("❌ Código del error:", err.code);
        return res.status(500).json({ 
          ok: false, 
          message: "Error al guardar libro en la base de datos.",
          error: err.message 
        });
      }
      
      console.log("✅ Libro creado con éxito. ID:", result.insertId);
      res.json({ 
        ok: true, 
        message: "Libro enviado para revisión.",
        libro: {
          id: result.insertId,
          titulo: titulo.trim(),
          imagen: `http://localhost:3000${imagenUrl}`,
          archivo_url: archivoUrl ? `http://localhost:3000${archivoUrl}` : null,
          nombre_archivo: nombreArchivo,
          tieneArchivo: tieneArchivoBool,
          tipoArchivo: tipoArchivo || "texto"
        }
      });
    });
    
  } catch (error) {
    console.error("❌ Error general en servidor:", error);
    console.error("❌ Stack trace:", error.stack);
    res.status(500).json({ 
      ok: false, 
      message: "Error interno del servidor.",
      error: error.message 
    });
  }
});

// 🟢 DESCARGAR ARCHIVO
router.get("/descargar-archivo/:id", (req, res) => {
  const { id } = req.params;
  
  const sql = "SELECT archivo_url, nombre_archivo, titulo FROM libros WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("❌ Error al buscar libro:", err);
      return res.status(500).json({ ok: false, message: "Error interno." });
    }
    
    if (result.length === 0) {
      return res.status(404).json({ ok: false, message: "Libro no encontrado." });
    }
    
    const libro = result[0];
    
    if (!libro.archivo_url) {
      return res.status(404).json({ ok: false, message: "Este libro no tiene archivo adjunto." });
    }

    // 🟢 CONSTRUIR RUTA DEL ARCHIVO
    const filePath = path.join(process.cwd(), libro.archivo_url);
    
    // VERIFICAR QUE EXISTE EL ARCHIVO
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ ok: false, message: "Archivo no encontrado en el servidor." });
    }

    // 🟢 CONFIGURAR HEADERS PARA DESCARGA
    const filename = libro.nombre_archivo || `libro-${id}${path.extname(filePath)}`;
    
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('Content-Type', 'application/octet-stream');
    
    // 🟢 ENVIAR ARCHIVO
    res.sendFile(filePath, (err) => {
      if (err) {
        console.error("❌ Error al enviar archivo:", err);
        res.status(500).json({ ok: false, message: "Error al descargar archivo." });
      }
    });
  });
});

// 🟢 VER ARCHIVO EN EL NAVEGADOR
router.get("/ver-archivo/:id", (req, res) => {
  const { id } = req.params;
  
  const sql = "SELECT archivo_url, nombre_archivo, tipoArchivo FROM libros WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("❌ Error al buscar libro:", err);
      return res.status(500).json({ ok: false, message: "Error interno." });
    }
    
    if (result.length === 0) {
      return res.status(404).json({ ok: false, message: "Libro no encontrado." });
    }
    
    const libro = result[0];
    
    if (!libro.archivo_url) {
      return res.status(404).json({ ok: false, message: "Este libro no tiene archivo adjunto." });
    }

    const filePath = path.join(process.cwd(), libro.archivo_url);
    
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ ok: false, message: "Archivo no encontrado." });
    }

    // 🟢 DETERMINAR CONTENT-TYPE SEGÚN EXTENSIÓN
    const ext = path.extname(filePath).toLowerCase();
    const contentTypes = {
      '.pdf': 'application/pdf',
      '.doc': 'application/msword',
      '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      '.txt': 'text/plain'
    };
    
    const contentType = contentTypes[ext] || 'application/octet-stream';
    res.setHeader('Content-Type', contentType);
    
    // 🟢 ENVIAR ARCHIVO PARA VISUALIZACIÓN
    res.sendFile(filePath, (err) => {
      if (err) {
        console.error("❌ Error al enviar archivo:", err);
        res.status(500).json({ ok: false, message: "Error al visualizar archivo." });
      }
    });
  });
});

// 🟢 OBTENER LIBROS (ACTUALIZADO)
router.get("/", (_req, res) => {
  const sql = `
    SELECT libros.*, usuarios.nombre AS autor
    FROM libros
    LEFT JOIN usuarios ON libros.autor_id = usuarios.id
    ORDER BY libros.fecha_creacion DESC
  `;
  
  db.query(sql, (err, result) => {
    if (err) {
      console.error("❌ Error al listar libros:", err);
      return res.status(500).json({ ok: false, message: "Error al obtener libros." });
    }
    
    // Convertir URLs relativas a absolutas
    const librosConImagenes = result.map(libro => {
      if (libro.imagen && libro.imagen.startsWith('/uploads/')) {
        libro.imagen = `http://localhost:3000${libro.imagen}`;
      }
      if (libro.archivo_url && libro.archivo_url.startsWith('/uploads/')) {
        libro.archivo_url = `http://localhost:3000${libro.archivo_url}`;
      }
      return libro;
    });
    
    res.json({ ok: true, libros: librosConImagenes });
  });
});

// RESET PARA LIMPIAR
router.delete("/reset", (req, res) => {
  const sql = "DELETE FROM libros";
  
  db.query(sql, (err, result) => {
    if (err) {
      console.error("❌ Error al resetear:", err);
      return res.status(500).json({ ok: false, message: "Error al resetear." });
    }
    
    console.log(`🗑️ Libros eliminados: ${result.affectedRows}`);
    res.json({ 
      ok: true, 
      message: `Reset completo: ${result.affectedRows} libros eliminados.`
    });
  });
});

// OTROS ENDPOINTS (ACTUALIZADOS)
router.get("/:id", (req, res) => {
  const { id } = req.params;
  const sql = `
    SELECT libros.*, usuarios.nombre AS autor
    FROM libros
    LEFT JOIN usuarios ON libros.autor_id = usuarios.id
    WHERE libros.id = ?
  `;
  
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("❌ Error al obtener libro:", err);
      return res.status(500).json({ ok: false, message: "Error al obtener libro." });
    }
    if (result.length === 0) {
      return res.status(404).json({ ok: false, message: "Libro no encontrado." });
    }
    
    const libro = result[0];
    if (libro.imagen && libro.imagen.startsWith('/uploads/')) {
      libro.imagen = `http://localhost:3000${libro.imagen}`;
    }
    if (libro.archivo_url && libro.archivo_url.startsWith('/uploads/')) {
      libro.archivo_url = `http://localhost:3000${libro.archivo_url}`;
    }
    
    res.json({ ok: true, libro: libro });
  });
});

router.put("/aprobar/:id", (req, res) => {
  const { id } = req.params;
  db.query("UPDATE libros SET estado='aprobado' WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ ok: false, message: "Error al aprobar libro." });
    res.json({ ok: true, message: "Libro aprobado correctamente." });
  });
});

router.put("/rechazar/:id", (req, res) => {
  const { id } = req.params;
  db.query("UPDATE libros SET estado='rechazado' WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ ok: false, message: "Error al rechazar libro." });
    res.json({ ok: true, message: "Libro rechazado correctamente." });
  });
});

router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM libros WHERE id=?", [id], (err, result) => {
    if (err) {
      console.error("❌ Error al eliminar libro:", err);
      return res.status(500).json({ ok: false, message: "Error al eliminar libro." });
    }
    if (result.affectedRows > 0) {
      return res.json({ ok: true, message: "Libro eliminado correctamente." });
    }
    res.status(404).json({ ok: false, message: "Libro no encontrado." });
  });
});

export default router;
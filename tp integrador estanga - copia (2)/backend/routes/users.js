import express from "express";
import { db } from "../db.js";
import bcrypt from "bcrypt";

const router = express.Router();

// 🟢 CONFIGURACIÓN BCRYPT
const saltRounds = 10;

/* ============================================================
   ✅ LISTAR TODOS LOS USUARIOS
============================================================ */
router.get("/", (req, res) => {
  const sql = "SELECT id, nombre, email, rol, foto FROM usuarios"; // 🟢 NO incluir password
  db.query(sql, (err, result) => {
    if (err) {
      console.error(err);
      return res
        .status(500)
        .json({ ok: false, message: "Error interno del servidor" });
    }
    res.json(result);
  });
});

/* ============================================================
   ✅ LOGIN CON ROL - CON CIFRADO
============================================================ */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ ok: false, message: "Faltan datos" });

  try {
    // 🟢 BUSCAR USUARIO POR EMAIL
    const sql = "SELECT * FROM usuarios WHERE email = ?";
    db.query(sql, [email], async (err, result) => {
      if (err) {
        console.error(err);
        return res
          .status(500)
          .json({ ok: false, message: "Error interno del servidor" });
      }

      if (result.length === 0) {
        return res.json({ ok: false, message: "Credenciales inválidas" });
      }

      const usuario = result[0];
      
      // 🟢 VERIFICAR CONTRASEÑA
      let passwordValida = false;

      if (usuario.password.startsWith('$2b$')) {
        // 🟢 CONTRASEÑA CIFRADA - VERIFICAR CON BCRYPT
        passwordValida = await bcrypt.compare(password, usuario.password);
        
        if (passwordValida) {
          console.log("✅ Login exitoso (contraseña cifrada)");
        }
      } else {
        // 🟢 CONTRASEÑA SIN CIFRAR - VERIFICACIÓN DIRECTA
        passwordValida = (usuario.password === password);
        
        if (passwordValida) {
          console.log("✅ Login exitoso (contraseña sin cifrar)");
          
          // 🟢 OPCIONAL: CIFRAR CONTRASEÑA AHORA
          try {
            const hashedPassword = await bcrypt.hash(password, saltRounds);
            const updateSql = "UPDATE usuarios SET password = ? WHERE id = ?";
            db.query(updateSql, [hashedPassword, usuario.id], (updateErr) => {
              if (updateErr) {
                console.error("⚠️ No se pudo cifrar contraseña existente:", updateErr);
              } else {
                console.log("🔒 Contraseña cifrada para usuario:", usuario.email);
              }
            });
          } catch (hashError) {
            console.error("⚠️ Error al cifrar contraseña:", hashError);
          }
        }
      }

      if (passwordValida) {
        // 🟢 LOGIN EXITOSO - DEVOLVER USUARIO SIN PASSWORD
        const userResponse = {
          id: usuario.id,
          nombre: usuario.nombre,
          email: usuario.email,
          rol: usuario.rol,
          foto: usuario.foto
        };
        return res.json({ ok: true, user: userResponse });
      } else {
        return res.json({ ok: false, message: "Credenciales inválidas" });
      }
    });
  } catch (error) {
    console.error("❌ Error en login:", error);
    return res.status(500).json({ ok: false, message: "Error interno del servidor" });
  }
});

/* ============================================================
   ✅ LOGIN CON GOOGLE (SIN CAMBIOS)
============================================================ */
router.post("/google-auth", (req, res) => {
  const { googleId, email, nombre, foto, idToken } = req.body;

  if (!email || !nombre) {
    return res.status(400).json({ ok: false, message: "Faltan datos de Google" });
  }

  // 1. Verificar si el usuario ya existe por email
  const checkSql = "SELECT * FROM usuarios WHERE email = ?";
  db.query(checkSql, [email], (err, result) => {
    if (err) {
      console.error("❌ Error al buscar usuario:", err);
      return res.status(500).json({ ok: false, message: "Error interno del servidor" });
    }

    if (result.length > 0) {
      // 2. Usuario existe - actualizar foto si no tiene
      const usuario = result[0];
      let updateSql = "UPDATE usuarios SET foto = ? WHERE id = ?";
      
      db.query(updateSql, [foto, usuario.id], (updateErr) => {
        if (updateErr) {
          console.error("❌ Error al actualizar foto:", updateErr);
        }
        
        // Devolver usuario actualizado
        const userResponse = {
          id: usuario.id,
          nombre: usuario.nombre,
          email: usuario.email,
          rol: usuario.rol,
          foto: foto || usuario.foto
        };
        
        return res.json({ ok: true, user: userResponse });
      });
    } else {
      // 3. Usuario no existe - crear nuevo
      const insertSql = "INSERT INTO usuarios (nombre, email, foto, rol) VALUES (?, ?, ?, ?)";
      db.query(insertSql, [nombre, email, foto, "usuario"], (insertErr, insertResult) => {
        if (insertErr) {
          console.error("❌ Error al crear usuario Google:", insertErr);
          return res.status(500).json({ ok: false, message: "Error al registrar usuario" });
        }

        // Devolver nuevo usuario
        const userResponse = {
          id: insertResult.insertId,
          nombre: nombre,
          email: email,
          rol: "usuario",
          foto: foto
        };

        res.json({ ok: true, user: userResponse });
      });
    }
  });
});

/* ============================================================
   ✅ REGISTRO CON CIFRADO DE CONTRASEÑA
============================================================ */
router.post("/registro", async (req, res) => {
  const { nombre, email, password, rol } = req.body;

  if (!nombre || !email || !password)
    return res.status(400).json({ ok: false, message: "Faltan datos" });

  try {
    // 🟢 CIFRAR CONTRASEÑA
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const checkSql = "SELECT * FROM usuarios WHERE email = ?";
    db.query(checkSql, [email], (err, result) => {
      if (err) {
        console.error(err);
        return res
          .status(500)
          .json({ ok: false, message: "Error interno del servidor" });
      }

      if (result.length > 0)
        return res.json({ ok: false, message: "El correo ya está registrado" });

      const userRole = rol === "autor" ? "autor" : "usuario";

      const insertSql =
        "INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)";
      db.query(insertSql, [nombre, email, hashedPassword, userRole], (err) => {
        if (err) {
          console.error(err);
          return res
            .status(500)
            .json({ ok: false, message: "Error al registrar usuario" });
        }

        console.log("🔒 Nuevo usuario registrado con contraseña cifrada:", email);
        res.json({ ok: true, message: "Usuario registrado correctamente" });
      });
    });
  } catch (error) {
    console.error("❌ Error al cifrar contraseña:", error);
    return res.status(500).json({ ok: false, message: "Error al registrar usuario" });
  }
});

/* ============================================================
   ✅ ACTUALIZAR PERFIL (nombre + foto) - CON LOGS
============================================================ */
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { nombre, foto } = req.body;

  console.log("📥 Actualizando perfil usuario:", id);
  console.log("📊 Datos recibidos:", {
    nombre: nombre,
    fotoTamaño: foto ? foto.length : 0,
    fotoTipo: foto ? foto.substring(0, 50) : "sin foto"
  });

  if (!nombre && !foto) {
    return res
      .status(400)
      .json({ ok: false, message: "No se recibieron datos para actualizar." });
  }

  const sql = `
    UPDATE usuarios
    SET nombre = COALESCE(?, nombre),
        foto = COALESCE(?, foto)
    WHERE id = ?
  `;

  db.query(sql, [nombre, foto, id], (err) => {
    if (err) {
      console.error("❌ Error al actualizar perfil:", err);
      console.error("❌ Detalles del error:", err.message);
      return res
        .status(500)
        .json({ ok: false, message: "Error al actualizar perfil." });
    }

    const selectSql =
      "SELECT id, nombre, email, rol, foto FROM usuarios WHERE id = ?";
    db.query(selectSql, [id], (err, result) => {
      if (err || result.length === 0) {
        console.error(err);
        return res
          .status(500)
          .json({ ok: false, message: "Error al recuperar el usuario actualizado." });
      }

      console.log("✅ Perfil actualizado correctamente para usuario:", id);
      res.json({
        ok: true,
        message: "Perfil actualizado correctamente.",
        user: result[0],
      });
    });
  });
});

export default router;
// importar toda la funcionalidad de express
import express from 'express';
import dotenv from 'dotenv';
import { conectaDB, supabase } from './db/db.js';
import userRoutes from './routes/user.js';
import pedidosRoutes from './routes/pedidos.js'
import facturasRoutes from './routes/facturas.js'

dotenv.config(); // cargar variables de entorno
conectaDB(); // conectar base de datos

// crear aplicación express
const app = express();

// leer JSON
app.use(express.json());


// =============================
// RUTA PRINCIPAL
// =============================
app.get('/', (req, res) => {
    res.json({
        mensaje: "bienvenido a mi clase de express",
        estado: "En linea",
        version: "1.0.0"
    });
});
// rutas para usuarios
app.use('/usuarios', userRoutes);
// rutas para pedidos
app.use('/pedidos', pedidosRoutes);

// rutas para facturas
app.use('/facturas', facturasRoutes);

// ============================
// PUERTO
// =============================

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
    console.log(`http://localhost:${PORT}`);
});
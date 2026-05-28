import { Router } from "express";
//importamos la lógica del controlador
import { facturas, crearFacturas, actualizarFacturass, eliminarFacturas } from "../controllers/facturas.js";
const router = Router();
//definimos las rutas
router.get("/f", facturas);
router.post("/crearf", crearFacturas);
router.put("/actualizarf/:id", actualizarFacturass);
router.delete("/eliminarf/:id", eliminarFacturas);  
export default router;
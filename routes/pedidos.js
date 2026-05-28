import {Router} from 'express';

//importamos la lógica del controlador
import {pedidos, crearPedidos, actualizarPedidos, eliminarPedidos} from '../controllers/pedidos.js'

const router=Router();

// definimos las rutas
router.get('/p', pedidos);
router.post('/crearp', crearPedidos);
router.put('/actualizarp/:id', actualizarPedidos);
router.delete('/eliminarp/:id', eliminarPedidos);

export default router;
//importamos los modelos del pedido
import {PedidoModel, crearPedido, actualizarPedido, eliminarPedido} from '../models/pedido.js';
//obtener todos los pedidos
export const pedidos= async(req,res)=>{
    const{data,error}= await PedidoModel.obtenertodos();
    if(error){
        return res.status(500).json({error:'error al obtener pedidos'}); 
    }
    return res.status(200).json(data);
};
//crear un nuevo pedido
export const crearPedidos = async (req, res) => {
  const { nombre, descripcion, precio, fecha } = req.body; // agrega fecha

  if (!nombre || !descripcion || !precio || !fecha) {
    return res.status(400).json({ error: 'Faltan datos requeridos' });
  }

  // Supabase genera el id automáticamente, no lo pases
  const { data, error } = await crearPedido(nombre, descripcion, precio, fecha);

  if (error) {
    return res.status(500).json({error: error.message });
  }

  return res.status(201).json({
    message: 'Pedido creado exitosamente',
    pedido: data
  });
};
//actualizar un pedido
export const actualizarPedidos= async(req,res)=>{
    const{id}= req.params;
    const{nombre, descripcion, precio}= req.body;

    try{
        const{data,error}= await actualizarPedido(id, nombre, descripcion, precio);
        if(error){
            return res.status(400).json({message:'error al actualizar pedido', pedido:data});
        }
        return res.status(200).json({
            message:'Pedido actualizado exitosamente',
            pedido:data
        });
    }catch (error){
        return res.status(500).json({error:'Error del servidor'});
    }  
};
//eliminar un pedido
export const eliminarPedidos= async(req,res)=>{
    const {id}= req.params;
    try{
      const{data,error}= await eliminarPedido(id);
        if(error){
            return res.status(400).json({message:'Error al eliminar pedido', pedido:data});
    } 
    // si el dato no tiene datos vacios
     if (!data || data.legth === 0){
            return res.status(404).json({message:'pedido no encontrado'});
    }
     return res.status (200).json({
            message:'Usuario eliminado exitosamente',
            usuario:data
        })
    }catch (error){
        return res.status(500).json({error:'Error del servidor'});
    }
};

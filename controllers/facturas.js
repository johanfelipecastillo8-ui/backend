//importamos los modelos de factura
import {crearFactura,obtenertodos,actualizarFacturas,eliminarFactura} from '../models/facturas.js';
//obtener todos los pedidos
export const facturas= async(req,res)=>{
    const{data,error}= await obtenertodos.obtenertodos();
    if(error){
        return res.status(500).json({error:'error al obtener facturas'}); 
    }
    return res.status(200).json(data);
};
//crear un nuevo pedido
export const crearFacturas = async (req, res) => {
  const { usuario, descripcion_del_producto, fecha, total } = req.body; // agrega fecha

  if (!usuario || !descripcion_del_producto || !fecha || !total) {
    return res.status(400).json({ error: 'Faltan datos requeridos' });
  }

  // Supabase genera el id automáticamente, no lo pases
  const { data, error } = await crearFactura(usuario, descripcion_del_producto, fecha, total);

  if (error) {
    return res.status(500).json({error: error.message });
  }

  return res.status(201).json({
    message: 'Factura creada exitosamente',
    factura: data
  });
};
//actualizar una factura
export const actualizarFacturass = async (req, res) => {
    const { id } = req.params;
    const { usuario, descripcion_del_producto, fecha, total } = req.body;

    console.log('ID recibido:', id);
    console.log('Body recibido:', req.body);

    try {
        const { data, error } = await actualizarFacturass(id, usuario, descripcion_del_producto, fecha, total);
        
        console.log('DATA:', data);
        console.log('ERROR:', error);

        if (error) {
            return res.status(400).json({ message: 'Error al actualizar factura', error: error.message });
        }
        return res.status(200).json({ message: 'Factura actualizada exitosamente', factura: data });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};
//eliminar un pedido
export const eliminarFacturas= async(req,res)=>{
    const {id}= req.params;
    try{
      const{data,error}= await eliminarFactura(id);
        if(error){
            return res.status(400).json({message:'Error al eliminar factura', factura:data});
    } 
    // si el dato no tiene datos vacios
     if (!data || data.legth === 0){
            return res.status(404).json({message:'factura no encontrada'});
    }
     return res.status (200).json({
            message:'Factura eliminada exitosamente',
            factura:data
        })
    }catch (error){
        return res.status(500).json({error:'Error del servidor'});
    }
};

//importamos la conexion a la base de datos
import {supabase} from '../db/db.js';
//obteener todos los pedidos
export const obtenertodos={
    obtenertodos: async()=>{
        const {data,error}= await supabase
        .from('factura')
        .select('*');

        return {data,error};
    }
};

//crear un nueva factura
export const crearFactura = async (usuario, descripcion_del_producto, fecha, total) => {
  const { data, error } = await supabase
    .from('factura')
    .insert([{ usuario, descripcion_del_producto, fecha, total }])  // sin id
    .select('*')
    .single();

  return { data, error };
};

//actualizar una factura
export const actualizarFacturas = async (id, usuario, descripcion_del_producto, fecha, total) => {
    const { data, error } = await supabase
        .from('factura')
        .update({ usuario, descripcion_del_producto, fecha, total })
        .eq('id', id)
        .select('*')
        .single();

    console.log('DATA:', data);  // agrega esto
    console.log('ERROR:', error); // agrega esto

    return { data, error };
};
//eliminar una factura
export const eliminarFactura= async(id)=>{
    const {data,error}= await supabase
    .from('factura')
    .delete()
    .eq('id',id)
    .select('*')
    .single();
    return{data,error};
};
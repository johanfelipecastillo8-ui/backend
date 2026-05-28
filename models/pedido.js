//importamos la conexion a la base de datos
import {supabase} from '../db/db.js';
//obteener todos los pedidos
export const PedidoModel={
    obtenertodos: async()=>{
        const {data,error}= await supabase
        .from('pedidos')
        .select('*');

        return {data,error};
    }
};

//crear un nuevo pedido
export const crearPedido = async (nombre, descripcion, precio, fecha) => {
  const { data, error } = await supabase
    .from('pedidos')
    .insert([{ nombre, descripcion, precio, fecha }])  // sin id
    .select('*')
    .single();

  return { data, error };
};

//actualizar un pedido
export const actualizarPedido= async (id, nombre, descripcion, precio)=>{
    const {data,error}= await supabase
    .from ('pedidos')
    .update({nombre, descripcion, precio})
    .eq('id',id)
    .select('*')
    .single();
    return {data,error};
};
//eliminar un pedido
export const eliminarPedido= async(id)=>{
    const {data,error}= await supabase
    .from('pedidos')
    .delete()
    .eq('id',id)
    .select('*')
    .single();
    return{data,error};
};
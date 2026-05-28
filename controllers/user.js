// importamos los modelos del usuario
import{UserModel,crearUser,actualizarUser,eliminarUser} from '../models/users.js';

// obtenemos todos los usuarios
export const usuarios= async(req,res)=>{
    const{data,error}=await UserModel.obtenertodos();
    if(error){
        return res.status(500).json({error:'Error al obtener usuarios'});
    }
    return res.status(200).json(data);
};

// crear un nuevo usuario
export const crearUsuario= async(req,res)=>{
    const{nombre,email,rol}=req.body;

    //validacion de datos
    if(!nombre || !email || !rol){
        return res.status(400).json({error:'Faltan datos requeridos'});
    }
// Llamamos la funcion del modelo para crear un nuevo usuario
    const{data,error}= await crearUser(nombre,email,rol);
    if(error){  
        return res.status(500).json({error:'Error al crear usuario'});
    }
    return res.status(201).json(data)({
    message:'Usuario creado exitosamente',
    usuario:data[0]
    
});
};

//actualizar usuario
export const actualizarUsuario= async(req,res)=>{
    const{id}=req.params;
    const{nombre,email,rol}=req.body;


//validamos los datos
if(!nombre || !email || !rol){
    return res.status(400).json({error:'Faltan datos requeridos'});
}
try{
    const{data,error}= await actualizarUser(id,nombre,email,rol);
    if(error){
        return res.status(400).json({message:'Error al actualizar usuario', usuario:data});
    }
    return res.status(200).json({
        message:'Usuario actualizado exitosamente',
        usuario:data
    });
    } catch (error) {
        return res.status(500).json({error:'Error del servidor'});
    }
}
//eliminar usuario
export const eliminarUsuario= async(req,res)=>{
    const{id}=req.params;
    try {
        const{data,error}= await eliminarUser(id);
        if(error){
            return res.status(400).json({message:'Error al eliminar usuario', error:error.message});
        }
        // si el dato no tiene datos vacios
        if (!data || data.legth ===0){
            return res.status(404).json({message:'Usuario no encontrado'});
        }
        return res.status (200).json({
            message:'Usuario eliminado exitosamente',
            usuario:data[0]
        })

    }catch (error) {
        return res.status(500).json({error:'Error del servidor'});
    }

};
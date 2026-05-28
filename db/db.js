import "dotenv/config"; //variables de entorno
import { createClient } from "@supabase/supabase-js"; //importar la libreria

//crear la conexion de la base de datos utilizando las variables de entorno
const superbaseUrl = process.env.SUPERBASE_URL;
const superbaseKey = process.env.SUPERBASE_KEY;

//Verificar que las varables de entorno se hayan cargado correctamente
if(!superbaseUrl || !superbaseKey){
    console.error("Error: las variables de entorno SUPERBASE_KEY no se han cargado❌");
    process.exit(1);
}

//conexion a la base de datos de supabase
export const supabase = createClient(superbaseUrl, superbaseKey);

export const conectaDB=()=>{
    console.log("Conexion a la base de datos de supabase establecida correctamente✅")
}



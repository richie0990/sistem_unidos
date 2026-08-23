
import mongoose from "mongoose";
import dotenv from "dotenv"
dotenv.configDotenv();

export const getDb = async ()=>{
    try{
        await mongoose.connect(process.env.URI,{})
        console.log("conectado...")
    }catch(e){
        console.log({status:400,res:"Error al conectar Db...",error:e})
    }
}
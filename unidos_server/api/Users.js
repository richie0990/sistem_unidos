import { cors } from "../functions/cors.js";
import { getUser, setUser } from "../functions/Users.js"
export default async function handler(req,res){
    await cors(req,res)
    if (req.method === "OPTIONS") {
    return;
  }
    if(req.method === "GET"){
      return await getUser(req,res);
    }
    if(req.method === "POST"){
      return await setUser(req,res)
    }
    
  
}
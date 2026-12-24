
import { getDb } from "../module/db.js"
import getUserModel from "../module/User.js";
export const getUser = async (req,res) => {
    try {
        await getDb();
        const res_users = await getUserModel()
        const users = await res_users.res.find()
        return res.status(200).json({res:users})
    } catch (e) {
        return res.status(404).json({error:e})
    }
  



}
export const setUser = async (req,res) => {
    try {
        const data = req.body

        await getDb();
        const res_users = await getUserModel()
        const count = res_users.res.countDocuments()
        data.ID= count+1
        const user = await res_users.res.create(data)
        user.save()
        return res.status(200).json({res:"Regitrado Correctamente..!"})
    } catch (e) {
        return res.status(404).json({error:e})
    }
  



}

export const setDeleteUse = async (req,res) => {
    try {
        

        await getDb();
        const res_users = await getUserModel()
        await res_users.res.deleteMany({})
        return res.status(200).json({res:"Db vaciada..!"})
        
       
    } catch (e) {
        return res.status(404).json({error:e})
    }
  



}
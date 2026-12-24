import mongoose from "mongoose"


let userModel
const getUserModel = async () => {
    try {
        if (userModel) return { status: 200, res: userModel }

        const schema = await new mongoose.Schema({
            name: {
                type: String,
                required: true,
            },
            lastname: {
                type: String,
                required: true,
            },
            city: {
                type: String,
                required: true,
            },
            _UIP:{
                type:String,
                required:true
            },
            ID:{
                type:Number,
                required:true
            }
        })
        userModel = mongoose.model("Users", schema);
        return { status: 200, res: userModel }


    } catch (e) {
        return { status: 400, res: e, error: e }
    }
}

export default getUserModel
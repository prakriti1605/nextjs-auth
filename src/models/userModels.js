import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    email:{
        type:String,
        required:[true,"Email is required"],
        unique:true
    },
    username:{
        type:String,
        required:[true,"Username is required"],
        unique:true
    },
    password:{
        type:String,
        required:[true,"Password is required"],
    },
    isVerified:{
        type:Boolean,
        default:false
    },
    isAdmin:{
        type:Boolean,
        default:false
    },
    forgotPasswordToken:String,
    forgotPasswordTokenExpiry:Date,
    verifyToken:String,
    verifyTokenExpiry:Date

})
const User = mongoose.models.users || mongoose.model("users", userSchema);
export default User;
//mongoose.model("users",userSchema)-> ye line ek naya schema banati hai jiska naam users hota hai based on the userSchema
// mongoose.models.users -> mongoose.model is a command that lists all the models in the project. this says that if we have an existing user schema load that one otherwise create a new schema using the command after ||. 
//the last four variables are used for authentication and verification.

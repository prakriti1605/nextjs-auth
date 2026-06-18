import { error } from "console";
import { errorMonitor } from "events";
import mongoose from "mongoose";

export async function connect(){
    try {
        await mongoose.connect(process.env.MONGODB_URI!);
        const connection=mongoose.connection;
        connection.on("connected",()=>{
            console.log("Mongodb connected");
        })
        connection.on("error",(err)=>{
            console.log("Database cannot be connected. this is the" + err);
            process.exit();
        })
    } catch (error) {
        console.log("Cannot connect to db");
        console.log(error);
    }
}
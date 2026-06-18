import {connect} from "@/dbConfig/dbConfig"
import User from "@/models/userModels"
import { NextRequest,NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"


connect()
export async function POST(request:NextRequest){
    try {
        const reqBody = await request.json()
        const {email,password} = reqBody
        console.log(reqBody)

        const user = await User.findOne({email})
        if(!user){
            return NextResponse.json(
                {message:"User doesnot exists"},
                {status:400}
            )
        }
        const validPassword = await bcrypt.compare(password,user.password)
        if(!validPassword){
            return NextResponse.json(
                {message:"Password invalid"},
                {status:401}
            )
        }
        //generate token data
        const tokendata = {
            id:user._id,
            email:user.email,
            password:user.password
        }
        //generate token
        const token = await jwt.sign(tokendata,process.env.TOKEN_SECRET!,{expiresIn:"1d"})

        const response=NextResponse.json({
            message:"Login successful",
            success:true
        })
        response.cookies.set("token",token,{
            httpOnly:true,
        })
        return response;

    } catch (error:any) {
        console.log(error)
        return NextResponse.json(
        { message: error.message },
        { status: 500 }
    );
    }
};

// compare karte time pahla jo hota hai voh string hoti hai and second is the hashed password from the database
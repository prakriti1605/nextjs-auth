"use client"
import React from "react"
import {useRouter} from "next/navigation";
import axios from "axios"
import {useState,useEffect} from "react"
import Link from "next/link"


export default function Login(){
    const router=useRouter();
    const [user,setUser] = React.useState({
        email:"",
        password:""
    });
    const [buttonDisable,setButtonDisable]=React.useState(true);
    const [error,setError] = React.useState("")
    useEffect(()=>{
        if(user.email.length>0 && user.password.length>0){
            setButtonDisable(false)
        }else{
            setButtonDisable(true)
        }
    },[user])
    const onLogin = async()=>{
        try {
            setError("")
            const response=await axios.post("/api/users/login",user)
            console.log("Login successful")
            router.push("/profile")
        } catch (error:any) {
            console.log(error)
            setError(error.response?.data?.message || "Login error")
        }
        
    }
    return( 
    <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="w-full max-w-md bg-gray-900 p-8 rounded-2xl shadow-lg">

            <h1 className="text-3xl font-bold text-center text-[#F5F5DC] mb-6">
                Login 
            </h1>

            <hr className="border-gray-700 mb-6" />

            <div className="flex flex-col gap-2">

                <label htmlFor="email" className="text-[#F5F5DC]">
                    Email
                </label>
                <input
                    className="p-3 rounded-lg border border-gray-700 bg-gray-800 text-[#F5F5DC] focus:outline-none focus:border-[#1E3A8A] mb-4"
                    id="email"
                    type="text"
                    value={user.email}
                    onChange={(e) =>
                        setUser({ ...user, email: e.target.value })
                    }
                    placeholder="Enter email"
                />

                <label htmlFor="password" className="text-[#F5F5DC]">
                    Password
                </label>
                <input
                    className="p-3 rounded-lg border border-gray-700 bg-gray-800 text-[#F5F5DC] focus:outline-none focus:border-[#1E3A8A] mb-6"
                    id="password"
                    type="password"
                    value={user.password}
                    onChange={(e) =>
                        setUser({ ...user, password: e.target.value })
                    }
                    placeholder="Enter password"
                    />
                    {user.password.length > 0 && user.password.length < 8 && (
                        <p className="text-red-500 mb-4">
                            Password must be at least 8 characters
                        </p>
                    )}
                    {
                        error && (
                            <p className="text-red-500 mb-4">
                                {error}
                            </p>
                    )
                }      
                {/*ye catch karega error. error like username exists. */}
                <button
                    onClick={onLogin}
                    className="w-full bg-[#1E3A8A] hover:bg-[#172554] text-[#F5F5DC] font-semibold py-3 rounded-lg transition duration-200"
                    >
                    {buttonDisable ?"To login, enter required fields" : "Login"}
                </button>
                <Link href="/profile">Profile</Link>
                <p>Don't have an account </p>
                <Link href="/signup">SIgnup</Link>
            </div>
        </div>
    </div>
)
}
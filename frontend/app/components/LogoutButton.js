"use client"
import { useRouter } from "next/navigation"


export default function Logout(){
    const router = useRouter()

    const handleLogout = async () =>{

        localStorage.removeItem("token")
        router.push('/login');

    }
    
return(
    <>
     <button className="bg-sky-500 px-3 py-2 text-white rounded-xl" onClick={handleLogout}>Logout</button>
    </>
)

}
"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function  Dashboard(){
    const router = useRouter();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            router.push("/login");
            return;
        }  
    }, []
    )
    //  fetch(`${NEXT_PUBLIC_API_URL}/`)


     return (
    <>
      <h1>Dashboard</h1>
      <p>You are logged in</p>
      <button className="bg-sky-500 px-3 py-2 text-white rounded-xl">Logout</button>
    </>
  );
}
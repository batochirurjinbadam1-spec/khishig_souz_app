"use client"
import { supabase } from "@/lib/supabase/client";
import { Calendar } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function calendar(){
    const router= useRouter()
    const [userAbout,setUserAbout]= useState("")
    const [documents,setDocuments]= useState([])
    useEffect(()=>{
        fetchDocument()
    },[])
    async function fetchDocument() {
        const {data, error}= await supabase .from("document").select("*")
        setDocuments(data)
        const responsec= await supabase .from("members_souz").select("names").eq("id",data.user_id) 
        setUserAbout(responsec)
    }
return(<div>
    <div>
                                    <img
                                src="https://academy.zangia.mn/l/f/5/VD-VPIJ6PY-8GKJNUJ-VS5BYDU-EH.jpg"
                                alt="khishg school logo"
                                className="h-20 w-20 rounded-2xl object-contain shadow-md ring-4 ring-blue-100"
                            />
    <button onClick={()=>router.push("/add_document")}> Тайлан нэмэх</button></div>
    <div>
    {documents.map((document)=>{
        return(
            <div>
                <h1>{document.subject_name}</h1>
                <h2>{userAbout}</h2>
                <div>
                    <p>{document.document}</p>
                </div>
            </div>
        )
    })}
    </div>
</div>)
}
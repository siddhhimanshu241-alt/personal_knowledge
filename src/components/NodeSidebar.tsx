"use client"

import { Drawer,TextField,Button } from "@mui/material"
import { useState,useEffect } from "react"  

export default function NodeSidebar({open,node,onClose,onSave,onDelete}:any){

 const [title,setTitle]=useState("")
 const [note,setNote]=useState("")

 useEffect(()=>{
  if(node){
   setTitle(node.data.label)
   setNote(node.data.note || "")
  }
 },[node])

 if(!node) return null

 return(

  <Drawer anchor="right" open={open} onClose={onClose}>

   <div style={{width:300,padding:20}}>

    <TextField
     label="Title"
     fullWidth
     value={title}
     onChange={(e)=>setTitle(e.target.value)}
    />

    <TextField
     label="Note"
     multiline
     rows={4}
     fullWidth
     style={{marginTop:20}}
     value={note}
     onChange={(e)=>setNote(e.target.value)}
    />

    <Button
     variant="contained"
     style={{marginTop:20}}
     onClick={()=>onSave(title,note)}
    >
     Save
    </Button>

    <Button
     variant="contained"
     color="error"
     style={{marginTop:10}}
     onClick={()=>onDelete(node.id)}
    >
     Delete Node
    </Button>

   </div>

  </Drawer>
 )
}

"use client"

import { useEffect,useState } from "react"
import GraphCanvas from "../components/GraphCanvas"
import NodeSidebar from "../components/NodeSidebar"
import { loadGraph,saveGraph } from "../utils/storage"
import { v4 as uuid } from "uuid"

export default function Home(){

 const [nodes,setNodes]=useState<any[]>([])
 const [edges,setEdges]=useState<any[]>([])
 const [selectedNode,setSelectedNode]=useState<any>(null)

 useEffect(()=>{

  const {nodes,edges}=loadGraph()

  const flowNodes = nodes.map((n:any,i:number)=>({

   id:n.id,
   position:{x:(i%4)*250,y:Math.floor(i/4)*150},
   data:{label:n.title,note:n.note}

  }))

  const flowEdges = edges.map((e:any)=>({

   id:e.id,
   source:e.source,
   target:e.target,
   label:e.label,
   animated:true

  }))

  setNodes(flowNodes)
  setEdges(flowEdges)

 },[])

 useEffect(()=>{

  saveGraph(nodes,edges)

 },[nodes,edges])

 const handleNodeClick=(_:any,node:any)=>{

  setSelectedNode(node)

 }

 const updateNode=(title:string,note:string)=>{

  setNodes((nds)=>
   nds.map((n)=>
    n.id===selectedNode.id
     ? {...n,data:{label:title,note}}
     :n
   )
  )

  setSelectedNode(null)

 }

 const deleteNode=(id:string)=>{

  setNodes(nodes.filter(n=>n.id!==id))
  setEdges(edges.filter(e=>e.source!==id && e.target!==id))
  setSelectedNode(null)

 }

 const addNode=()=>{

  const newNode={

   id:uuid(),
   position:{x:Math.random()*400,y:Math.random()*400},
   data:{label:"New Topic",note:""}

  }

  setNodes([...nodes,newNode])

 }

 return(

  <div>

   <div style={{padding:10}}>
    <button onClick={addNode}>Add Node</button>
   </div>

   <GraphCanvas
    nodes={nodes}
    edges={edges}
    setEdges={setEdges}
    onNodeClick={handleNodeClick}
   />

   <NodeSidebar
    open={!!selectedNode}
    node={selectedNode}
    onClose={()=>setSelectedNode(null)}
    onSave={updateNode}
    onDelete={deleteNode}
   />

  </div>
 )
}

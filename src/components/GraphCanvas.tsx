"use client"

import ReactFlow,{Controls,Background,addEdge} from "reactflow"
import "reactflow/dist/style.css"

export default function GraphCanvas({nodes,edges,setEdges,onNodeClick}:any){

 const onConnect=(params:any)=>{

  const newEdge={
   ...params,
   id:crypto.randomUUID(),
   label:"relates to",
   animated:true
  }

  setEdges((eds:any)=>addEdge(newEdge,eds))
 }

 const onEdgeClick=(_:any,edge:any)=>{

  setEdges((eds:any)=>eds.filter((e:any)=>e.id!==edge.id))
 }

 return(

  <div style={{height:"90vh"}}>

   <ReactFlow
    nodes={nodes}
    edges={edges}
    onNodeClick={onNodeClick}
    onConnect={onConnect}
    onEdgeClick={onEdgeClick}
    fitView
   >

    <Controls/>
    <Background/>

   </ReactFlow>

  </div>
 )
}

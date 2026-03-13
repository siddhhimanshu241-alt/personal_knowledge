import { seedNodes, seedEdges } from "../data/seedData"

const NODE_KEY = "knowledge_nodes"
const EDGE_KEY = "knowledge_edges"

export function loadGraph(){

 const nodes = localStorage.getItem(NODE_KEY)
 const edges = localStorage.getItem(EDGE_KEY)

 if(!nodes || !edges){

  localStorage.setItem(NODE_KEY, JSON.stringify(seedNodes))
  localStorage.setItem(EDGE_KEY, JSON.stringify(seedEdges))

  return {nodes:seedNodes, edges:seedEdges}
 }

 return {
  nodes: JSON.parse(nodes),
  edges: JSON.parse(edges)
 }
}

export function saveGraph(nodes:any, edges:any){

 localStorage.setItem(NODE_KEY, JSON.stringify(nodes))
 localStorage.setItem(EDGE_KEY, JSON.stringify(edges))

}

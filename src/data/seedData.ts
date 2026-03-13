import { GraphNode, GraphEdge } from "../types/graph"

export const seedNodes: GraphNode[] = [
 { id:"1", title:"React", note:"A JavaScript library for building user interfaces using components." },
 { id:"2", title:"Next.js", note:"React framework with SSR and routing." },
 { id:"3", title:"TypeScript", note:"Typed superset of JavaScript." },
 { id:"4", title:"State Management", note:"Context, Zustand, Redux." },
 { id:"5", title:"Component Design", note:"Reusable UI components." },
 { id:"6", title:"Performance", note:"Memoization, lazy loading." },
 { id:"7", title:"Testing", note:"Unit and integration testing." },
 { id:"8", title:"CSS & Styling", note:"Tailwind, CSS modules." }
]

export const seedEdges: GraphEdge[] = [
 { id:"e1", source:"2", target:"1", label:"built on" },
 { id:"e2", source:"1", target:"3", label:"pairs well with" },
 { id:"e3", source:"1", target:"4", label:"uses" },
 { id:"e4", source:"1", target:"5", label:"guides" },
 { id:"e5", source:"2", target:"6", label:"improves" },
 { id:"e6", source:"1", target:"7", label:"requires" },
 { id:"e7", source:"1", target:"8", label:"styled with" },
 { id:"e8", source:"4", target:"6", label:"impacts" },
 { id:"e9", source:"5", target:"6", label:"impacts" }
]

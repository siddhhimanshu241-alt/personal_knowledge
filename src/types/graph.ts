export type GraphNode = {
  id: string
  title: string
  note?: string
}

export type GraphEdge = {
  id: string
  source: string
  target: string
  label: string
}

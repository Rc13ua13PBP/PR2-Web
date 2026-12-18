export interface Task {
  id: string
  title: string
  done: boolean
  createdAt: number
}

export interface TaskStats {
  total: number
  done: number
  left: number
}

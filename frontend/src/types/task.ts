export type TaskStatus = 'todo' | 'in_progress' | 'done'

export type TaskPriority = 'low' | 'medium' | 'high'

export type Task = {
  id: string
  title: string
  description: string
  status: TaskStatus
  dueDate: string
  priority: TaskPriority
  tag: string
}

export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  todo: 'Запланировано',
  in_progress: 'В работе',
  done: 'Готово',
}

export const TASK_PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий',
}

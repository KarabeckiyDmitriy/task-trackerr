import { Link } from 'react-router'
import {
  TASK_PRIORITY_LABELS,
  TASK_STATUS_LABELS,
  type Task,
} from '../types/task'

type TaskCardProps = {
  task: Task
}

export function TaskCard({ task }: TaskCardProps) {
  return (
    <article className="task-card">
      <h2>
        <Link to={`/tasks/${task.id}`}>{task.title}</Link>
      </h2>
      <div className="badge-row">
        <span className={`badge badge-status-${task.status}`}>
          {TASK_STATUS_LABELS[task.status]}
        </span>
        <span className={`badge badge-priority-${task.priority}`}>
          Приоритет: {TASK_PRIORITY_LABELS[task.priority]}
        </span>
        {task.tag && <span className="badge badge-tag">Тег: {task.tag}</span>}
      </div>
      <p className="task-desc">{task.description || 'Без описания.'}</p>
      <p className="task-meta">Срок: {task.dueDate}</p>
    </article>
  )
}

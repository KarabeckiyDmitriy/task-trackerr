import { Link, useParams } from 'react-router'
import { tasks } from '../data/tasks'
import { TASK_PRIORITY_LABELS, TASK_STATUS_LABELS } from '../types/task'

export function TaskDetailsPage() {
  const { id } = useParams()
  const task = tasks.find((item) => item.id === id)

  if (!task) {
    return (
      <section className="page-card">
        <h1>Задача не найдена</h1>
        <p className="muted">
          Запись с идентификатором «{id ?? ''}» отсутствует в текущем списке.
        </p>
        <div className="actions-row">
          <Link className="btn btn-secondary" to="/tasks">
            К списку задач
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="page-card">
      <h1>{task.title}</h1>

      <div className="details-list">
        <div className="details-row">
          <span className="details-label">Статус</span>
          <span>{TASK_STATUS_LABELS[task.status]}</span>
        </div>
        <div className="details-row">
          <span className="details-label">Приоритет</span>
          <span>{TASK_PRIORITY_LABELS[task.priority]}</span>
        </div>
        <div className="details-row">
          <span className="details-label">Срок</span>
          <span>{task.dueDate}</span>
        </div>
        <div className="details-row">
          <span className="details-label">Тег</span>
          <span>{task.tag || 'Не указан'}</span>
        </div>
        <div className="details-row">
          <span className="details-label">Описание</span>
          <span>{task.description || 'Описание не заполнено.'}</span>
        </div>
      </div>

      <div className="actions-row">
        <Link className="btn btn-secondary" to="/tasks">
          К списку задач
        </Link>
      </div>
    </section>
  )
}

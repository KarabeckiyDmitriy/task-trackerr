import { Link } from 'react-router'
import { TaskCard } from '../components/TaskCard'
import { tasks } from '../data/tasks'

export function TasksPage() {
  return (
    <section>
      <div className="page-header">
        <h1>Мои задачи</h1>
        <Link className="btn" to="/tasks/new">
          Добавить задачу
        </Link>
      </div>

      {tasks.length === 0 ? (
        <div className="empty-state">
          <p>Задач пока нет.</p>
        </div>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </section>
  )
}

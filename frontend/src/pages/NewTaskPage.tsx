import { Link } from 'react-router'

export function NewTaskPage() {
  return (
    <section className="page-card">
      <h1>Создание задачи</h1>
      <p className="muted">
        Форма создания и редактирования задач появится в лабораторной работе 3.
        Сейчас этот маршрут подтверждает работу навигации SPA.
      </p>
      <div className="actions-row">
        <Link className="btn btn-secondary" to="/tasks">
          К списку задач
        </Link>
      </div>
    </section>
  )
}

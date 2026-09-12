import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <section className="page-card">
      <h1>Страница не найдена</h1>
      <p className="muted">
        Запрошенный адрес не совпадает ни с одним маршрутом приложения.
      </p>
      <div className="actions-row">
        <Link className="btn btn-secondary" to="/tasks">
          Перейти к списку задач
        </Link>
      </div>
    </section>
  )
}

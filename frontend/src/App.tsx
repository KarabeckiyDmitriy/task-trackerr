import './App.css'

const appTitle: string = 'Task Tracker'

export default function App() {
  return (
    <main className="app">
      <header className="app-header">
        <h1>{appTitle}</h1>
        <p>Личный список задач со сроками, статусами, приоритетами и тегами.</p>
      </header>

      <section className="app-panel" aria-labelledby="items-title">
        <h2 id="items-title">Мои задачи</h2>
        <p className="muted">
          Здесь появится список ваших задач. Страницы, формы и хранение данных будут
          добавлены на следующих этапах практикума.
        </p>
      </section>
    </main>
  )
}

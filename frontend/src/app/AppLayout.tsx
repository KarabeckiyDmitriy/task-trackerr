import { NavLink, Outlet } from 'react-router'

export function AppLayout() {
  return (
    <div className="app">
      <header className="site-header">
        <div className="header-row">
          <p className="app-title">Task Tracker</p>
          <nav className="site-nav" aria-label="Основная навигация">
            <NavLink to="/tasks" end>
              Задачи
            </NavLink>
            <NavLink to="/tasks/new">Создать</NavLink>
          </nav>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}

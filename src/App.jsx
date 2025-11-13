import { Routes, Route, Link, NavLink } from 'react-router-dom'
import LegacyView from './components/LegacyView.jsx'

export default function App() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">Mi Tienda</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div id="nav" className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><NavLink className="nav-link" to="/">Inicio</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/catalogo">Catálogo</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/login">Login</NavLink></li>
              <li className="nav-item"><NavLink className="nav-link" to="/perfil">Perfil</NavLink></li>
            </ul>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/"         element={<LegacyView file="index.html" />} />
        <Route path="/catalogo" element={<LegacyView file="catalogo.html" />} />
        <Route path="/login"    element={<LegacyView file="login.html" />} />
        <Route path="/perfil"   element={<LegacyView file="perfil.html" />} />
      </Routes>
    </>
  )
}

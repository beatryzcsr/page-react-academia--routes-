import {Link,Route,Routes} from 'react-router-dom'
import Home from './pages/Home/Home'
import Sobre from './pages/Sobre/Sobre'
import Contato from './pages/Contato/Contato'
import Servicos from './pages/Servicos/Servicos'
import Unidades from './pages/Unidades/Unidades'

function App() {
  return (
    <div className= "app-shell"> 
    <header className= "topbar">
      <img src="../public/logo.png" alt="Logo" />
      <h1> Academia Titanium</h1>
      <nav className= "menu">
        <Link to="/">Home</Link>
        <Link to="/Servicos">Servicos</Link>
        <Link to="/Contato">Contato</Link>
        <Link to="/Unidades">Unidades</Link>
        <Link to="/Sobre">Sobre</Link>
      </nav>
      </header>
      
      <main className="content">
        <Routes>
          <Route path="/" element= {<Home />} />
          <Route path="/Sobre" element= {<Sobre />} />
          <Route path="/Contato" element= {<Contato />} />
          <Route path="/Servicos" element= {<Servicos />} />
          <Route path="/Unidades" element= {<Unidades />} />
        </Routes>

        
      </main>

      <footer className="footer">
        <p>© 2026 Academia Titanium</p>
        
      </footer>
      
      </div>
  )
}

export default App
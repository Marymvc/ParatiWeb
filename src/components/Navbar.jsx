import { Link } from 'react-router-dom';
import logo from '../assets/logo-chocolates.png';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* LADO IZQUIERDO: Logo */}
        <Link to="/" className="logo">
          <img src={logo} alt="Chocolates Para Ti" className="logo-img" />
          <h2>Chocolates Para Ti</h2>
        </Link>
        
        {/* LADO DERECHO: Menú */}
        <ul className="nav-menu">
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/productos">Productos</Link></li>
          <li><Link to="/nosotros">Nosotros</Link></li>
          <li><Link to="/contacto">Contacto</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
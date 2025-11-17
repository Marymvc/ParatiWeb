import { useState, useEffect } from 'react';
import { db, productoMesRef } from '../firebase/config';
import { getDocs } from 'firebase/firestore';
import './ProductoDelMes.css';

const ProductoDelMes = () => {
  const [producto, setProducto] = useState(null);

  useEffect(() => {
    const cargarProducto = async () => {
      const querySnapshot = await getDocs(productoMesRef);
      querySnapshot.forEach((doc) => {
        setProducto(doc.data());
      });
    };
    cargarProducto();
  }, []);

  if (!producto) return null;

  return (
    <section className="producto-mes">
      <div className="container">
        <div className="badge-destacado">
          🌟 PRODUCTO DEL MES: {producto.mes?.toUpperCase()}
        </div>
        
        <div className="grid-producto">
          <div className="imagen-producto">
            <img src={producto.imagen} alt={producto.nombre} />
          </div>
          
          <div className="info-producto">
            <h1>{producto.nombre}</h1>
            <p className="descripcion-larga">{producto.descripcion}</p>
            
            <div className="caracteristicas">
              <h3>Características Especiales</h3>
              <p>{producto.caracteristicas}</p>
            </div>

            <div className="ingredientes-lista">
              <h3>Ingredientes Premium</h3>
              <ul>
                {producto.ingredientes?.map((ing, i) => (
                  <li key={i}>✓ {ing}</li>
                ))}
              </ul>
            </div>

            <div className="acciones">
              <span className="precio-destacado">${producto.precio}</span>
              <button className="btn-primario">Agregar al Carrito</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductoDelMes;
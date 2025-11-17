import ScrollVideoClean from '../components/ScrollVideoClean'; // <-- NUEVO

import ProductoDelMes from '../components/ProductoDelMes';

import Ingredientes from '../components/Ingredientes';

import Proceso from '../components/Proceso';

import './Home.css';



const Home = () => {

  return (

    <div className="home">

      <ScrollVideoClean /> {/* <-- USA EL COMPONENTE LIMPIO */}

      <ProductoDelMes />

      <Ingredientes />

      <Proceso />

    </div>

  );

};



export default Home;
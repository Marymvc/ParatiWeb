import './Ingredientes.css';

const Ingredientes = () => {
  const ingredientes = [
    {
      nombre: "Cacao Boliviano 70%",
      descripcion: "Cultivado en los valles de Alto Beni, orgánico y de comercio justo",
      imagen: "https://www.gob.mx/cms/uploads/article/main_image/36873/health-benefits-of-cacao.jpg"
    },
    {
      nombre: "Guayaba Fresca",
      descripcion: "Fruta tropical de los Yungas, seleccionada en punto óptimo de maduración",
      imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvv3SttyNrwVRm2QB6yDfxlgL0s7Ki9a4evVEcFchfCE1ylpLVvra7QA0Tv5JVFEcUeiE&usqp=CAU"
    },
    {
      nombre: "Azúcar Panela",
      descripcion: "Endulzante natural sin refinar, 100% orgánico",
      imagen: "https://thumbs.dreamstime.com/b/panela-en-caramelos-de-az%C3%BAcar-bloque-y-polvo-bloques-ca%C3%B1a-saccharum-officinarum-267258614.jpg"
    },
    {
      nombre: "Mantequilla de Cacao",
      descripcion: "Purificada artesanalmente para textura sedosa",
      imagen: "https://acdn-us.mitiendanube.com/stores/681/529/products/manteca-de-cacao-21-31d6c6bb910417102316586157280407-640-0.jpg"
    }
  ];

  return (
    <section className="ingredientes">
      <h2>Ingredientes 100% Naturales</h2>
      <div className="ingredientes-grid">
        {ingredientes.map((ing, index) => (
          <div className="ingrediente-card" key={index}>
            <img src={ing.imagen} alt={ing.nombre} />
            <h3>{ing.nombre}</h3>
            <p>{ing.descripcion}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Ingredientes;
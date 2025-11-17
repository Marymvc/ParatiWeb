import './Proceso.css';

const Proceso = () => {
  const pasos = [
    {
      numero: 1,
      titulo: "Selección del Cacao",
      descripcion: "Cosecha manual de granos de la más alta calidad en Alto Beni"
    },
    {
      numero: 2,
      titulo: "Tostión Artesanal",
      descripcion: "Tostado lento a 120°C para desarrollar sabores únicos y aromáticos"
    },
    {
      numero: 3,
      titulo: "Incorporación de Guayaba",
      descripcion: "Mezcla de pulpa fresca de guayaba con nuestra pasta de cacao"
    },
    {
      numero: 4,
      titulo: "Molido y Refinado",
      descripcion: "Proceso de 48 horas para lograr textura sedosa de 20 micras"
    },
    {
      numero: 5,
      titulo: "Temperado y Moldeado",
      descripcion: "Dado de forma artesanal en tablas de 100g con acabado perfecto"
    }
  ];

  return (
    <section className="proceso">
      <h2>Proceso de Elaboración</h2>
      <div className="proceso-timeline">
        {pasos.map((paso, index) => (
          <div className="paso" key={index}>
            <div className="paso-numero">{paso.numero}</div>
            <div className="paso-content">
              <h3>{paso.titulo}</h3>
              <p>{paso.descripcion}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Proceso;
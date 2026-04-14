import styles from './Servicos.module.css';
import Card from '../../components/Cards/Card';


const cards = [
  {
    id: 1,
    titulo: "Plano Básico",
    img: "https://images.pexels.com/photos/4971005/pexels-photo-4971005.jpeg",
    content: "Acesso ilimitado à academia durante o horário de funcionamento, acesso a todas as áreas de musculação e cardio, e participação em aulas em grupo.",
  }, 

  {
    id:2,
    titulo: "Plano Premium",
    img: "https://images.pexels.com/photos/14623737/pexels-photo-14623737.jpeg",
    content: "Inclui todos os benefícios do Plano Básico, além de acesso 24 horas, aulas exclusivas, avaliação física mensal e descontos em serviços adicionais.",
  },

  {
    id:3,
    titulo: "Plano Titanium",
    img: "https://images.pexels.com/photos/5037403/pexels-photo-5037403.jpeg",
    content: "Acesso total à academia, aulas ilimitadas, acompanhamento personalizado com um treinador, avaliação física semanal e acesso a eventos exclusivos.",
  }
];


function Servicos() {
  return (

    <section className={`page ${styles.homePage}`}>
      <h2 className={styles.title}>Planos e serviços</h2>

      {/* CARDS */}
      {cards.map((card) => (
        <Card
          key={card.id}
          imagem= {card.img}
          titulo={card.titulo}
          content={card.content}
        />
      ))}
    </section>
  );
}

export default Servicos;
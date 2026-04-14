import styles from './Home.module.css';
import Card from '../../components/Cards/Card';


const cards = [
  {
    id: 1,
    titulo: "EQUIPAMENTOS DE MUSCULAÇÃO",
    img: "https://i.pinimg.com/736x/59/6e/0b/596e0be0a3d3b4862cb50d1a5cb11d04.jpg",
    content: "Desde máquinas de resistência até pesos livres, nossa academia oferece tudo o que você precisa para um treino eficaz e seguro.",
  }, 

  {
    id:2,
    titulo: "EQUIPAMENTOS DE CARDIO",
    img: "https://i.pinimg.com/736x/97/e1/ea/97e1ea4e9ce6ad70effcb669caa4c37d.jpg",
    content: "Esteira, bicicleta ergométrica, elíptico e muito mais. Nossos equipamentos de cardio são projetados para ajudar você a queimar calorias.",
  },

  {
    id:3,
    titulo: "AULAS ESPECIAIS",
    img: "https://i.pinimg.com/1200x/b8/47/87/b847879f8d9b7888b0c5ca29aef758a5.jpg",
    content: "Oferecemos uma variedade de aulas, incluindo yoga, pilates, spinning e muito mais.",
  }
];


function Home() {
  return (
    <section className={`page ${styles.homePage}`}>
      <h2 className={styles.title}>Seja Bem-vindo à Academia Titanium</h2>

      <p>Transforme seu corpo, fortaleça sua mente e alcance o seu melhor todos os dias.</p>
      <p>Seu resultado começa aqui.</p>

      {/* CARDS */}
      {cards.map((card) => (
        <Card
          key={card.id}
          titulo={card.titulo}
          imagem= {card.img}
          content={card.content}
        />
      ))}
    </section>
    
  );
}

export default Home;
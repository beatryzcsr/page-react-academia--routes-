import styles from "./Card.module.css";


function Card({ imagem, titulo,content }) {

    return (
        
    <div className="card-tudo">
        <div className={styles.card}>
            
            <div className="top">
                <div className={styles.titulo}>{titulo}</div>
            </div>

            <div className="bottom">
                <div className={styles.imagem}><img src={imagem} /> </div>
                <div className={styles.content}>{content}</div>
            </div>

        </div>
    </div>
    );
}

export default Card;


import styles from './Sobre.module.css'

function Sobre () {
    return (
        <section className= {`page ${styles.sobrePage}`}>
            <h2 className= {styles.title}>Sobre nós</h2>
            <p className="p1">
                A Academia Titanium busca proporcionar um ambiente acolhedor e motivador para que nossos alunos possam alcançar seus objetivos de saúde e fitness. Nossa equipe de profissionais altamente qualificados está comprometida em oferecer um serviço de excelência, com programas personalizados e acompanhamento individualizado. 
            </p>

            <p className={styles.p2}> Na Academia Titanium, acreditamos que o exercício físico é uma ferramenta poderosa para transformar vidas, e estamos aqui para apoiar cada passo da sua jornada rumo a uma vida mais saudável e ativa.</p>
        </section>
    )
}

export default Sobre
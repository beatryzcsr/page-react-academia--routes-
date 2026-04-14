import styles from './Contato.module.css'

function Contato () {
    return (
        <section className= {`page ${styles.contatoPage}`}>
            <h2 className= {styles.title}>Contato</h2>
            <h4>Email</h4>
            <p> titanium@titanium.com</p>
                <h4>Telefone</h4>
                <p>(11) 99999-9999</p>
                 <h4>Endereço</h4>
                <p> Rua dos Titânio, 123 - São Paulo, SP</p>

                  <div className= {`page ${styles.formPage}`}> 

            <h2 className= {styles.title2}>Envie uma mensagem</h2>

            <form className={styles.form}>
                <label htmlFor="name">Nome:</label>
                <input type="text" id="name" name="name" required />

                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" required />

                <label htmlFor="message">Mensagem:</label>
                <input type="message" id="message" name="message" required />

                <button type="submit">Enviar</button>
            </form>

      
        </div>
        </section>

    

    )
}

export default Contato
import styles from './Unidades.module.css'

function Unidades () {
    return (
        <section className= {`page ${styles.sobrePage}`}>
            <h2 className= {styles.title}>Unidades</h2>

            <div className= {styles.unidadesContainer}>
                <div className={styles.unidade1}>
                    <img src="https://s2-g1.glbimg.com/AmuYuZG9QOdky5jOufbcZA8Kgrw=/0x0:620x412/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2017/A/8/amzWimS6Cws4CkVhLU5Q/fachada.jpg" alt="" />
                    <h3>Unidade Centro</h3>
                    <p>Rua Principal, 123 - Centro</p>
                </div>

                <div className={styles.unidade2}>
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1sJe68SVMgnjzBu0AUFlPGzGBXLklTn628A&s" alt="" />
                    <h3>Unidade Secundária</h3>
                    <p>Rua Secundária, 1321 - Centro</p>
                </div>

                <div className={styles.unidade3}>
                    <img src="https://images.totalpass.com/public/1280x720/czM6Ly90cC1pbWFnZS1hZG1pbi1wcm9kL2d5bXMvaTJwbDZ4a3JxaG92aWM2YTh2NW55aGJ4Y3ZzaW9tMWRncWF4cjd3N2Vnc2Eyamd3d2FoNHB1aHVtbXAy" alt="" />
                    <h3>Unidade Terceira</h3>
                    <p>Rua Terceira, 123 - Centro</p>
                </div>
            </div>

        </section>
    )
}

export default Unidades
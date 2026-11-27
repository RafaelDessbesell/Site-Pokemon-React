
import styles from './Rodape.module.css'

function Rodape(){
    return(
        <header className = {styles.div}>
           
            <div className={styles.ola}>
            <p > Desenvolvido por Rafael Alessandro Dessbesell
                e a amor da vida dele, Lais Elaine Sousa de Lima .
            </p>
            </div>
            <div className={styles.ola}>
            <p>@2026 Nintendo. All rights reserved</p>
            </div>

            
           
        </header>

    );
}

export default Rodape;
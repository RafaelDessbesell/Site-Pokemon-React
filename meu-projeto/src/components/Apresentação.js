 import styles from './Apresentação.module.css'
 
 function Apresentação({name, imagem, alt, classe}){
    return(
        <div>
            <h1 className={styles.nome}>{name}</h1>
            <div className={styles.img}>
                <div className={styles.bolaImagem}>
                    <img className={classe}src={imagem} alt={alt} ></img>
                </div>
            </div>   









            















        </div>
    );
 }

 export default Apresentação;
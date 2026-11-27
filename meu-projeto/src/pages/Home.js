
import pokebola from '../assets/pokebola.png'
import styles from './Home.module.css'
import Apresentação from '../components/Apresentação'



function Home(){
    return(

        <div>
       
        <Apresentação name="Qual será o Pokemon?" imagem={pokebola} alt="pokebola imagem" classe={styles.img}></Apresentação>

        <div className={styles.leitura}>
                <div>
                    <p> Pokémon (contração de Pocket Monsters, ou "Monstros de Bolso") é uma franquia de mídia japonesa criada por Satoshi Tajiri e ilustrada por Ken Sugimori, desenvolvida pela Game Freak e publicada pela Nintendo em conjunto com a Creatures. Lançada originalmente em 27 de fevereiro de 1996 no Japão com os jogos Pokémon Red e Green para Game Boy, tornou-se a franquia de entretenimento mais lucrativa do mundo.</p>
                    <br></br>
                </div>
                <div>
                <div className={styles.titulo}>
                    <h2>Conceito e Universo</h2>
                </div>
        
                    <ul>
                        
                        <li className={styles.lista}>Inspiração: Satoshi Tajiri baseou o conceito em seu hábito de infância de colecionar e estudar insetos, adaptando a ideia para o cabo Game Link do Game Boy, que permitia conectar dois aparelhos para trocar criaturas entre jogadores.</li>
                        <li className={styles.lista}>Mundo e Coexistência: A história se passa em um universo onde humanos e criaturas chamadas Pokémon vivem lado a lado. Enquanto muitos são criados como companheiros domésticos ou auxiliam em atividades cotidianas, outros são treinados por Treinadores Pokémon para competições amistosas.</li>
                        <li className={styles.lista}>Regiões: O mundo é dividido em diferentes regiões inspiradas em locais reais (como partes do Japão, Estados Unidos, França, Reino Unido e Península Ibérica), incluindo Kanto, Johto, Hoenn, Sinnoh, Unova, Kalos, Alola, Galar e Paldea — cada uma com fauna, clima e cultura próprios.</li>
                       
                        
                    </ul>
                </div> 
                
                
                
                
                </div>










        </div>
    );
}

export default Home;
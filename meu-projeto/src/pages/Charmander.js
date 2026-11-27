import Apresentação from "../components/Apresentação";
import imagem from "../assets/charlizard.png"
import styles from './Charmander.module.css'

function Charmander(){
    return(
        <div>
            <div>
            <Apresentação imagem={imagem} name="Eu sou Charmander! :O" alt="Charmander imagem" classe={styles.img} >
                </Apresentação>
            </div> 



             <div className={styles.leitura}>
        <div>
            <p>Charmander (em japonês: ヒトカゲ) é um Pokémon do tipo Fogo introduzido na Geração I (região de Kanto) e um dos três Pokémon iniciais clássicos entregues pelo Professor Carvalho, ao lado de Bulbasaur e Squirtle. Seu nome em inglês vem da junção de char (carbonizar, queimar) com salamander (salamandra).</p>
            <br></br>
        </div>
        <div>
        <div className={styles.titulo}>
            <h2>Identificação e Dados da Pokédex</h2>
        </div>

            <ul>
                <li>Número Nacional: #0007</li>
                <li>Categoria: Pokémon Lagarto</li>
                <li>Tipo: Fogo</li>
                <li>Região de Origem: Kanto (Geração I)</li>
                <li>Altura e Peso: 0,6 m | 8,5 kg</li>
                <li>Proporção de Gênero: 87,5% macho / 12,5% fêmea</li>
                <li>Diferença Visual de Gênero: Não possui diferenças visuais entre macho e fêmea.</li>
                <li>Grupos de Ovo (Egg Groups): Monstro (Monster) e Dragão (Dragon)</li>
                <li>Taxa de Captura (Catch Rate): 45 (padrão dos Pokémon iniciais, difícil de capturar no estado selvagem)</li>
                <li>Fraquezas (2x): Água (Water), Terrestre (Ground) e Pedra (Rock)</li>
                <li>Resistências (0,5x): Fogo, Planta, Gelo, Inseto, Aço e Fada</li>
                
            </ul>
        </div> 
        
        
        
        
        </div>





        </div>
    );
}

export default Charmander;
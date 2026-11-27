

import Apresentação from "../components/Apresentação";
import imagem from '../assets/bulbasaur.png'
import styles from './Bulbasaur.module.css'

function Bulbasaur(){
    return(
        <div>
            <div>
                <Apresentação imagem={imagem} name="Eu sou Bulbasaur. . . >:(" alt="Bulbasaur imagem" classe={styles.img}></Apresentação>
            </div>

            <div className={styles.leitura}>
                    <div>
                        <p>Bulbasaur (em japonês: フシギダネ) é um Pokémon dos tipos Planta e Venenoso introduzido na Geração I (região de Kanto), ocupando a posição #0001 da Pokédex Nacional e sendo um dos três Pokémon iniciais clássicos entregues pelo Professor Carvalho, ao lado de Charmander e Squirtle. Seu nome em inglês vem da junção de bulb (bulbo) com dinosaur (dinossauro), enquanto o nome japonês (Fushigidane) mistura fushigi (misterioso) e tane (semente).</p>
                        <br></br>
                    </div>
                    <div>
                    <div className={styles.titulo}>
                        <h2>Identificação e Dados da Pokédex</h2>
                    </div>
            
                        <ul>
                            <li>Número Nacional: #0001</li>
                            <li>Categoria: Pokémon Semente</li>
                            <li>Tipo: Planta / Venenoso</li>
                            <li>Região de Origem: Kanto (Geração I)</li>
                            <li>Altura e Peso: 0,7 m | 6,9 kg</li>
                            <li>Proporção de Gênero: 87,5% macho / 12,5% fêmea</li>
                            <li>Diferença Visual de Gênero: Não possui diferenças visuais entre macho e fêmea.</li>
                            <li>Grupos de Ovo (Egg Groups): Monstro (Monster) e Planta (Grass)</li>
                            <li>Taxa de Captura (Catch Rate): 45 (padrão dos Pokémon iniciais, difícil de capturar no estado selvagem)</li>
                            <li>Fraquezas (2x): Fogo (Fire), Gelo (Ice), Voador (Flying) e Psíquico (Psychic)</li>
                            <li>Resistências: Planta (0,25x), Água (0,5x), Elétrico (0,5x), Lutador (0,5x) e Fada (0,5x)</li>
                            
                        </ul>
                    </div> 
                    
                    
                    
                    
                    </div>
            
            









        </div>
    );
}

export default Bulbasaur;
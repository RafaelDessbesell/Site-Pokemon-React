
import styles from './Squirtle.module.css'
import imagem from '../assets/squirtle.png'
import Apresentação from '../components/Apresentação';


function Squirtle(){
    return(
       <div>


      


        <div>
            <Apresentação
            imagem={imagem} name="Eu sou Squirtle!! B)" alt="Squirtle imagem" classe={styles.img}
            
            
            ></Apresentação>
          
        </div>

        
           <div className={styles.leitura}>
        <div>
            <p>Squirtle (em japonês: ゼニガメ) é um Pokémon do tipo Água introduzido na Geração I (região de Kanto) e um dos três Pokémon iniciais clássicos entregues pelo Professor Carvalho, ao lado de Bulbasaur e Charmander. Seu nome em inglês vem da junção de squirt (esguicho) com turtle (tartaruga).</p>
            <br></br>
        </div>
        <div>
        <div className={styles.titulo}>
            <h2>Identificação e Dados da Pokédex</h2>
        </div>

            <ul>
                <li>Número Nacional: #0007</li>
                <li>Categoria: Pokémon Tartaruga Pequena</li>
                <li>Tipo: Água</li>
                <li>Região de Origem: Kanto (Geração I)</li>
                <li>Altura e Peso: 0,5 m | 9,0 kg</li>
                <li>Proporção de Gênero: 87,5% macho / 12,5% fêmea</li>
                <li>Diferença Visual de Gênero: Não possui diferenças visuais entre macho e fêmea.</li>
                <li>Grupos de Ovo (Egg Groups): Monstro (Monster) e Água 1 (Water 1)</li>
                <li>Taxa de Captura (Catch Rate): 45 (padrão dos Pokémon iniciais, mais difícil de capturar no estado selvagem)</li>
                <li>Fraquezas (2x): Planta (Grass) e Elétrico (Electric)</li>
                <li>Resistências (0,5x): Água, Fogo, Gelo e Aço</li>
                
            </ul>
        </div> 
        
        
        
        
        </div>


       
         </div>
    );   
}

export default Squirtle;
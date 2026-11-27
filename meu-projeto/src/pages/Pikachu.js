 
import Apresentação from '../components/Apresentação';
import style from './Pikachu.module.css'
import imagem from '../assets/pikachu.png'

 
 
 
 function Pikachu(){
    return(
        <div>



        <div>
            <Apresentação
            imagem={imagem} name="Eu sou Pikachu!!! :)" alt="Pikachu imagem" classe={style.imgcss}
            
            
            ></Apresentação>
          
        </div>

        <div className={style.leitura}>
        <div>
            <p> Pikachu (em japonês: ピカチュウ) é um Pokémon do tipo Elétrico introduzido na Geração I (região de Kanto) e o mascote oficial de toda a franquia Pokémon. Seu nome deriva da junção das onomatopeias japonesas pikapika (faísca ou brilho elétrico) e chūchū (som emitido por ratos).</p>
            <br></br>
        </div>
        <div>
        <div className={style.titulo}>
            <h2>Identificação e Dados da Pokédex</h2>
        </div>

            <ul>
                <li>Número Nacional: #0025</li>
                <li>Categoria: Pokémon Rato</li>
                <li>Tipo: Elétrico</li>
                <li>Região de Origem: Kanto (Geração I)</li>
                <li>Altura e Peso: 0,4 m | 6,0 kg</li>
                <li>Proporção de Gênero: 50% macho / 50% fêmea</li>
                <li>Diferença Visual de Gênero: A fêmea possui uma reentrância na ponta da cauda que lhe dá o formato de coração; o macho tem a ponta da cauda reta.</li>
                <li>Grupos de Ovo (Egg Groups): Campo (Field) e Fada (Fairy)</li>
                <li>Taxa de Captura (Catch Rate): 190 (relativamente fácil de capturar)</li>
                <li>Fraqueza (2x): Terrestre (Ground)</li>
                <li>Resistências (0,5x): Elétrico, Voador e Aço</li>
                
            </ul>
        </div> 
        
        
        
        
        </div>








        </div>
    );
 }

 export default Pikachu;
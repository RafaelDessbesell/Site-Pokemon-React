
import './App.css';
import Rodape from './components/Rodape.js'


import NavBar from './components/NavBar.js'
import PikachuPage from './pages/Pikachu.js'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.js'
import pikachuImg from './assets/pikachu.png'
import SquirtlePage from './pages/Squirtle.js'
import squirtleImg from './assets/squirtle.png'
import CharmanderPage from './pages/Charmander.js'
import BulbasaurPage from './pages/Bulbasaur.js'




function App() {
  return (
    <BrowserRouter>
    
    <div>
    <NavBar></NavBar>
    </div>
    <div>
    

    <main>
      <Routes>
        <Route path="/PikachuPage" element={<PikachuPage imagem={pikachuImg}/>}></Route>
        <Route path='/' element={<Home/>}></Route>
        <Route path="/SquirtlePage" element={<SquirtlePage imagem={squirtleImg}/>}></Route>
        <Route path="/CharmanderPage" element={<CharmanderPage></CharmanderPage>}></Route>
        <Route path="/Bulbasaur" element={<BulbasaurPage></BulbasaurPage>}></Route>
      </Routes>
    </main>
   

      
    
 

      
    
     
     











     <Rodape  ></Rodape>
     </div>
   </BrowserRouter>
  );
}

export default App;

 import styles from './NavBar.module.css'
 import { Link } from 'react-router-dom';
 
 
 function NavBar(){
    return(
        <nav className={styles.bloco}>
            <div>
           
             <Link to="/" className={styles.Link}>Home</Link>
            </div>
            <div>
                 <Link to="/Pikachupage" className={styles.Link}>Pikachu</Link>
           
            </div>
            <div>
                <Link to='/Squirtlepage' className={styles.Link}>Squirtle</Link>
            </div>
            <div>
                <Link to='/CharmanderPage'className={styles.Link}>Charmander</Link>
            </div>
            <div>
                <Link to ='/Bulbasaur'className={styles.Link}>Bulbasaur</Link>
            </div>
        </nav>
    );
 }

 export default NavBar;
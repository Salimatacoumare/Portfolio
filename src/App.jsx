import Navbar from "./Composants/Navbar";
import Accueil from "./Composants/Accueil";
import Propos from "./Composants/Propos";
import Titres from "./Composants/Titres";
import Experiences from "./Composants/Experiences"
import Projets from "./Composants/Projets";
import Footer from "./Composants/Footer";
function App() {
  
 
  return (
    <div>
      <div className="p-5 md:px-[15%]">
        <Navbar />
        <Accueil />
      </div>
      <Propos/>
      <div className="p-5 md:px-[15%]">
        <Experiences/>
        <Projets/>
        <Footer/>
      </div>
  
    </div>
  
    
  )
 
       
  
}

export default App

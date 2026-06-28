import Titres from "./Titres";
import imgProfil from "../assets/images/profil.jpeg";
import { Code2, User, GraduationCap } from "lucide-react";

const SectionApropos = [
  {
    id: 1,
    icon: <User className="w-6 h-6 text-secondary" />,
    titre: "Qui suis-je ?",
    description: "Moi c'est COUMARE Salimata, développeuse passionnée par le monde digital et originaire du Mali. Installée à Rabat, j'allie rigueur technique et curiosité d'esprit pour concevoir des expériences utilisateurs fluides, esthétiques et centrées sur les besoins réels."
  },
  {
    id: 2,
    icon: <Code2 className="w-6 h-6 text-secondary" />,
    titre: "Mes Spécialisations",
    description: "Issue d'un parcours complet en Développement Digital, je maîtrise l'intégration d'interfaces modernes et réactives avec React.js et Tailwind CSS, tout en administrant la logique back-end et les bases de données via des outils comme PHP, Laravel ou Django."
  },
  {
    id: 3,
    icon: <GraduationCap className="w-6 h-6 text-secondary" />,
    titre: "Diplômes & Objectifs",
    description: "Fraîchement diplômée d'une Licence en Ingénierie des Systèmes Informatiques, je suis désormais prête à intégrer vos équipes. Je recherche de nouvelles opportunités professionnelles pour mettre mon dynamisme et mon sens de la conception au service de projets ambitieux."
  }
];

const Propos = () => {
    return(
        <div className="p-10 bg-base-300 mb-10 md:mb-32" id="propos">
            <Titres titre="À propos"/>
            <div className="flex flex-col md:flex-row justify-center items-center gap-8 max-w-6xl mx-auto mt-10">
                
                {/* Section Image : prend une taille équilibrée (1/2 sur grand écran) */}
                <div className="hidden md:block md:w-1/2 flex-justify-center">
                    <img 
                        src={imgProfil} 
                        alt="Profil Salimata" 
                        className="w-full max-w-sm h:[450px] object-cover rounded-2xl shadow-2xl"
                    />
                </div>
                <div className="w-full md:w-1/2 space-y-4">
                    {SectionApropos.map((section) => (
                        <div 
                            key={section.id} 
                            className="flex bg-base-100 p-5 rounded-xl shadow-md gap-4 items-start"
                        >
                            <div className="p-3 bg-base-200 rounded-lg flex-shrink:0 mt-1">
                                {section.icon}
                            </div>
                            <div className="flex flex-col">
                                <h2 className="text-xl font-bold text-accent mb-1">{section.titre}</h2>
                                <p className="text-sm opacity-80 leading-relaxed">{section.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    )
}

export default Propos;
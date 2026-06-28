import { FaLinkedin,FaGithub } from "react-icons/fa";import Titres from "./Titres";
import Educonnect from "../assets/Projets/Educonnect.png";
import Voiture from "../assets/Projets/Voiture.png";
import Baya from "../assets/Projets/Baya.png";
import Emplois from "../assets/Projets/Emplois_Tmps.png";


const listProjets = [
  {
    id: 1,
    titre: "Projet Académique – Plateforme de gestion et de suivi scolaire",
    technos: ["Django", "React.js", "PostgreSQL", "Tailwind"],
    missions: [
  "Développement d'une plateforme web de digitalisation du système éducatif ",
  "Création d'espaces dédiés aux enseignants et aux parents pour le suivi pédagogique."
],
    repoLink: "#",
    image: Educonnect,
  },
  {
    id: 2,
    titre: "Designer UI/UX & Conceptrice(Projet Académique: Projet de Génie Logiciel)",
    technos: ["Figma", "LucidChard"],
    missions: [
  "Création d'un catalogue e-commerce dédié à l'héritage de la femme africaine.",
  "Personnalisation et optimisation du thème Astra pour un design responsive."
],
    repoLink: "https://github.com/Salimatacoumare/Mes_Maquettes_Figma.git",
    image: Voiture,
  },
  {
    id: 3,
    titre: "Création de Catalogue Web – La Magie des Baya (Projet Personnel)",
    technos: ["WordPress", "Thème", "Astra", "MySQL"],
    missions: [
  "Création d'un catalogue e-commerce dédié à l'héritage de la femme africaine.",
  "Personnalisation et optimisation du thème Astra pour un design responsive."
],
    repoLink: "https://github.com/Salimatacoumare/MonSite_WORDPRESS.git",
    image: Baya,
  },
  {
    id: 4,
    titre: "Développeuse Web – Système de Gestion d'Emplois du Temps",
    technos: ["React", "PHP", "MySQL"],
    missions: [
  "Développement d'un système de génération automatique d'emplois du temps.",
  "Réalisation des tests et optimisation des fonctionnalités de l'application."
],
    Link: "#",
    image: Emplois,
  },
];

const Projets = () => {
  return (
    <div className="mt-10" id="projets">
        <Titres titre="Mes Projets"/>
        <div className="grid md:grid-cols-2 gap-4">
            {
                listProjets.map((projet)=>(
                    <div key={projet.id} className="bg-base-300 p-5 h-fit shadow-lg">
                        <img 
                        src={projet.image} 
                        alt={projet.titre} 
                        className="w-full rounded-xl object-cover"
                        />
                        <div>
                            <h1 className="my-2 font-bold">{projet.titre}</h1>
                            <p className="text-sm">{projet.missions}</p>
                        </div>
                        <div className="flex flex-wrap gap-2 my-3">
                            {projet.technos.map((tech, index)=>(
                                <span key={index} className="badge badge-secondary badge-md">{tech}</span>
                            ))}
                        </div>
                        <div className="flex">
                            <a className="btn btn-primary" href={projet.repoLink}>Repository
                                <FaGithub/>
                            </a>
                        </div>
                            
                    </div>
                ))
            }
        </div>
    </div>
  )
}

export default Projets;
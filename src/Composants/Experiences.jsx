import Titres from "./Titres";
import imgHTML from "../assets/techno/html5.jpeg";
import imgCSS from "../assets/techno/css3.jpeg";
import imgPHP from "../assets/techno/php.jpeg";
import imgFigma from "../assets/techno/figma.jpeg";
import imgJavaScript from "../assets/techno/javascript.jpeg";
import imgPython from "../assets/techno/python.jpeg";
import imgReact from "../assets/techno/react.png";
import imgTailwind from "../assets/techno/tailwind.png";

const skills = [
  { id: 1, name: "HTML", image: imgHTML },
  { id: 2, name: "CSS", image: imgCSS },
  { id: 3, name: "PHP", image: imgPHP },
  { id: 4, name: "Figma", image: imgFigma },
  { id: 5, name: "React", image: imgReact },
  { id: 6, name: "JavaScript", image: imgJavaScript },
  { id: 7, name: "Python", image: imgPython },
  { id: 8, name: "Tailwind", image: imgTailwind },
];

import { FaSchoolFlag } from "react-icons/fa6"
import { IoCarSportOutline } from "react-icons/io5";
import { GiKaleidoscopePearls } from "react-icons/gi";
import { HiCalendarDays } from "react-icons/hi2";



const listeExperiences = [
  {
    id: 1,
    poste: "Projet Académique – Plateforme de gestion et de suivi scolaire",
    entreprise: "SUPMTI",
    lieu: "Rabat, Maroc",
    periode: "Avril 2026 – Juin 2026",
    icon: <FaSchoolFlag className="w-10 h-10 " />,
    missions: [
      "Conception et développement d’une application web dédiée à la digitalisation du système éducatif.",
      "Mise en place d’un espace enseignant pour la publication des corrigés, notes et observations.",
      "Développement d’un module offrant aux parents un accès au suivi des performances de leurs enfants.",
      "Conception et implémentation de l’API backend avec Django et des interfaces dynamiques avec React.js."
    ]
  },
  {
    id: 2,
    poste: "Designer UI/UX & Conceptrice(Projet Académique: Projet de Génie Logiciel)",
    entreprise: "SUPMTI",
    lieu: "Rabat, Maroc",
    periode: "2025 - 2026",
    icon: <IoCarSportOutline className="w-10 h-10 " />,
    missions: [
      "Analyse des besoins et modélisation des spécifications pour un système de gestion de location de voitures.",
      "Conception et réalisation complète des maquettes et prototypes d'interfaces utilisateurs sur Figma.",
      "Application des règles d'ergonomie et de design d'interaction pour l'espace client et l'administration."
    ]
  },
  {
    id: 3,
    poste: "Création de Catalogue Web – La Magie des Baya (Projet Personnel)",
    entreprise: "Projet Personnel",
    lieu: "Rabat, Maroc",
    periode: "Milieu scolaire",
    icon: <GiKaleidoscopePearls className="w-10 h-10 " />,
    missions: [
      "Création et personnalisation complète d'un catalogue de produits dédié à l'héritage de la femme africaine.",
      "Intégration, configuration et optimisation du thème Astra pour assurer un rendu visuel élégant et responsive.",
    ]
  },
  {
    id: 4,
    poste: "Développeuse Web – Système de Gestion d'Emplois du Temps (Stage)",
    entreprise: "L'entreprise Chartika",
    lieu: "Al Hoceima, Maroc",
    periode: "2024",
    icon: <HiCalendarDays className="w-10 h-10 " />,
    missions: [
      "Conception et développement d'un système de génération automatique d'emplois du temps.",
      "Réalisation des tests techniques et ajustements sur l'application."
    ]
  },
];

const Experiences = () => {
  return (
    <div id="experience">
        <Titres titre="Mes Expériences"/>
        <div className="flex flex-col-reverse md:flex-row">
            <div className="flex flex-wrap gap-4 justify-center items-center md:w-1/3">
                {skills.map((skill) => (
                    <div key={skill.id} className="flex justify-center items-center flex-col">
                        <div className="w-24 h-24 p-2 border-2 rounded-full">
                            <img src={skill.image} alt={skill.name} className="w-full h-full object-cover rounded-full" />
                        </div>
                        <span className="mt-2 text-sm">{skill.name}</span>
                    </div>
                ))}
            </div>

            <div className="md:ml-4 flex flex-col space-y-4 md:w-2/3">
                {listeExperiences.map((experience) => (
                    <div 
                        key={experience.id}
                        className="flex bg-base-200 p-5 rounded-xl shadow-lg gap-4"
                    >
                        <div className="flex items-start mt-1 shrink-0">
                            {experience.icon}
                        </div>
                        <div className="flex flex-col w-full">
                            <h1 className="text-xl  font-bold">
                                {experience.poste} , {experience.entreprise}
                            </h1>
                            <div className="text-sm opacity-70 mt-1">
                                <span>{experience.periode}, {experience.lieu}</span>
                            </div>
                            <ul className="list-disc ml-5 mt-3 space-y-1 text-sm">
                                {experience.missions.map((miss, index) => (
                                    <li key={index}>{miss}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default Experiences;
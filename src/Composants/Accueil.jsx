import React from "react";
import { Mail } from "lucide-react";
import imgProfil from "../assets/images/profil.jpeg";
const Accueil = () => {
    return (
        <div className="flex flex-col-reverse
         items-center 
         md:flex-row 
         justify-center
         md:my-30 my-5" id="accueil">

            <div className="flex flex-col">
                <h1 className="text-5xl 
            md:text-6xl 
            font-bold 
            text-center 
            md:text-left">Bienvenue sur mon portfolio
            <span className="text-primary"> SalimaDev</span>
            </h1>
            <p className="my-4 text-md
            text-center
            md:text-left">
                Je suis une développeuse Full-Stack passionnée <br /> par la création d'applications web innovantes.
            </p>
            <a href="mailto:salimatacoumare10@gmail.com" className="btn  md:w-fit">
                <Mail className="w-6 h-6" />
                Contactez-moi
            </a>

            </div>
            <div>
                <img src={imgProfil} alt="" className="w-100 h-100 
                shadow-xl 
                object-cover 
                border-3 
                border-primary
                rounded-full
                "
                /* style={{
                    borderRadius: "50% 50% 70% 30% / 28% 66% 34% 72%  ",
                    width : 400,
                    height :400,
                }}  */
                />
                
            </div>

            
        </div>

    )
}

 



export default Accueil
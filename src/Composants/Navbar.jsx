import React from "react";
import {Flower } from "lucide-react";

const Navbar = () => {
   return( <div className="flex items-center justify-between p-4">
        <a href="#" className="flex items-center
         font-bold text-3xl">
            <Flower className="mr-2 Flower: h-10 w-10"/>
            <span >Salima</span>
            <span className="text-primary">DEV</span>
        </a>
        <ul className="hidden md:flex space-x-3 font-bold texte-base">
            <li><a href="#accueil" className="btn btn-sm btn-ghost">Accueil</a></li>
            <li><a href="#propos" className="btn btn-sm btn-ghost">À propos</a></li>
            <li><a href="#experience" className="btn btn-sm btn-ghost">Experiences</a></li>
            <li><a href="#projets" className="btn btn-sm btn-ghost">Mes Projets</a></li>

        </ul>
    </div>)
    }








export default Navbar;
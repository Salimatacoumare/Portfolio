import React from 'react'
import { Flower } from "lucide-react"; 
import { FaLinkedin, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <div className='flex justify-center items-center w-full mt-10'>
      <footer className="footer footer-center p-10 bg-base-200 text-base-content">
        
        <aside className='flex flex-col items-center justify-center text-center gap-2'>
          <Flower className="h-30 w-30 "/>
          <p className="font-bold text-lg">
            Salima<span className="text-primary">DEV</span>
          </p>
          <p>Droit d'auteur © {new Date().getFullYear()} Tous droits réservés</p>

         
          <div className="flex gap-6 justify-center items-center mt-2">
            
            <a 
              href="https://www.linkedin.com/in/salimata-coumare-4659b73b5" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-primary transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="h-6 w-6" />
            </a>

            <a 
              href="https://github.com/Salimatacoumare" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-accent transition-colors duration-200"
              aria-label="GitHub"
            >
              <FaGithub className="h-6 w-6" />
            </a>

          </div>
        </aside>

      </footer>
    </div>
  )
}

export default Footer
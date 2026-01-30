import React from 'react';
import { PHONE_NUMBER, ADDRESS, GOOGLE_MAPS_URL } from '../constants';
import { Phone, MapPin, Facebook, Instagram, Clock } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-stone-950 border-t border-stone-900 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-4xl font-serif font-bold text-white mb-8">
              Rendez-nous <span className="text-orange-500">visite</span>
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-stone-900 rounded-lg text-orange-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">Adresse</h4>
                  <p className="text-stone-400">{ADDRESS}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-stone-900 rounded-lg text-orange-500">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">Téléphone</h4>
                  <a href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`} className="text-stone-400 hover:text-white transition-colors">
                    {PHONE_NUMBER}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-stone-900 rounded-lg text-orange-500">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">Horaires</h4>
                  <p className="text-stone-400">Ouvert tous les jours</p>
                  <p className="text-stone-400">11h00 - 02h00</p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex gap-4">
               <a href="#" className="w-12 h-12 bg-stone-900 rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-colors">
                  <Facebook size={20} />
               </a>
               <a href="#" className="w-12 h-12 bg-stone-900 rounded-full flex items-center justify-center text-white hover:bg-pink-600 transition-colors">
                  <Instagram size={20} />
               </a>
            </div>
          </div>

          {/* Map */}
          <div className="h-96 rounded-2xl overflow-hidden border border-stone-800 relative group">
             <iframe 
               src={GOOGLE_MAPS_URL} 
               width="100%" 
               height="100%" 
               style={{ border: 0 }} 
               allowFullScreen 
               loading="lazy" 
               className="grayscale group-hover:grayscale-0 transition-all duration-500"
               title="Map Zo Resto"
             ></iframe>
             <div className="absolute inset-0 pointer-events-none border-4 border-stone-800/20 rounded-2xl"></div>
          </div>
        </div>

        <div className="border-t border-stone-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-stone-600 text-sm">
            © {new Date().getFullYear()} Zo Resto. Tous droits réservés.
          </p>
          <div className="flex gap-6 text-sm text-stone-600">
             <span className="hover:text-stone-400 cursor-pointer">Mentions Légales</span>
             <span className="hover:text-stone-400 cursor-pointer">Confidentialité</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
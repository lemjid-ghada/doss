import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1a5f3f] text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4">Benna Tounsiya</h3>
            <p className="text-gray-200 mb-4">
              Découvrez les saveurs authentiques tunisiennes avec notre menu soigneusement sélectionné, 
              mettant en avant les ingrédients frais et les saveurs authentiques.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Nous Contacter</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <MapPin size={18} className="mr-3 flex-shrink-0" />
                <span className="text-gray-200">
                  Tunis, Medina - Centre-ville
                </span>
              </div>
              <div className="flex items-center">
                <Phone size={18} className="mr-3 flex-shrink-0" />
                <span className="text-gray-200">+216 71 123 456</span>
              </div>
              <div className="flex items-center">
                <Mail size={18} className="mr-3 flex-shrink-0" />
                <span className="text-gray-200">contact@bennatounsiya.tn</span>
              </div>
            </div>
          </div>

          {/* Hours & Social */}
          <div>
            <h3 className="text-xl font-bold mb-4">Horaires</h3>
            <div className="text-gray-200 mb-4">
              <p>Lun-Jeu: 12h-15h, 19h-22h</p>
              <p>Ven-Sam: 12h-15h, 19h-23h</p>
              <p>Dimanche: 12h-15h, 19h-22h</p>
            </div>
            <div className="flex space-x-4">
              <a
                href="#"
                className="hover:text-[#a8d5ba] transition-colors duration-200"
              >
                <Facebook size={24} />
              </a>
              <a
                href="#"
                className="hover:text-[#a8d5ba] transition-colors duration-200"
              >
                <Instagram size={24} />
              </a>
              <a
                href="#"
                className="hover:text-[#a8d5ba] transition-colors duration-200"
              >
                <Twitter size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-6 text-center text-gray-200">
          <p>&copy; 2026 Benna Tounsiya. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

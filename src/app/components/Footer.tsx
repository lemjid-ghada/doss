import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#2d5016] text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4">Savoria</h3>
            <p className="text-gray-200 mb-4">
              Experience the finest dining with our carefully curated menu,
              featuring fresh ingredients and authentic flavors.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <MapPin size={18} className="mr-3 flex-shrink-0" />
                <span className="text-gray-200">
                  123 Gourmet Street, Food City, FC 12345
                </span>
              </div>
              <div className="flex items-center">
                <Phone size={18} className="mr-3 flex-shrink-0" />
                <span className="text-gray-200">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <Mail size={18} className="mr-3 flex-shrink-0" />
                <span className="text-gray-200">info@savoria.com</span>
              </div>
            </div>
          </div>

          {/* Hours & Social */}
          <div>
            <h3 className="text-xl font-bold mb-4">Hours</h3>
            <div className="text-gray-200 mb-4">
              <p>Monday - Thursday: 11:00 AM - 10:00 PM</p>
              <p>Friday - Saturday: 11:00 AM - 11:00 PM</p>
              <p>Sunday: 12:00 PM - 9:00 PM</p>
            </div>
            <div className="flex space-x-4">
              <a
                href="#"
                className="hover:text-[#f5e6d3] transition-colors duration-200"
              >
                <Facebook size={24} />
              </a>
              <a
                href="#"
                className="hover:text-[#f5e6d3] transition-colors duration-200"
              >
                <Instagram size={24} />
              </a>
              <a
                href="#"
                className="hover:text-[#f5e6d3] transition-colors duration-200"
              >
                <Twitter size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-6 text-center text-gray-200">
          <p>&copy; 2026 Savoria. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

import { MapPin, Phone, Mail, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-emerald-900 to-emerald-950 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="w-8 h-8 text-gold-300" />
              <div>
                <h3 className="font-bold text-lg">Masjith-E-Bina</h3>
                <p className="text-xs text-emerald-300">مسجد البناء</p>
              </div>
            </div>
            <p className="text-sm text-emerald-200 leading-relaxed">
              Building a House of Allah for the Ummah
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-gold-300">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-gold-300 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/why-masjid" className="hover:text-gold-300 transition-colors">
                  Why Masjid
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-gold-300 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/literature" className="hover:text-gold-300 transition-colors">
                  Literature
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-gold-300">Community</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/community" className="hover:text-gold-300 transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/donate" className="hover:text-gold-300 transition-colors">
                  Donate
                </Link>
              </li>
              <li>
                <a href="#volunteer" className="hover:text-gold-300 transition-colors">
                  Volunteer
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-gold-300">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0 text-gold-300" />
                <span className="text-emerald-200">
                  123 Islamic Way
                  <br />
                  Your City, State 12345
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0 text-gold-300" />
                <span className="text-emerald-200">(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0 text-gold-300" />
                <span className="text-emerald-200">info@masjithebina.org</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-emerald-800 mt-8 pt-8 text-center">
          <p className="text-sm text-emerald-300 mb-2">
            "Whoever builds a mosque for Allah, Allah will build for him a house in Jannah"
          </p>
          <p className="text-xs text-emerald-400">
            Hadith - Sahih al-Bukhari 450, Sahih Muslim 533
          </p>
          <p className="text-xs text-emerald-500 mt-4">
            © 2024 Masjith-E-Bina. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

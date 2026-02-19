import { Link } from 'react-router-dom';
import { FaWhatsapp, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

function Footer() {
  const whatsappLink = import.meta.env.VITE_WHATSAPP_LINK || 'https://wa.me/919121604063';

  return (
    <footer className="bg-dark text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4">
              Persona<span className="text-primary-light">3D</span>
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Premium personalized 3D printed mobile cases with your name. Made with precision for a perfect fit.
            </p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors"
            >
              <FaWhatsapp />
              Chat with us
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/checkout" className="hover:text-white transition-colors">Order Now</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/refund-policy" className="hover:text-white transition-colors">Refund Policy</Link></li>
              <li><Link to="/shipping-policy" className="hover:text-white transition-colors">Shipping Policy</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <FaMapMarkerAlt className="mt-1 text-primary-light flex-shrink-0" />
                <span>HSR Layout, Bangalore, Karnataka, India</span>
              </li>
              <li className="flex items-center gap-2">
                <FaPhone className="text-primary-light flex-shrink-0" />
                <a href="tel:+919121604063" className="hover:text-white transition-colors">+91 91216 04063</a>
              </li>
              <li className="flex items-center gap-2">
                <FaEnvelope className="text-primary-light flex-shrink-0" />
                <span>orders@persona3d.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Persona3D. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

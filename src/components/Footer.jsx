export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-gray-300 py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold text-white">GrowthTroops</h3>
            <p className="mt-2 text-sm">
              Helping companies scale with the right talent.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-white mb-3">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="hover:text-white">Home</a>
              </li>
              <li>
                <a href="#roles" className="hover:text-white">Jobs</a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white">Why Us</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white">FAQ</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-3">Contact</h4>
            <p>Email: info@growthtroops.com</p>
            <p>Phone: +91 98765 43210</p>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} GrowthTroops. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

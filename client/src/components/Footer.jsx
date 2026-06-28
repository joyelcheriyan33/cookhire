export default function Footer() {
  return (
    <footer className="bg-[#184D47] text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-4 gap-12">

          {/* Logo */}

          <div>

            <h2
              className="text-5xl"
              style={{ fontFamily: "DM Serif Display" }}
            >
              <span className="text-white">Cook</span>
              <span className="text-[#F58220]">Hire</span>
            </h2>

            <p className="mt-6 text-gray-300 leading-8">
              Trusted cooks for every home & event.
            </p>

          </div>

          {/* Company */}

          <div>

            <h3 className="font-bold uppercase tracking-wide mb-8">
              COMPANY
            </h3>

            <ul className="space-y-5 text-gray-300">

              <li className="hover:text-white cursor-pointer">
                About Us
              </li>

              <li className="hover:text-white cursor-pointer">
                How it Works
              </li>

              <li className="hover:text-white cursor-pointer">
                Contact
              </li>

            </ul>

          </div>

          {/* Service */}

          <div>

            <h3 className="font-bold uppercase tracking-wide mb-8">
              SERVICE
            </h3>

            <ul className="space-y-5 text-gray-300">

              <li>Home Cooking</li>

              <li>Part-Time Cook</li>

              <li>Full-Time Cook</li>

              <li>Event Cook</li>

            </ul>

          </div>

          {/* Legal */}

          <div>

            <h3 className="font-bold uppercase tracking-wide mb-8">
              LEGAL
            </h3>

            <ul className="space-y-5 text-gray-300">

              <li>Privacy Policy</li>

              <li>Terms of Service</li>

            </ul>

          </div>

        </div>

      </div>

      {/* Divider */}

      <div className="border-t border-[#35665F]"></div>

      {/* Bottom */}

      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center text-gray-300 text-sm">

        <p>
          © 2026 CookHire. All rights reserved.
        </p>

        <p className="mt-3 md:mt-0">
          Made with ❤️ Geekstack
        </p>

      </div>

    </footer>
  );
}
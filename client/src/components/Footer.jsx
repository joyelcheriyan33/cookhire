import { Phone, Mail, MapPin } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-black text-white">

      <div className="max-w-[1500px] mx-auto px-5 sm:px-8 py-14 md:py-16 lg:py-20">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">

          {/* Logo */}

          <div className="text-center lg:text-left">

            <h2
              className="text-4xl lg:text-5xl"
              style={{ fontFamily: "DM Serif Display" }}
            >
              <span className="text-white">Cook</span>
              <span className="text-[#F7941D]">Hire</span>
            </h2>

            <p className="mt-5 text-[#C8D8D2] leading-7 text-sm sm:text-base">
              Chennai's trusted platform connecting families with
              professional home cooks for daily meals, special
              occasions and long-term cooking assistance.
            </p>

            <div className="flex justify-center lg:justify-start gap-4 mt-7">

              <a
                href="#"
                className="w-10 h-10 rounded-full border border-[#3A3A3A] flex items-center justify-center hover:bg-[#F7941D] transition"
              >
                <FaFacebookF size={16} />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full border border-[#3A3A3A] flex items-center justify-center hover:bg-[#F7941D] transition"
              >
                <FaInstagram size={16} />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full border border-[#3A3A3A] flex items-center justify-center hover:bg-[#F7941D] transition"
              >
                <FaLinkedinIn size={16} />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full border border-[#3A3A3A] flex items-center justify-center hover:bg-[#F7941D] transition"
              >
                <FaXTwitter size={16} />
              </a>

            </div>

          </div>

          {/* Families */}

          <div className="text-center lg:text-left">

            <h3 className="text-xl font-semibold mb-6">
              For Families
            </h3>

            <ul className="space-y-4 text-[#C8D8D2]">

              <li className="hover:text-[#F7941D] cursor-pointer">
                Hire a Cook
              </li>

              <li className="hover:text-[#F7941D] cursor-pointer">
                Browse Cuisines
              </li>

              <li className="hover:text-[#F7941D] cursor-pointer">
                Pricing
              </li>

              <li className="hover:text-[#F7941D] cursor-pointer">
                FAQs
              </li>

            </ul>

          </div>

          {/* Cooks */}

          <div className="text-center lg:text-left">

            <h3 className="text-xl font-semibold mb-6">
              For Cooks
            </h3>

            <ul className="space-y-4 text-[#C8D8D2]">

              <li className="hover:text-[#F7941D] cursor-pointer">
                Become a Cook
              </li>

              <li className="hover:text-[#F7941D] cursor-pointer">
                Verification Process
              </li>

              <li className="hover:text-[#F7941D] cursor-pointer">
                Community
              </li>

              <li className="hover:text-[#F7941D] cursor-pointer">
                Support
              </li>

            </ul>

          </div>

          {/* Contact */}

          <div className="text-center lg:text-left">

            <h3 className="text-xl font-semibold mb-6">
              Contact
            </h3>

            <div className="space-y-4 text-[#C8D8D2]">

              <div className="flex justify-center lg:justify-start items-center gap-3">

                <Phone size={18} />

                <span>+91 98765 43210</span>

              </div>

              <div className="flex justify-center lg:justify-start items-center gap-3">

                <Mail size={18} />

                <span>hello@cookhire.in</span>

              </div>

              <div className="flex justify-center lg:justify-start items-start gap-3">

                <MapPin size={18} className="mt-1" />

                <span>
                  T. Nagar,
                  <br />
                  Chennai, Tamil Nadu
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className="border-t border-[#2B2B2B]">

        <div className="max-w-[1500px] mx-auto px-5 sm:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-[#C8D8D2] text-sm text-center">
            © 2026 CookHire. All Rights Reserved.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-sm text-[#D8E5E0]">

            <span className="hover:text-[#F7941D] cursor-pointer text-center">
              Privacy Policy
            </span>

            <span className="hover:text-[#F7941D] cursor-pointer text-center">
              Terms & Conditions
            </span>

          </div>

        </div>

      </div>

    </footer>
  );
}
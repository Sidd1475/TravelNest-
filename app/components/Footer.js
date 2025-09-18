import React from "react";
import { TwitterIcon, InstagramIcon, FacebookIcon, MailIcon, PhoneIcon, MapPinIcon } from "./Icons";

const Footer = () => {
  return (
    <footer className="border-t border-zinc-800 bg-[#1f232b] text-zinc-100">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="text-2xl font-extrabold text-orange-400">TravelNest</div>
            <p className="mt-3 max-w-xs text-sm text-zinc-300">
              Creating unforgettable travel experiences around the world with personalized service and attention to detail.
            </p>
          </div>
          <div>
            <h4 className="text-base font-semibold">Quick Links</h4>
            <ul className="mt-4 space-y-2 text-sm text-zinc-300">
              <li><a href="#" className="hover:text-white">Home</a></li>
              <li><a href="#destinations" className="hover:text-white">Destinations</a></li>
              <li><a href="#packages" className="hover:text-white">Packages</a></li>
              <li><a href="#" className="hover:text-white">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-base font-semibold">Contact Info</h4>
            <ul className="mt-4 space-y-3 text-sm text-zinc-300">
              <li className="flex items-center gap-2"><MailIcon className="h-4 w-4 text-zinc-400" /> info@travelnest.com</li>
              <li className="flex items-center gap-2"><PhoneIcon className="h-4 w-4 text-zinc-400" /> +1 (555) 123-4567</li>
              <li className="flex items-center gap-2"><MapPinIcon className="h-4 w-4 text-zinc-400" /> 123 Travel Street, Adventure City</li>
            </ul>
          </div>
          <div>
            <h4 className="text-base font-semibold">Follow Us</h4>
            <div className="mt-4 flex items-center gap-4 text-zinc-300">
              <a href="#" aria-label="Facebook" className="hover:text-white"><FacebookIcon className="h-5 w-5" /></a>
              <a href="#" aria-label="Twitter" className="hover:text-white"><TwitterIcon className="h-5 w-5" /></a>
              <a href="#" aria-label="Instagram" className="hover:text-white"><InstagramIcon className="h-5 w-5" /></a>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-zinc-800 pt-6 text-sm text-zinc-400">
          © {new Date().getFullYear()} TravelNest. All rights reserved. | Crafted with ❤ for travelers worldwide.
        </div>
      </div>
    </footer>
  );
};

export default Footer;



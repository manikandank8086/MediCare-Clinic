import Link from "next/link";
import { HeartPulse, Mail, Phone, MapPin, Clock } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      {/* Upper Footer section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Column 1: Brand & Intro */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-blue-600 p-2 rounded-xl text-white shadow-md">
                <HeartPulse className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xl font-bold text-white tracking-wide">
                  MediCare
                </span>
                <span className="text-xs block text-emerald-400 font-semibold tracking-wider -mt-1 uppercase">
                  Clinic & Lab
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Providing modern, compassionate, and high-performance medical care. Our board-certified specialists utilize state-of-the-art diagnostic equipment to ensure your family's health and wellness are in the best hands.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-slate-800 hover:bg-blue-600 hover:text-white rounded-lg transition-colors duration-300 flex items-center justify-center" aria-label="Facebook">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z"/>
                </svg>
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-pink-600 hover:text-white rounded-lg transition-colors duration-300 flex items-center justify-center" aria-label="Instagram">
                <svg className="h-4 w-4 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-blue-400 hover:text-white rounded-lg transition-colors duration-300 flex items-center justify-center" aria-label="Twitter">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-blue-700 hover:text-white rounded-lg transition-colors duration-300 flex items-center justify-center" aria-label="LinkedIn">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-base mb-6 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-blue-500 pb-2">
              Quick Links
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li>
                <Link href="/" className="hover:text-blue-400 transition-colors duration-200 flex items-center">
                  <span className="mr-2">›</span> Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-blue-400 transition-colors duration-200 flex items-center">
                  <span className="mr-2">›</span> About Clinic
                </Link>
              </li>
              <li>
                <Link href="/doctors" className="hover:text-blue-400 transition-colors duration-200 flex items-center">
                  <span className="mr-2">›</span> Our Doctors
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-blue-400 transition-colors duration-200 flex items-center">
                  <span className="mr-2">›</span> Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-400 transition-colors duration-200 flex items-center">
                  <span className="mr-2">›</span> Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h3 className="text-white font-semibold text-base mb-6 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-blue-500 pb-2">
              Our Services
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li>
                <Link href="/services" className="hover:text-blue-400 transition-colors duration-200 flex items-center">
                  <span className="mr-2">›</span> General Medicine
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-blue-400 transition-colors duration-200 flex items-center">
                  <span className="mr-2">›</span> Pediatrics
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-blue-400 transition-colors duration-200 flex items-center">
                  <span className="mr-2">›</span> Dental & Oral Care
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-blue-400 transition-colors duration-200 flex items-center">
                  <span className="mr-2">›</span> Cardiology
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-blue-400 transition-colors duration-200 flex items-center">
                  <span className="mr-2">›</span> Dermatology & Skin
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Hours */}
          <div>
            <h3 className="text-white font-semibold text-base mb-6 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-blue-500 pb-2">
              Get In Touch
            </h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                <span>
                  123 Health Wellness Way, Suite 100,
                  <br />
                  Connaught Place, New Delhi, 110001
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-blue-500 shrink-0" />
                <a href="tel:+919876543210" className="hover:text-white transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-blue-500 shrink-0" />
                <a href="mailto:info@medicareclinic.com" className="hover:text-white transition-colors">
                  info@medicareclinic.com
                </a>
              </li>
              <li className="flex items-start space-x-3 pt-2 border-t border-slate-800">
                <Clock className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-white font-medium text-xs">Clinic Hours:</span>
                  <span className="block text-xs text-slate-400">Mon - Sat: 08:00 AM - 08:00 PM</span>
                  <span className="block text-xs text-slate-500">Sunday: Emergency On-Call Only</span>
                </div>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Footer Section */}
      <div className="bg-slate-950 py-6 border-t border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs text-slate-500">
          <p>
            &copy; {currentYear} MediCare Clinic & Lab. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="hover:underline hover:text-slate-400">Privacy Policy</a>
            <a href="#" className="hover:underline hover:text-slate-400">Terms of Service</a>
            <a href="#" className="hover:underline hover:text-slate-400">Disclaimer</a>
          </div>
          <p className="text-slate-600">
            Designed for excellence, reliability, & performance.
          </p>
        </div>
      </div>
    </footer>
  );
}

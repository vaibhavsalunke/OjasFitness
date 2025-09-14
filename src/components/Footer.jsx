import React from "react";
import { Dumbbell } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Facilities", href: "#facilities" },
    { name: "Gallery", href: "#gallery" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  const services = [
    "Personal Training",
    "Group Classes",
    "Nutrition Counseling",
    "Wellness Programs",
  ];

  return (
    <footer className="bg-gray-800 border-t border-gray-700 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Dumbbell className="w-8 h-8 text-red-500" />
              <span className="text-2xl font-bold">Ojas Fitness</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Your ultimate destination for fitness and wellness. Transform your
              body, mind, and lifestyle with our world-class facilities and
              expert guidance.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2">
              {quickLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <div className="space-y-2">
              {services.map((service, index) => (
                <p key={index} className="text-gray-400">
                  {service}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 ojas fitness. All rights reserved. Built with passion for
            fitness.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

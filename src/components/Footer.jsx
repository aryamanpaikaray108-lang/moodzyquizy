import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  TwitterIcon,
  XIcon,
} from "lucide-react";
import { toast } from "@/components/ui/use-toast";
import { TelegramIcon } from "@/components/icons/TelegramIcon";

const Footer = () => {
  const handleSocialClick = (platform) => {
    const links = {
      twitter: "https://x.com/supportmoodzy?t=bIJsVyRgrDcF3oRXb8pkLQ&s=09",
      instagram:
        "https://www.instagram.com/moodzyquizy/profilecard/?igsh=MTlodmo4OHh6MDI0ZQ%3D%3D",
      telegram: "https://t.me/+plUL8EFIaoFjZjdl",
    };

    const url = links[platform.toLowerCase()];
    if (url) {
      window.open(url, "_blank");
    } else {
      toast({
        title: `🚧 ${platform} link isn't implemented yet.`,
        duration: 3000,
      });
    }
  };
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Terms of Service", path: "#" },
    { name: "Privacy Policy", path: "#" },
    { name: "Contact", path: "/contact" },
  ];

  const socialLinks = [
    { icon: Instagram, name: "Instagram", color: "hover:text-pink-400" },
    { icon: TelegramIcon, name: "Telegram", color: "hover:text-sky-400" },
    { icon: TwitterIcon, name: "twitter", color: "hover:text-blue-500" },
  ];

  return (
    <footer className="relative bg-[#0A0A1A] border-t border-white/10 mt-20 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Us */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <span className="text-xl font-bold text-[#00BFFF] neon-text-blue">
              Contact Us
            </span>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Mail size={20} className="text-[#00BFFF] mt-1" />
                <span className="text-gray-300">moodzyquizy@gmail.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <Phone size={20} className="text-[#00BFFF] mt-1" />
                <span className="text-gray-300">+91 8080 765489</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={20} className="text-[#00BFFF] mt-1" />
                <span className="text-gray-300">
                  Kolkata, West Bengal, India
                </span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="space-y-6"
          >
            <span className="text-xl font-bold text-[#9D00FF] neon-text-purple">
              Quick Links
            </span>
            <div className="grid grid-cols-2 gap-y-3">
              {quickLinks.map((link, index) => (
                <Link
                  key={index}
                  to={link.path}
                  className="text-gray-300 hover:text-[#00BFFF] transition-colors duration-300"
                  onClick={() => {
                    // if (link.path === "#") {
                    //   toast({
                    //     title: `🚧 This page isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀`,
                    //     duration: 3000,
                    //   });
                    // }
                    if (link.name == "Terms of Service") {
                      window.open(
                        "https://doc-hosting.flycricket.io/moodzy-quizzy-term/e85db4ff-6d96-4581-8c41-9955712a0603/terms",
                        "_blank",
                        "noopener,noreferrer"
                      );
                    } else if (link.name == "Privacy Policy") {
                      window.open(
                        "https://doc-hosting.flycricket.io/moodzy-quizzy/780d1c47-1177-469b-8214-1ca81d21b707/privacy",
                        "_blank",
                        "noopener,noreferrer"
                      );
                    }
                  }}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Social Media */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="space-y-6"
          >
            <span className="text-xl font-bold text-[#00BFFF] neon-text-blue">
              Follow Us
            </span>
            <div className="flex space-x-6">
              {socialLinks.map((social, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleSocialClick(social.name)}
                  className={`text-gray-300 ${social.color} transition-colors duration-300`}
                >
                  <social.icon size={28} />
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="border-t border-white/10 mt-12 pt-8 text-center"
        >
          <p className="text-gray-400">
            Made with ❤️ in India | © 2025 Moodzy Quizy
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;

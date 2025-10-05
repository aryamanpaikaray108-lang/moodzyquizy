import React, { useState } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title:
        "🚧 Contact form isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
      description: "We've received your details (not really, this is a demo!)",
      duration: 3000,
    });
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <>
      <Helmet>
        <title>Contact Us - Moodzy Quizy</title>
        <meta
          name="description"
          content="Get in touch with the Moodzy Quizy team. We're here to help with any questions, feedback, or support you need."
        />
      </Helmet>

      <div className="pt-20">
        {/* Hero Section */}
        <section className="py-24 bg-gradient-to-b from-[#0A0A1A] to-[#1a1a2e]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00BFFF] to-[#9D00FF] neon-text-blue">
                  Get In Touch
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
                Have a question or feedback? We'd love to hear from you.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="glass-effect rounded-2xl p-8 lg:p-12"
              >
                <h2 className="text-3xl font-bold mb-8 text-white">
                  Send Us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="sr-only">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white/10 border border-transparent rounded-lg focus:ring-2 focus:ring-[#00BFFF] focus:border-transparent text-white placeholder-gray-400 transition-all"
                      placeholder="Your Name"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="sr-only">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white/10 border border-transparent rounded-lg focus:ring-2 focus:ring-[#00BFFF] focus:border-transparent text-white placeholder-gray-400 transition-all"
                      placeholder="Your Email"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="sr-only">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white/10 border border-transparent rounded-lg focus:ring-2 focus:ring-[#00BFFF] focus:border-transparent text-white placeholder-gray-400 resize-none transition-all"
                      placeholder="Your Message"
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-to-r from-[#00BFFF] to-[#9D00FF] text-white rounded-full font-bold text-lg neon-glow hover:shadow-xl hover:shadow-[#00BFFF]/40 transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <Send className="mr-2 h-5 w-5" />
                    Send Message
                  </Button>
                </form>
              </motion.div>

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <div className="glass-effect rounded-2xl p-8 flex gap-6 items-center">
                  <Mail size={32} className="text-[#00BFFF] flex-shrink-0" />
                  <div>
                    <h3 className="text-2xl font-bold text-white">Email Us</h3>
                    <p className="text-gray-300 text-lg">
                      moodzyquizy@gmail.com
                    </p>
                  </div>
                </div>
                <div className="glass-effect rounded-2xl p-8 flex gap-6 items-center">
                  <Phone size={32} className="text-[#00BFFF] flex-shrink-0" />
                  <div>
                    <h3 className="text-2xl font-bold text-white">Call Us</h3>
                    <p className="text-gray-300 text-lg">+91 8080 465989</p>
                  </div>
                </div>
                <div className="glass-effect rounded-2xl p-8 flex gap-6 items-center">
                  <MapPin size={32} className="text-[#00BFFF] flex-shrink-0" />
                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      Our Location
                    </h3>
                    <p className="text-gray-300 text-lg">
                      Kolkata, West Bengal, India
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Contact;

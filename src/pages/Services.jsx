import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet";
import {
  Swords,
  CheckSquare,
  Store,
  Users,
  Download,
  icons,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";
import * as Tabs from "@radix-ui/react-tabs";
import iocn from "../img/icon.png";

const Services = () => {
  const [activeTab, setActiveTab] = useState("quiz-battles");

  const services = [
    {
      id: "quiz-battles",
      icon: Swords,
      title: "Quiz Battles",
      description:
        "Challenge players in real-time quiz battles. Test your speed and knowledge on various topics to win big and climb the ranks.",
      image: iocn,
    },
    {
      id: "task-completion",
      icon: CheckSquare,
      title: "Task Completion for Bonus",
      description:
        "Earn extra coins by completing simple daily tasks like watching videos, sharing content, or trying out new features in the app.",
      image: iocn,
    },
    {
      id: "redeem-store",
      icon: Store,
      title: "Redeem Shop & Voucher Store",
      description:
        "Cash in your earned coins at our exclusive redeem shop for gift cards, vouchers, and other amazing rewards from top brands.",
      image: iocn,
    },
    {
      id: "custom-contests",
      icon: Users,
      title: "Custom Contests for Groups",
      description:
        "Create private quiz contests for your friends, family, or study groups. Customize topics, set rules, and have fun together!",
      image: iocn,
    },
  ];

  const handleDownload = () => {
    const fileUrl = "https://bigwin99.fun/apk/Moodzy_Quizy_1.025.48v.apk";

    if (fileUrl) {
      const link = document.createElement("a");
      link.href = fileUrl;
      link.download = "MoodzyQuizy.apk";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      toast({
        title: "🚧 Download link is not available yet!",
        duration: 3000,
      });
    }
  };

  const currentService = services.find((s) => s.id === activeTab);

  return (
    <>
      <Helmet>
        <title>Our Services - Moodzy Quizy</title>
        <meta
          name="description"
          content="Explore the services of Moodzy Quizy: Quiz Battles, Task Completion for Bonuses, a Redeem Shop, and Custom Contests for groups."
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
                  Our Services
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
                Discover the exciting ways you can play, earn, and thrive with
                Moodzy Quizy.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services Tabs */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Tabs.Root
              value={activeTab}
              onValueChange={setActiveTab}
              className="flex flex-col lg:flex-row gap-12"
            >
              <Tabs.List className="flex flex-row lg:flex-col lg:w-1/3 space-x-4 lg:space-x-0 lg:space-y-4 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0">
                {services.map((service) => (
                  <Tabs.Trigger
                    key={service.id}
                    value={service.id}
                    className={`relative w-full flex-shrink-0 lg:flex-shrink text-left p-6 rounded-2xl transition-all duration-300 group ${
                      activeTab === service.id
                        ? "bg-white/10 glass-effect ring-2 ring-[#00BFFF]"
                        : "bg-white/5 hover:bg-white/10"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-3 rounded-full transition-colors duration-300 ${
                          activeTab === service.id
                            ? "bg-gradient-to-br from-[#00BFFF] to-[#9D00FF]"
                            : "bg-gray-700"
                        }`}
                      >
                        <service.icon size={24} className="text-white" />
                      </div>
                      <span className="text-lg font-bold text-white whitespace-nowrap">
                        {service.title}
                      </span>
                    </div>
                    {activeTab === service.id && (
                      <motion.div
                        layoutId="activeServiceTab"
                        className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-[#00BFFF] to-[#9D00FF] rounded-full lg:hidden"
                      />
                    )}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>

              <div className="lg:w-2/3 min-h-[400px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="glass-effect rounded-2xl p-8 lg:p-12 h-full flex flex-col md:flex-row items-center gap-8"
                  >
                    <div className="md:w-1/2">
                      <h3 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#00BFFF] to-white">
                        {currentService.title}
                      </h3>
                      <p className="text-lg text-gray-300 leading-relaxed">
                        {currentService.description}
                      </p>
                    </div>
                    <div className="md:w-1/2 flex justify-center">
                      <img
                        alt={currentService.title}
                        className="w-full max-w-[250px] h-auto object-contain"
                        src={currentService.image}
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </Tabs.Root>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-[#0A0A1A]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Start Winning?
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Join thousands of users who are already earning with Moodzy
                Quizy.
              </p>
              <Button
                onClick={handleDownload}
                size="lg"
                className="bg-gradient-to-r from-[#00BFFF] to-[#9D00FF] text-white px-10 py-3 rounded-full font-bold text-xl neon-glow hover:shadow-xl hover:shadow-[#00BFFF]/40 transition-all duration-300 transform hover:-translate-y-1"
              >
                <Download className="mr-3 h-6 w-6" />
                Download Now
              </Button>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Services;

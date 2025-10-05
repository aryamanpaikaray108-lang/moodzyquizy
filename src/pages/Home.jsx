import React from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet";
import { Download, Eye, BrainCircuit, Zap, Target, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";
import PhoneCarousel from "@/components/PhoneCarousel";

const Home = () => {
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

  const handleViewFeatures = () => {
    document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
  };

  const features = [
    {
      icon: BrainCircuit,
      title: "Play Live Quizzes & Win Coins",
      description:
        "Engage in thrilling live quizzes and showcase your knowledge to earn rewards.",
    },
    {
      icon: Zap,
      title: "Instant Rewards & Withdrawals",
      description:
        "Get your winnings instantly and withdraw them securely with just a few taps.",
    },
    {
      icon: Target,
      title: "Daily Challenges & Contests",
      description:
        "Never a dull moment with new challenges and contests every single day.",
    },
    {
      icon: Gift,
      title: "Referral Bonuses",
      description:
        "Invite friends to Moodzy Quizy and earn exciting bonuses for every referral.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Moodzy Quizy - India’s Trusted Quiz & Reward Platform</title>
        <meta
          name="description"
          content="Play quizzes, earn rewards, and compete in contests with Moodzy Quizy. Join India's most trusted quiz and reward platform today!"
        />
      </Helmet>

      <div className="overflow-x-hidden">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center hero-gradient pt-20">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col lg:flex-row items-center gap-12">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:w-1/2 lg:text-left space-y-8"
            >
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
                <span className="block text-white">Moodzy Quizy</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#00BFFF] to-[#9D00FF] neon-text-blue">
                  India’s Trusted Quiz & Reward Platform
                </span>
              </h1>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Button
                  onClick={handleDownload}
                  size="lg"
                  className="bg-gradient-to-r from-[#00BFFF] to-[#9D00FF] text-white rounded-full font-bold text-lg neon-glow hover:shadow-xl hover:shadow-[#00BFFF]/40 transition-all duration-300 transform hover:-translate-y-1"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Download Now
                </Button>

                <Button
                  onClick={handleViewFeatures}
                  size="lg"
                  variant="outline"
                  className="border-[#00BFFF] text-white bg-white/5 backdrop-blur-sm rounded-full font-bold text-lg hover:bg-white/20 hover:text-white transition-all duration-300 transform hover:-translate-y-1"
                >
                  <Eye className="mr-2 h-5 w-5" />
                  View Features
                </Button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 1, ease: "easeOut" }}
              className="lg:w-1/2"
            >
              <PhoneCarousel />
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-[#0A0A1A]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00BFFF] to-[#9D00FF] neon-text-blue">
                  Core Features
                </span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Everything you need to have fun, learn, and earn rewards.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  className="glass-effect rounded-2xl p-8 card-hover text-center"
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-[#00BFFF]/20 to-[#9D00FF]/20 rounded-full flex items-center justify-center mb-6 mx-auto ring-2 ring-[#00BFFF]/50 pulse-glow">
                    <feature.icon size={36} className="text-[#00BFFF]" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;

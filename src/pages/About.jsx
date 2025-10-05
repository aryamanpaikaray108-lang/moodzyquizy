import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Target, Heart, Users, TrendingUp, UserCheck } from 'lucide-react';

const About = () => {
  const milestones = [
    { year: '2023', event: 'Founded with a Vision', description: 'Moodzy Quizy was born to make learning fun and rewarding.' },
    { year: '2024', event: '50,000+ User Base', description: 'Reached a major milestone with a rapidly growing community.' },
    { year: '2024', event: '10M+ Coins Distributed', description: 'Successfully distributed over 10 million coins as rewards.' },
    { year: '2025', event: 'Team & Trust Expansion', description: 'Expanded our team and built trust with 25,000+ active daily users.' }
  ];

  return (
    <>
      <Helmet>
        <title>About Us - Moodzy Quizy</title>
        <meta name="description" content="Learn about Moodzy Quizy's mission to empower users through gamified learning and reward-driven challenges, and our journey so far." />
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
                  About Moodzy Quizy
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
                Our mission is to empower users through gamified learning and reward-driven challenges.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold mb-6 text-white">Our Story</h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                Founded in 2023, Moodzy Quizy started with a simple yet powerful idea: to transform learning from a chore into an exciting, rewarding adventure. We believe that knowledge is power, and we're passionate about creating a platform where everyone in India can learn, compete, and earn in a fun, safe, and engaging environment.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="glass-effect rounded-2xl p-6 flex gap-4 items-center">
                <Target size={40} className="text-[#00BFFF]" />
                <div>
                  <h3 className="text-2xl font-bold text-white">Our Mission</h3>
                  <p className="text-gray-300">To make learning accessible and enjoyable through gamification.</p>
                </div>
              </div>
              <div className="glass-effect rounded-2xl p-6 flex gap-4 items-center">
                <Heart size={40} className="text-[#9D00FF]" />
                <div>
                  <h3 className="text-2xl font-bold text-white">Our Vision</h3>
                  <p className="text-gray-300">To be India’s most loved platform for knowledge-based entertainment and rewards.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Achievements Timeline */}
        <section className="py-20 bg-black/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00BFFF] to-[#9D00FF]">Our Journey</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">Key milestones that mark our growth and success.</p>
            </motion.div>
            
            <div className="relative">
              <div className="absolute left-1/2 -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#00BFFF]/50 to-[#9D00FF]/50 rounded-full"></div>
              {milestones.map((item, index) => (
                <div key={index} className={`flex items-center w-full my-8 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <motion.div
                      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6 }}
                      className="glass-effect rounded-2xl p-6"
                    >
                      <p className="text-xl font-bold text-[#00BFFF]">{item.year}</p>
                      <h3 className="text-2xl font-bold my-2 text-white">{item.event}</h3>
                      <p className="text-gray-300">{item.description}</p>
                    </motion.div>
                  </div>
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="absolute left-1/2 -translate-x-1/2 w-6 h-6 bg-gradient-to-br from-[#00BFFF] to-[#9D00FF] rounded-full ring-4 ring-[#0A0A1A] z-10"
                  ></motion.div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Values Section */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Core Values</h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Users, title: 'User First', description: 'Our users are at the heart of everything we build.' },
                { icon: TrendingUp, title: 'Constant Innovation', description: 'We continuously improve to deliver the best experience.' },
                { icon: UserCheck, title: 'Trust & Integrity', description: 'We are committed to fairness and transparency.' }
              ].map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  className="glass-effect rounded-2xl p-8 card-hover text-center"
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-[#00BFFF]/20 to-[#9D00FF]/20 rounded-full flex items-center justify-center mb-6 mx-auto pulse-glow">
                    <value.icon size={36} className="text-[#00BFFF]" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">{value.title}</h3>
                  <p className="text-gray-400">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;
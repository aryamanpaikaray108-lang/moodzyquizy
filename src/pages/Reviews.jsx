import React from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet";
import { Star, Quote } from "lucide-react";

const Reviews = () => {
  const reviews = [
    {
      name: "Arjun S.",
      rating: 5,
      review:
        "Amazing app! I've been using it for months and the rewards are real. So much fun!",
    },
    {
      name: "Priya P.",
      rating: 5,
      review:
        "Love the daily quizzes! The app is smooth and withdrawals are super fast. Highly recommended!",
    },
    {
      name: "Rohit K.",
      rating: 4,
      review:
        "Great concept. The referral program is fantastic. I have earned good bonuses.",
    },
    {
      name: "Sneha G.",
      rating: 5,
      review:
        "Perfect for students like me to earn pocket money while learning new things. A win-win!",
    },
    {
      name: "Vikash S.",
      rating: 5,
      review:
        "The contests are exciting and keep me motivated. Excellent user experience and design!",
    },
    {
      name: "Anita R.",
      rating: 4,
      review:
        "Simple interface, engaging quizzes, and reliable payouts. Part of my daily routine now.",
    },
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={18}
        className={
          index < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-600"
        }
      />
    ));
  };

  return (
    <>
      <Helmet>
        <title>User Reviews - Moodzy Quizy</title>
        <meta
          name="description"
          content="Read real testimonials from our users. See why Moodzy Quizy is India's trusted platform for quizzes and rewards."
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
                  Loved by Our Users
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
                Discover what our community is saying about their experience
                with Moodzy Quizy.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Reviews Carousel/Grid */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {reviews.map((review, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  className="glass-effect rounded-2xl p-8 card-hover flex flex-col"
                >
                  <Quote className="text-[#00BFFF]/30 mb-4" size={32} />

                  <p className="text-gray-200 leading-relaxed flex-grow">
                    "{review.review}"
                  </p>

                  <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-between">
                    <div className="flex items-center">
                      <img
                        alt={`${review.name} profile picture`}
                        className="w-12 h-12 rounded-full mr-4 bg-gradient-to-br from-[#00BFFF] to-[#9D00FF]"
                        src={`../img/male${index}.png`}
                      />
                      <div>
                        <h3 className="font-bold text-lg text-white">
                          {review.name}
                        </h3>
                      </div>
                    </div>
                    <div className="flex">{renderStars(review.rating)}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Wall of Love Concept */}
        <section className="py-20 bg-black/20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Join Our Growing Community!
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                You could be our next success story. Download the app and start
                your journey today!
              </p>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Reviews;

import React from 'react';
import { motion } from 'framer-motion';
import { Newspaper, Share2, Users } from 'lucide-react';

const Value = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const cards = [
    {
      title: 'Content Transformation',
      description:
        'Traditional media is facing a continuous erosion of their revenue. ToriAI solves this problem by opening them up to multiple platforms for alternative revenue opportunities.',
      icon: Newspaper,
      color: 'primary',
    },
    {
      title: 'Seamless Distribution',
      description:
        "Publish effortlessly across all digital platforms. Whether it's a thread on X, a video on TikTok, or a podcast on Spotify, reach your audience where they are.",
      icon: Share2,
      color: 'secondary',
    },
    {
      title: 'Enhanced Engagement',
      description:
        'Focus on quality journalism while ToriAI handles content adaptation. Expand your reach and unlock new revenue opportunities without additional resources.',
      icon: Users,
      color: 'primary',
    },
  ];

  return (
    <section id="value" className="py-16 bg-white">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <motion.div className="text-center" variants={itemVariants}>
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Why It Matters
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            Transforming how newsrooms adapt to AI
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="mt-16 grid gap-8 md:grid-cols-3"
        >
          {cards.map((card, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className={`bg-${card.color}-50 p-8 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300`}
            >
              <div
                className={`inline-block p-3 bg-${card.color}-100 rounded-lg`}
              >
                <card.icon className={`h-6 w-6 text-${card.color}-600`} />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-gray-900">
                {card.title}
              </h3>
              <p className="mt-2 text-gray-600">{card.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Value;

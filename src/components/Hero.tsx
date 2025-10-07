import React from 'react';
import { motion } from 'framer-motion';
import { Mic, Video, Languages, Newspaper } from 'lucide-react';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.3,
      },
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

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 overflow-hidden">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center lg:pt-32"
      >
        <motion.div variants={itemVariants} className="mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl md:text-7xl">
            <span className="block">Transform News with</span>
            <span className="block mt-2 bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent animate-gradient-x">
              AI-Powered Innovation
            </span>
          </h1>

          <motion.p
            variants={itemVariants}
            className="mt-6 text-lg leading-8 text-gray-600 sm:text-xl max-w-2xl mx-auto"
          >
            Tori AI is an initiative of the New Thoughts Media Support
            Foundation (NTMSF) designed to help Nigerian newsrooms harness the
            transformative power of artificial intelligence. Our flagship
            product, Tori Storycards, empowers small and mid-sized newsrooms to
            extend the reach of their journalism by automatically transforming a
            single 400-word story into multiple formats including local
            languages and platform-specific social media versions. This enables
            newsrooms to grow new audiences, deepen community engagement, and
            unlock fresh revenue streams with the same core story.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-10 flex items-center justify-center gap-x-6"
          >
            <a
              href="https://toriai.storycards.xyz/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-8 py-4 text-lg font-semibold text-white shadow-lg bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 transition-all duration-300 transform hover:scale-105"
            >
              Start Here
            </a>
            <a
              href="#about"
              className="text-lg font-semibold leading-6 text-gray-900 hover:text-primary-600 transition-colors duration-300"
            >
              Learn more <span aria-hidden="true">→</span>
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="mt-16 flow-root sm:mt-24"
        >
          <motion.div
            className="rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10 lg:-m-4 lg:rounded-2xl lg:p-4"
            variants={itemVariants}
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
              {[
                { icon: Mic, label: 'Audio', color: 'primary' },
                { icon: Video, label: 'Video', color: 'secondary' },
                { icon: Languages, label: 'Languages', color: 'primary' },
                { icon: Newspaper, label: 'News', color: 'secondary' },
              ].map((item, index) => (
                <motion.a
                  key={index}
                  href="#features"
                  className="relative group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div
                    className={`bg-${item.color}-50 rounded-lg p-6 transition-all duration-300 group-hover:shadow-lg`}
                  >
                    <item.icon
                      className={`h-10 w-10 text-${item.color}-500 mb-2`}
                    />
                    <p className="text-sm font-medium text-gray-900">
                      {item.label}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Background decorative elements */}
      <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]">
        <div className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-primary-200 to-secondary-200 opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]" />
      </div>
    </div>
  );
};

export default Hero;

import React from 'react';
import { Mic, Video, Languages, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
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
    <section id="about" className="py-16 bg-white">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <motion.div className="text-center" variants={itemVariants}>
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            About Tori Storycards
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            Leveraging the power of AI to extend the reach of Nigerian newsrooms
            while increasing their revenue channels
          </p>
        </motion.div>

        <div className="mt-16">
          <div className="lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center">
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight sm:text-3xl">
                What is Tori Storycards?
              </h3>
              <p className="mt-3 text-lg text-gray-500">
                Tori AI is an{' '}
                <span className="font-semibold">initiative of NTMSF</span> which
                is leveraging AI to transform the way Newsrooms create and
                distribute content. Tori AI's Tori Storycards transforms text
                into <span className="font-semibold">audio</span>,{' '}
                <span className="font-semibold">video</span>, and{' '}
                <span className="font-semibold">
                  and local languages, while also
                </span>{' '}
                transforming news stories into multiple social media formats.
              </p>
              <p className="mt-3 text-lg text-gray-500">
                Tori Storycard is a single tool to translate your 400 word
                english story into{' '}
                <span className="font-semibold">local Nigerian languages</span>{' '}
                like Yoruba, Hausa, Igbo, and Pidgin, as well as{' '}
                <span className="font-semibold">international languages</span>,
                expanding your newsroom reach beyond borders. By enabling{' '}
                <span className="font-semibold">
                  seamless content transformation
                </span>
                , Tori Storycards empowers newsrooms to engage wider audiences,
                enhance accessibility, and unlock new revenue opportunities.
              </p>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="mt-10 lg:mt-0 grid grid-cols-2 gap-4"
            >
              <a
                href="#features"
                className="bg-primary-50 p-6 rounded-lg hover:shadow-lg transition-all duration-300"
              >
                <Mic className="h-10 w-10 text-primary-600" />
                <h4 className="mt-4 text-lg font-medium text-gray-900">
                  Audio Transformation
                </h4>
                <p className="mt-2 text-base text-gray-500">
                  Convert text news into engaging audio formats
                </p>
              </a>
              <a
                href="#features"
                className="bg-secondary-50 p-6 rounded-lg hover:shadow-lg transition-all duration-300"
              >
                <Video className="h-10 w-10 text-secondary-600" />
                <h4 className="mt-4 text-lg font-medium text-gray-900">
                  Video Creation
                </h4>
                <p className="mt-2 text-base text-gray-500">
                  Transform articles into compelling video content
                </p>
              </a>
              <a
                href="#features"
                className="bg-secondary-50 p-6 rounded-lg hover:shadow-lg transition-all duration-300"
              >
                <Languages className="h-10 w-10 text-secondary-600" />
                <h4 className="mt-4 text-lg font-medium text-gray-900">
                  Language Translation
                </h4>
                <p className="mt-2 text-base text-gray-500">
                  Translate content into Nigerian and international languages
                </p>
              </a>
              <a
                href="#features"
                className="bg-primary-50 p-6 rounded-lg hover:shadow-lg transition-all duration-300"
              >
                <Share2 className="h-10 w-10 text-primary-600" />
                <h4 className="mt-4 text-lg font-medium text-gray-900">
                  Social Media Adaptation
                </h4>
                <p className="mt-2 text-base text-gray-500">
                  Optimize content for various social platforms
                </p>
              </a>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;

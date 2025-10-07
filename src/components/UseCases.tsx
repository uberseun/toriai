import React from 'react';
import { motion } from 'framer-motion';
import { Building, Users, UserCheck, DollarSign } from 'lucide-react';

const UseCases = () => {
  const useCases = [
    {
      title: 'For Newsrooms',
      description:
        'Expand your reach through social media, audio, and video. Multiply your content across platforms without additional staff resources.',
      icon: Building,
      color: 'text-primary-600',
      bgColor: 'bg-primary-100',
    },
    {
      title: 'For Journalists',
      description:
        "If you don't like writing for social media, ToriAI will produce social media content from your work while you simply click to approve.",
      icon: Users,
      color: 'text-secondary-600',
      bgColor: 'bg-secondary-100',
    },
    {
      title: 'For Audiences',
      description:
        'Access news in local languages and preferred formats, whether reading, listening, or watching. Information becomes more accessible to all Nigerians.',
      icon: UserCheck,
      color: 'text-primary-600',
      bgColor: 'bg-primary-100',
    },
    {
      title: 'For Advertisers',
      description:
        'Discover a new way to do content marketing by partnering with newsrooms to create unique content that enamours your customers.',
      icon: DollarSign,
      color: 'text-secondary-600',
      bgColor: 'bg-secondary-100',
    },
  ];

  return (
    <section id="use-cases" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Use Cases & Impact
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            Tori Storycards Benefits Everyone in the News Ecosystem
          </p>
          <p className="mt-2 max-w-3xl text-lg text-gray-500 mx-auto">
            Our platform creates value for newsrooms, journalists, audiences,
            and advertisers by transforming how news content is created and
            consumed.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.2 }}
          className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4"
        >
          {useCases.map((useCase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all duration-300"
            >
              <div
                className={`${useCase.bgColor} rounded-full p-3 inline-block`}
              >
                <useCase.icon className={`h-6 w-6 ${useCase.color}`} />
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900">
                {useCase.title}
              </h3>
              <p className="mt-2 text-base text-gray-500">
                {useCase.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default UseCases;

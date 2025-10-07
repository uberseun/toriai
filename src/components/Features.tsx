import React from 'react';
import { motion } from 'framer-motion';
import { Headphones, Video, Radio, Languages, Layers, DollarSign } from 'lucide-react';

const Features = () => {
  const features = [
    {
      name: 'Text to Audio Summaries',
      description: 'Converts lengthy articles into concise, engaging audio summary for your audience to consume on multiple platforms.',
      icon: Headphones,
      color: 'text-primary-600',
      bgColor: 'bg-primary-100'
    },
    {
      name: 'Text to Video Summaries',
      description: 'From text you can create great content for YouTube and other video-based platforms.',
      icon: Video,
      color: 'text-secondary-600',
      bgColor: 'bg-secondary-100'
    },
    {
      name: 'AI-Generated Audio Newsletters',
      description: 'Transforms news stories into high-quality audio formats for WhatsApp, Telegram, and streaming platforms.',
      icon: Radio,
      color: 'text-primary-600',
      bgColor: 'bg-primary-100'
    },
    {
      name: 'Multilingual Translation',
      description: 'Translates content into major Nigerian languages such as Yoruba, Hausa, Igbo, Pidgin, Tiv, and Kanuri.',
      icon: Languages,
      color: 'text-secondary-600',
      bgColor: 'bg-secondary-100'
    },
    {
      name: 'Seamless Integration',
      description: 'Works with existing CMS and websites to automatically generate summaries and audio-visual content in real-time.',
      icon: Layers,
      color: 'text-primary-600',
      bgColor: 'bg-primary-100'
    },
    {
      name: 'Monetization',
      description: 'Enables ad-inserted audio or video content, allowing newsrooms to explore new revenue streams via branded content.',
      icon: DollarSign,
      color: 'text-secondary-600',
      bgColor: 'bg-secondary-100'
    }
  ];

  return (
    <section id="features" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Our Features
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            Powerful tools designed specifically for Nigerian newsrooms
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.2 }}
          className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all duration-300"
            >
              <div className={`${feature.bgColor} rounded-full p-3 inline-block`}>
                <feature.icon className={`h-6 w-6 ${feature.color}`} />
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900">{feature.name}</h3>
              <p className="mt-2 text-base text-gray-500">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
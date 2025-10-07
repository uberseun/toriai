import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'How does Tori Storycards work with our existing CMS?',
      answer:
        'ToriAI will integrate seamlessly with most popular content management systems through our API. Once connected, it will automatically processes your published content, creating audio, video, and translated versions that can be published alongside your original content or distributed to other platforms.',
    },
    {
      question: 'Which Nigerian languages does ToriAI support?',
      answer:
        "ToriAI will support Yoruba, Hausa, Igbo, and Kanuri by 2026. We're continuously working to add more Nigerian languages to ensure comprehensive coverage across the country.",
    },
    {
      question: 'When will premium features be available?',
      answer:
        'All premium features will be fully operational by mid-2026. This includes advanced translation capabilities, custom voice options, and enhanced monetization features.',
    },
    {
      question: 'Can we customize the AI voices to match our brand?',
      answer:
        'Yes! ToriAI offers a range of voice options with different Nigerian accents. You can select voices that best represent your brand and audience. Premium subscribers can also create custom voice profiles.',
    },
    {
      question: 'How does the monetization feature work?',
      answer:
        'Tori Storycards enables you to insert ads or sponsored content into your audio and video outputs. You can either use our marketplace of advertisers or bring your own advertising partnerships. Revenue sharing is transparent, with detailed analytics on performance.',
    },
    {
      question: 'What kind of support do you provide during implementation?',
      answer:
        "We offer minimal onboarding support at this time, including technical integration assistance, training for your team, and ongoing customer support. Our goal is to ensure you're getting maximum value from ToriAI from day one.",
    },
  ];

  return (
    <section id="faq" className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-xl text-gray-500">
            Everything you need to know about Tori Storycards
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.1 }}
          className="mt-12 space-y-6"
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <button
                className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="text-lg font-medium text-gray-900">
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="h-5 w-5 text-primary-600" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-500" />
                )}
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-4"
                  >
                    <p className="text-gray-600">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;

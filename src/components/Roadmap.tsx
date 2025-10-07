import React from 'react';
import { Rocket, Zap, Video, Globe } from 'lucide-react';

const Roadmap = () => {
  const roadmapSteps = [
    {
      number: 1,
      title: 'Launch and Initial Adoption',
      description: 'Platform launch with core features including news summaries and basic audio generation. Onboarding of pilot newsrooms in Nigeria.',
      icon: Rocket,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      number: 2,
      title: 'Full Feature Roll-out',
      description: 'Expansion to include multilingual support for major Nigerian languages and monetization features through branded audio content.',
      icon: Zap,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      number: 3,
      title: 'AI-driven Video & Integration',
      description: 'Introduction of AI-generated video content capabilities and deeper integration with newsroom content management systems.',
      icon: Video,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      number: 4,
      title: 'Advanced AI & Global Partnerships',
      description: 'Development of advanced AI tools for content automation and expansion through global media partnerships.',
      icon: Globe,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    }
  ];

  return (
    <section id="roadmap" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Roadmap
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            Our Vision for the Future
          </p>
          <p className="mt-2 max-w-3xl text-lg text-gray-500 mx-auto">
            ToriAI is continuously evolving. Here's our plan for developing and adding more features over time.
          </p>
        </div>

        <div className="mt-12 relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 h-full w-0.5 bg-gradient-to-b from-purple-400 to-blue-500 transform -translate-x-1/2" />
          
          <div className="space-y-12">
            {roadmapSteps.map((step, index) => (
              <div key={index} className="relative flex items-start">
                {/* Timeline dot and number */}
                <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-bold flex items-center justify-center">
                    {step.number}
                  </div>
                </div>

                {/* Content */}
                <div className="ml-16 md:ml-0 md:w-1/2 md:pl-12">
                  <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                    <div className="flex items-center">
                      <div className={`${step.bgColor} rounded-full p-3 mr-4`}>
                        <step.icon className={`h-6 w-6 ${step.color}`} />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                    </div>
                    <p className="mt-4 text-base text-gray-500">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
import React from 'react';

const CTA = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
          Ready to Transform Your Newsroom?
        </h2>
        <p className="mt-4 text-xl text-white opacity-90 max-w-2xl mx-auto">
          Join the future of journalism in Nigeria with Tori Storycards. Expand
          your reach, engage new audiences, and explore innovative revenue
          streams.
        </p>
        <div className="mt-8 flex justify-center">
          <div className="inline-flex rounded-md shadow">
            <a
              href="https://toriai.storycards.xyz/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-purple-600 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
            >
              Register Now
            </a>
          </div>
          <div className="ml-3 inline-flex">
            <a
              href="https://toriai.storycards.xyz/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-purple-800 bg-opacity-60 hover:bg-opacity-70 md:py-4 md:text-lg md:px-10"
            >
              Try Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;

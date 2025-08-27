
import React from 'react';
import { FeatureCard } from './components/FeatureCard';
import { CodeIcon } from './components/icons/CodeIcon';
import { BriefcaseIcon } from './components/icons/BriefcaseIcon';
import { BrainIcon } from './components/icons/BrainIcon';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <div className="container mx-auto px-6 py-8">
        
        <header className="flex justify-between items-center mb-16">
          <h1 className="text-2xl font-bold tracking-tight">MyWebsite</h1>
          <nav>
            <a href="#" className="text-gray-400 hover:text-white px-4 transition-colors duration-300">Home</a>
            <a href="#" className="text-gray-400 hover:text-white px-4 transition-colors duration-300">About</a>
            <a href="#" className="text-gray-400 hover:text-white px-4 transition-colors duration-300">Contact</a>
          </nav>
        </header>

        <main>
          <section className="text-center py-20">
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-4 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
              Job Expert Daniel
            </h2>
            <p className="max-w-2xl mx-auto text-lg text-gray-400 mb-8">
              A simple and elegant starting point for your next project, built with modern technology to be fast, responsive, and beautiful.
            </p>
            <button className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full transition-transform transform hover:scale-105 duration-300 shadow-lg shadow-purple-500/50">
              Get Started
            </button>
          </section>

          <section id="features" className="py-20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <FeatureCard
                icon={<BriefcaseIcon className="h-10 w-10 text-purple-400" />}
                title="B2B Strategy Expert"
                description="Architecting and executing innovative B2B strategies to drive enterprise growth and forge powerful partnerships."
              />
              <FeatureCard
                icon={<CodeIcon className="h-10 w-10 text-blue-400" />}
                title="Full-Stack Maestro"
                description="Mastering the entire tech stack to build seamless, scalable, and robust applications from concept to deployment."
              />
              <FeatureCard
                icon={<BrainIcon className="h-10 w-10 text-green-400" />}
                title="AI & Data Scientist"
                description="Harnessing artificial intelligence and data analytics to uncover actionable insights and build intelligent, data-driven solutions."
              />
            </div>
          </section>
        </main>
        
        <footer className="text-center py-12 border-t border-gray-800 mt-16">
          <p className="text-gray-500">&copy; {new Date().getFullYear()} MyWebsite. All rights reserved.</p>
        </footer>
        
      </div>
    </div>
  );
};

export default App;
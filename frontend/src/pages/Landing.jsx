import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Zap, Users } from 'lucide-react';
import Navbar from '../components/Navbar';

const Landing = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col items-center text-center">
        <div className="inline-block mb-4 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium">
          v1.0 is now live
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
          The Future of <br className="hidden md:block"/>
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Event Management
          </span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mb-10">
          Seamlessly manage registrations, track attendance, and scale your events with our AI-ready infrastructure.
        </p>
        <div className="flex space-x-4">
          <Link to="/register" className="btn-primary flex items-center">
            Get Started <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
          <a href="#features" className="btn-secondary">
            Learn More
          </a>
        </div>

        {/* Feature Grid */}
        <div id="features" className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32 w-full">
          <div className="glass-card p-8 text-left">
            <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-6">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Lightning Fast</h3>
            <p className="text-gray-400">Built on modern tech stack ensuring sub-second response times for all operations.</p>
          </div>
          <div className="glass-card p-8 text-left border-primary/30">
            <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center mb-6">
              <ShieldCheck className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Secure & Reliable</h3>
            <p className="text-gray-400">Bank-grade JWT authentication and secure data handling out of the box.</p>
          </div>
          <div className="glass-card p-8 text-left">
            <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mb-6">
              <Users className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">AI-Ready</h3>
            <p className="text-gray-400">Architecture prepared for upcoming facial recognition attendance tracking.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Landing;

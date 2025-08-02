import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import axios from 'axios';
import './App.css';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Navigation Component
const Navigation = () => {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-sm border-b border-cyan-500/30">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">
              Christoffer
            </span>
          </div>
          <div className="hidden md:flex space-x-8">
            {['home', 'about', 'skills', 'projects', 'contact'].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`relative px-4 py-2 text-sm uppercase tracking-wider transition-all duration-300 ${
                  activeSection === section
                    ? 'text-cyan-400'
                    : 'text-gray-300 hover:text-cyan-400'
                }`}
              >
                {section}
                {activeSection === section && (
                  <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-400 to-pink-500 glow-neon"></div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

// Hero Section
const HeroSection = ({ profile }) => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="grid-bg"></div>
      </div>
      
      <div className="container mx-auto px-6 text-center z-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-pink-500 to-purple-600 animate-pulse">
              {profile?.name || 'Christoffer Joakim Ahlberg'}
            </span>
          </h1>
          
          <div className="mb-8">
            <p className="text-2xl md:text-3xl text-cyan-300 mb-4 font-light tracking-wide glow-text">
              {profile?.title || 'Full Stack Developer'}
            </p>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
              {profile?.bio || 'Creating stunning digital experiences with cutting-edge technology and neon aesthetics'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button 
              onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
              className="neon-button px-8 py-4 bg-transparent border-2 border-cyan-500 text-cyan-400 font-semibold uppercase tracking-wider"
            >
              View Projects
            </button>
            <button 
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="neon-button-pink px-8 py-4 bg-transparent border-2 border-pink-500 text-pink-400 font-semibold uppercase tracking-wider"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>

      {/* Floating neon orbs and funny frog */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-cyan-400 rounded-full animate-bounce glow-cyan"></div>
      <div className="absolute bottom-20 right-10 w-6 h-6 bg-pink-500 rounded-full animate-pulse glow-pink"></div>
      <div className="absolute top-1/2 right-20 w-3 h-3 bg-purple-500 rounded-full animate-ping glow-purple"></div>
      
      {/* Funny Frog Easter Egg */}
      <div className="absolute bottom-10 left-10 w-16 h-16 cursor-pointer hover:scale-110 transition-transform duration-300 animate-bounce" 
           onClick={() => alert('🐸 Ribbit! You found the neon frog! 🐸')}
           title="Click the frog!">
        <img 
          src="https://images.unsplash.com/photo-1545006398-2cf47cd87b90?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwxfHxmcm9nfGVufDB8fHx8MTc1NDE1MjkyOXww&ixlib=rb-4.1.0&q=85"
          alt="Funny Neon Frog"
          className="w-full h-full rounded-full object-cover border-2 border-green-400 glow-neon"
          style={{ filter: 'hue-rotate(180deg) saturate(150%) brightness(120%)' }}
        />
      </div>
    </section>
  );
};

// About Section
const AboutSection = ({ profile }) => {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 glow-text">
              About Me
            </span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-gray-300 text-lg leading-relaxed">
                Hi! I'm <span className="text-cyan-400 font-semibold">Christoffer Joakim Ahlberg</span>, 
                a passionate full-stack developer based in {profile?.location || 'Stockholm, Sweden'}.
              </p>
              
              <p className="text-gray-300 text-lg leading-relaxed">
                I specialize in creating modern, interactive web applications with stunning visual effects. 
                My expertise spans across frontend frameworks, backend technologies, and database management.
              </p>

              <p className="text-gray-300 text-lg leading-relaxed">
                When I'm not coding, you'll find me exploring the latest tech trends, contributing to open-source projects, 
                or experimenting with new design concepts.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <a 
                  href={profile?.github || '#'} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="neon-link px-6 py-3 border border-cyan-500/50 rounded-lg"
                >
                  <span className="text-cyan-400">GitHub</span>
                </a>
                <a 
                  href={profile?.linkedin || '#'} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="neon-link px-6 py-3 border border-blue-500/50 rounded-lg"
                >
                  <span className="text-blue-400">LinkedIn</span>
                </a>
                <a 
                  href={profile?.instagram || '#'} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="neon-link px-6 py-3 border border-pink-500/50 rounded-lg"
                >
                  <span className="text-pink-400">Instagram</span>
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="neon-card p-8 bg-gray-900/50 backdrop-blur-sm border border-cyan-500/30 rounded-2xl">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-cyan-500 to-pink-500 p-1 glow-neon">
                    <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                      <span className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">
                        C
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-400">
                    "Code is poetry written in logic, designed to change the world."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Skills Section
const SkillsSection = ({ skills }) => {
  const categories = {
    frontend: { name: 'Frontend', color: 'from-cyan-400 to-blue-500' },
    backend: { name: 'Backend', color: 'from-green-400 to-teal-500' },
    tools: { name: 'Tools', color: 'from-yellow-400 to-orange-500' },
    design: { name: 'Design', color: 'from-pink-400 to-purple-500' }
  };

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 glow-text">
              Skills & Expertise
            </span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Object.entries(categories).map(([categoryKey, category]) => (
              <div key={categoryKey} className="neon-card bg-gray-900/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6">
                <h3 className={`text-xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r ${category.color}`}>
                  {category.name}
                </h3>
                
                <div className="space-y-4">
                  {skills?.filter(skill => skill.category === categoryKey).map((skill) => (
                    <div key={skill.id} className="skill-item">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300 text-sm">{skill.name}</span>
                        <span className="text-gray-400 text-xs">{skill.level}%</span>
                      </div>
                      <div className="skill-bar bg-gray-800 rounded-full h-2 relative overflow-hidden">
                        <div 
                          className="skill-progress h-full rounded-full transition-all duration-1000 ease-out relative"
                          style={{ 
                            width: `${skill.level}%`,
                            backgroundColor: skill.color,
                            boxShadow: `0 0 10px ${skill.color}50`
                          }}
                        >
                          <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Projects Section
const ProjectsSection = ({ projects }) => {
  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-green-500 glow-text">
              Featured Projects
            </span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects?.map((project) => (
              <div key={project.id} className="project-card neon-card bg-gray-900/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl overflow-hidden group">
                {project.image_url && (
                  <div className="relative overflow-hidden">
                    <img 
                      src={project.image_url} 
                      alt={project.title}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                )}
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech_stack?.map((tech, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1 text-xs bg-gray-800 text-cyan-300 rounded-full border border-cyan-500/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    {project.github_url && (
                      <a 
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 neon-button-small text-center py-2 px-4 border border-gray-600 text-gray-400 rounded-lg text-sm"
                      >
                        Code
                      </a>
                    )}
                    {project.live_url && (
                      <a 
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 neon-button-small text-center py-2 px-4 border border-cyan-500 text-cyan-400 rounded-lg text-sm"
                      >
                        Live Demo
                      </a>
                    )}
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

// Contact Section
const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await axios.post(`${API}/contact`, formData);
      setSubmitMessage('Message sent successfully! I\'ll get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setSubmitMessage('Failed to send message. Please try again.');
      console.error('Contact form error:', error);
    }
    
    setIsSubmitting(false);
    setTimeout(() => setSubmitMessage(''), 5000);
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-500 glow-text">
              Get In Touch
            </span>
          </h2>

          <div className="neon-card bg-gray-900/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="neon-input w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-cyan-500 focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="neon-input w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-cyan-500 focus:outline-none transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="neon-input w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-cyan-500 focus:outline-none transition-colors"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="neon-input w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:border-cyan-500 focus:outline-none transition-colors resize-none"
                  placeholder="Your message..."
                ></textarea>
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="neon-button-pink px-8 py-4 bg-transparent border-2 border-pink-500 text-pink-400 font-semibold uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>

              {submitMessage && (
                <div className={`text-center p-4 rounded-lg ${
                  submitMessage.includes('success') 
                    ? 'bg-green-500/20 border border-green-500/50 text-green-400' 
                    : 'bg-red-500/20 border border-red-500/50 text-red-400'
                }`}>
                  {submitMessage}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

// Main App Component
const App = () => {
  const [profile, setProfile] = useState(null);
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Initialize default data first
        await axios.post(`${API}/initialize`);
        
        // Then fetch the data
        const [profileRes, skillsRes, projectsRes] = await Promise.all([
          axios.get(`${API}/profile`),
          axios.get(`${API}/skills`),
          axios.get(`${API}/projects`)
        ]);

        setProfile(profileRes.data);
        setSkills(skillsRes.data);
        setProjects(projectsRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="App">
      <BrowserRouter>
        <div className="bg-black min-h-screen text-white overflow-x-hidden">
          <Navigation />
          <HeroSection profile={profile} />
          <AboutSection profile={profile} />
          <SkillsSection skills={skills} />
          <ProjectsSection projects={projects} />
          <ContactSection />
          
          {/* Footer */}
          <footer className="py-8 border-t border-gray-800">
            <div className="container mx-auto px-6 text-center">
              <p className="text-gray-400">
                © 2025 Christoffer Joakim Ahlberg. Built with ⚡ and neon dreams.
              </p>
            </div>
          </footer>
        </div>
      </BrowserRouter>
    </div>
  );
};

export default App;
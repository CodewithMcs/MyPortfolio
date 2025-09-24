import  { useState, useEffect } from 'react';
import { 
  Code, 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  ExternalLink,
  ChevronDown,
  Menu,
  X,
  Database,
  Server,
  Globe,
  
} from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const skills = {
    frontend: [
      { name: 'React', level: 90 },
      { name: 'TypeScript', level: 85 },
      { name: 'Next.js', level: 88 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'JavaScript', level: 90 },
      { name: 'Vue.js', level: 75 }
    ],
    backend: [
      { name: 'Node.js', level: 88 },
      { name: 'Python', level: 82 },
      { name: 'Express.js', level: 85 },
      { name: 'MongoDB', level: 80 },
      { name: 'PostgreSQL', level: 78 },
      { name: 'REST APIs', level: 90 }
    ],
    tools: [
      { name: 'Git', level: 85 },
      { name: 'Docker', level: 75 },
      { name: 'AWS', level: 70 },
      { name: 'Firebase', level: 80 },
      { name: 'Vercel', level: 85 },
      { name: 'Figma', level: 70 }
    ]
  };

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with payment integration, inventory management, and admin dashboard.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
      demoUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task management application with real-time updates, team collaboration, and progress tracking.',
      technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Socket.io'],
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
      demoUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for social media management with data visualization and automated reporting.',
      technologies: ['Vue.js', 'Python', 'FastAPI', 'Chart.js'],
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800',
      demoUrl: '#',
      githubUrl: '#'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-white cursor-none overflow-x-hidden">
      {/* Custom Cursor */}
      <div
        className={`fixed top-0 left-0 w-6 h-6 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full pointer-events-none z-50 transition-all duration-300 ${
          isHovering ? 'scale-150 opacity-80' : 'scale-100 opacity-60'
        }`}
        style={{
          transform: `translate(${mousePosition.x - 12}px, ${mousePosition.y - 12}px)`,
        }}
      />
      <div
        className="fixed top-0 left-0 w-1 h-1 bg-white rounded-full pointer-events-none z-50"
        style={{
          transform: `translate(${mousePosition.x - 2}px, ${mousePosition.y - 2}px)`,
        }}
      />

      {/* Floating Particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-cyan-400/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${10 + Math.random() * 20}s`,
            }}
          />
        ))}
      </div>
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm border-b border-slate-800 z-40 animate-slide-down">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-xl font-bold text-cyan-400 animate-pulse-glow"> &lt;&gt;</div>
             
            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="flex space-x-8">
                {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={() => setIsHovering(false)}
                    className={`px-3 py-2 text-sm font-medium transition-colors duration-200 capitalize ${
                      activeSection === item
                        ? 'text-cyan-400 border-b-2 border-cyan-400'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                className="p-2 text-slate-300 hover:text-white"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden animate-slide-down">
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-slate-800 rounded-b-lg">
                {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={() => setIsHovering(false)}
                    className="block px-3 py-2 text-sm font-medium text-slate-300 hover:text-white capitalize w-full text-left"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-emerald-500/10 animate-gradient-shift"></div>
        </div>
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8">
          <div className="animate-hero-entrance">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-white animate-type-writer">Hi, I'm </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400 animate-gradient-text">
                M Sathish
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in-delayed">
              Fullstack Developer crafting exceptional digital experiences with modern technologies
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => scrollToSection('projects')}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white font-medium rounded-lg hover:from-cyan-600 hover:to-emerald-600 transform hover:scale-110 hover:shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 animate-bounce-in"
              >
                View My Work
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                className="px-8 py-3 border-2 border-cyan-400 text-cyan-400 font-medium rounded-lg hover:bg-cyan-400 hover:text-slate-900 transform hover:scale-110 hover:shadow-2xl hover:shadow-cyan-400/25 transition-all duration-300 animate-bounce-in-delayed"
              >
                Get In Touch
              </button>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-slow">
          <ChevronDown className="text-cyan-400" size={32} />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 animate-fade-in-scroll">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-slide-up">About Me</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-emerald-400 mx-auto rounded-full animate-expand"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-80 h-80 mx-auto bg-gradient-to-br from-cyan-400/20 to-emerald-400/20 rounded-full flex items-center justify-center animate-float-slow hover:scale-110 transition-transform duration-500">
                <Code size={120} className="text-cyan-400 animate-spin-slow" />
              </div>
            </div>
            
            <div className="space-y-6 animate-slide-in-right">
              <h3 className="text-2xl font-bold text-cyan-400">Passionate Fullstack Developer</h3>
              <p className="text-lg text-slate-300 leading-relaxed">
                With over 3 years of experience in fullstack development, I specialize in creating 
                robust web applications that deliver exceptional user experiences. My expertise spans 
                across modern frontend frameworks and backend technologies.
              </p>
              <p className="text-lg text-slate-300 leading-relaxed">
                I'm passionate about writing clean, maintainable code and staying up-to-date with the 
                latest industry trends. Whether it's building responsive UIs or designing scalable APIs, 
                I bring dedication and innovation to every project.
              </p>
              
              <div className="grid grid-cols-2 gap-4 pt-6">
                <div className="text-center p-4 bg-slate-800 rounded-lg hover:bg-slate-700 transition-all duration-300 hover:scale-105 animate-count-up">
                  <div className="text-3xl font-bold text-cyan-400">15+</div>
                  <div className="text-slate-300">Projects Completed</div>
                </div>
                <div className="text-center p-4 bg-slate-800 rounded-lg hover:bg-slate-700 transition-all duration-300 hover:scale-105 animate-count-up-delayed">
                  <div className="text-3xl font-bold text-emerald-400">3+</div>
                  <div className="text-slate-300">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-slate-800/50 px-4 sm:px-6 lg:px-8 animate-fade-in-scroll">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-slide-up">Skills & Technologies</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-emerald-400 mx-auto rounded-full animate-expand"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Frontend Skills */}
            <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 hover:border-cyan-400/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-400/10 animate-slide-in-left">
              <div className="flex items-center mb-6">
                <Globe className="text-cyan-400 mr-3 animate-spin-slow" size={28} />
                <h3 className="text-xl font-bold">Frontend</h3>
              </div>
              <div className="space-y-4">
                {skills.frontend.map((skill, index) => (
                  <div key={index} className="animate-slide-in-stagger" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-300">{skill.name}</span>
                      <span className="text-cyan-400">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-cyan-400 to-emerald-400 h-2 rounded-full transition-all duration-2000 animate-skill-bar"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Backend Skills */}
            <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 hover:border-emerald-400/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-emerald-400/10 animate-slide-in-up">
              <div className="flex items-center mb-6">
                <Server className="text-emerald-400 mr-3 animate-pulse" size={28} />
                <h3 className="text-xl font-bold">Backend</h3>
              </div>
              <div className="space-y-4">
                {skills.backend.map((skill, index) => (
                  <div key={index} className="animate-slide-in-stagger" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-300">{skill.name}</span>
                      <span className="text-emerald-400">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-emerald-400 to-cyan-400 h-2 rounded-full transition-all duration-2000 animate-skill-bar"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools & Others */}
            <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 hover:border-yellow-400/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-yellow-400/10 animate-slide-in-right">
              <div className="flex items-center mb-6">
                <Database className="text-yellow-400 mr-3 animate-bounce-slow" size={28} />
                <h3 className="text-xl font-bold">Tools & Others</h3>
              </div>
              <div className="space-y-4">
                {skills.tools.map((skill, index) => (
                  <div key={index} className="animate-slide-in-stagger" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-300">{skill.name}</span>
                      <span className="text-yellow-400">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-yellow-400 to-orange-400 h-2 rounded-full transition-all duration-2000 animate-skill-bar"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 animate-fade-in-scroll">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-slide-up">Featured Projects</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-emerald-400 mx-auto rounded-full animate-expand"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div 
                key={index} 
                className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 hover:border-cyan-400/50 transition-all duration-500 hover:transform hover:scale-110 hover:shadow-2xl hover:shadow-cyan-400/20 animate-project-card"
                style={{ animationDelay: `${index * 0.2}s` }}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-500 hover:scale-125"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent hover:from-slate-900/60 transition-all duration-300"></div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-cyan-400">{project.title}</h3>
                  <p className="text-slate-300 mb-4 leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-slate-700 text-cyan-400 text-xs rounded-full hover:bg-cyan-400 hover:text-slate-900 transition-all duration-300 animate-tech-tag"
                        style={{ animationDelay: `${techIndex * 0.1}s` }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-3">
                    <a
                      href={project.demoUrl}
                      onMouseEnter={() => setIsHovering(true)}
                      onMouseLeave={() => setIsHovering(false)}
                      className="flex items-center gap-2 px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 hover:scale-110 hover:shadow-lg transition-all duration-300 text-sm"
                    >
                      <ExternalLink size={16} />
                      Demo
                    </a>
                    <a
                      href={project.githubUrl}
                      onMouseEnter={() => setIsHovering(true)}
                      onMouseLeave={() => setIsHovering(false)}
                      className="flex items-center gap-2 px-4 py-2 border border-slate-600 text-slate-300 rounded-lg hover:border-slate-500 hover:scale-110 hover:shadow-lg transition-all duration-300 text-sm"
                    >
                      <Github size={16} />
                      Code
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-slate-800/50 px-4 sm:px-6 lg:px-8 animate-fade-in-scroll">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-slide-up">Get In Touch</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-emerald-400 mx-auto rounded-full animate-expand"></div>
            <p className="text-xl text-slate-300 mt-6">
              Let's work together to bring your ideas to life
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8 animate-slide-in-left">
              <div className="flex items-center space-x-4 p-4 bg-slate-800 rounded-lg hover:bg-slate-700 transition-all duration-300 hover:scale-105 animate-contact-item">
                <Mail className="text-cyan-400" size={24} />
                <div>
                  <h4 className="font-medium">Email</h4>
                  <p className="text-slate-300">sathish.dev@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 p-4 bg-slate-800 rounded-lg hover:bg-slate-700 transition-all duration-300 hover:scale-105 animate-contact-item" style={{ animationDelay: '0.1s' }}>
                <Phone className="text-emerald-400" size={24} />
                <div>
                  <h4 className="font-medium">Phone</h4>
                  <p className="text-slate-300">+91 9876543210</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 p-4 bg-slate-800 rounded-lg hover:bg-slate-700 transition-all duration-300 hover:scale-105 animate-contact-item" style={{ animationDelay: '0.2s' }}>
                <MapPin className="text-yellow-400" size={24} />
                <div>
                  <h4 className="font-medium">Location</h4>
                  <p className="text-slate-300">Chennai, India</p>
                </div>
              </div>

              <div className="flex space-x-4 pt-6">
                <a 
                  href="#" 
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  className="p-3 bg-slate-700 hover:bg-cyan-500 rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-lg animate-social-icon"
                >
                  <Github size={24} />
                </a>
                <a 
                  href="#" 
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  className="p-3 bg-slate-700 hover:bg-blue-500 rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-lg animate-social-icon"
                  style={{ animationDelay: '0.1s' }}
                >
                  <Linkedin size={24} />
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <form className="space-y-6 animate-slide-in-right">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-cyan-400 text-white placeholder-slate-400"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-cyan-400 text-white placeholder-slate-400"
                />
              </div>
              <div>
                <textarea
                  rows={5}
                  placeholder="Your Message"
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-cyan-400 text-white placeholder-slate-400 resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                className="w-full px-6 py-3 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white font-medium rounded-lg hover:from-cyan-600 hover:to-emerald-600 transform hover:scale-110 hover:shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 animate-pulse-button"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center border-t border-slate-800 animate-fade-in">
        <p className="text-slate-400">
          © 2025 M Sathish. Built with React & Tailwind CSS.
        </p>
      </footer>

      <style>{`
        @keyframes hero-entrance {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-down {
          0% {
            opacity: 0;
            transform: translateY(-20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-up {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-in-left {
          0% {
            opacity: 0;
            transform: translateX(-50px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slide-in-right {
          0% {
            opacity: 0;
            transform: translateX(50px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slide-in-up {
          0% {
            opacity: 0;
            transform: translateY(50px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes float-slow {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(5deg);
          }
        }

        @keyframes spin-slow {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes pulse-glow {
          0%, 100% {
            text-shadow: 0 0 5px rgba(6, 182, 212, 0.5);
          }
          50% {
            text-shadow: 0 0 20px rgba(6, 182, 212, 0.8), 0 0 30px rgba(6, 182, 212, 0.6);
          }
        }

        @keyframes gradient-shift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes gradient-text {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes type-writer {
          0% {
            width: 0;
          }
          100% {
            width: 100%;
          }
        }

        @keyframes expand {
          0% {
            width: 0;
          }
          100% {
            width: 5rem;
          }
        }

        @keyframes skill-bar {
          0% {
            width: 0;
          }
          100% {
            width: var(--skill-width);
          }
        }

        @keyframes fade-in {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }

        @keyframes bounce-in {
          0% {
            opacity: 0;
            transform: scale(0.3);
          }
          50% {
            opacity: 1;
            transform: scale(1.05);
          }
          70% {
            transform: scale(0.9);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-hero-entrance {
          animation: hero-entrance 1s ease-out;
        }

        .animate-slide-down {
          animation: slide-down 0.5s ease-out;
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out;
        }

        .animate-slide-in-left {
          animation: slide-in-left 0.8s ease-out;
        }

        .animate-slide-in-right {
          animation: slide-in-right 0.8s ease-out;
        }

        .animate-slide-in-up {
          animation: slide-in-up 0.8s ease-out;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: float-slow 4s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }

        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }

        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }

        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: gradient-shift 8s ease infinite;
        }

        .animate-gradient-text {
          background-size: 200% 200%;
          animation: gradient-text 3s ease infinite;
        }

        .animate-type-writer {
          overflow: hidden;
          white-space: nowrap;
          animation: type-writer 2s steps(8) 1s both;
        }

        .animate-expand {
          animation: expand 1s ease-out 0.5s both;
        }

        .animate-skill-bar {
          animation: skill-bar 2s ease-out 0.5s both;
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .animate-fade-in-delayed {
          animation: fade-in 1s ease-out 0.5s both;
        }

        .animate-bounce-in {
          animation: bounce-in 0.8s ease-out 1s both;
        }

        .animate-bounce-in-delayed {
          animation: bounce-in 0.8s ease-out 1.2s both;
        }

        .animate-count-up {
          animation: bounce-in 0.8s ease-out 0.5s both;
        }

        .animate-count-up-delayed {
          animation: bounce-in 0.8s ease-out 0.7s both;
        }

        .animate-slide-in-stagger {
          animation: slide-in-left 0.6s ease-out both;
        }

        .animate-project-card {
          animation: slide-in-up 0.8s ease-out both;
        }

        .animate-tech-tag {
          animation: bounce-in 0.5s ease-out both;
        }

        .animate-contact-item {
          animation: slide-in-left 0.6s ease-out both;
        }

        .animate-social-icon {
          animation: bounce-in 0.6s ease-out both;
        }

        .animate-pulse-button {
          animation: pulse-glow 2s ease-in-out infinite;
        }

        .animate-fade-in-scroll {
          animation: fade-in 1s ease-out;
        }

        html {
          scroll-behavior: smooth;
        }

        * {
          cursor: none !important;
        }

        a, button, input, textarea {
          cursor: none !important;
        }
      `}</style>
    </div>
  );
}

export default App;
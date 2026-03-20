import  { useState, useEffect, useRef } from 'react';
import {
  Code,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  ChevronDown,
  Menu,
  X,
  Database,
  Server,
  Globe,
  Briefcase,
  GraduationCap,
  MessageCircle,
  Car,
  Plane,
  Film,
  Send,
  CheckCircle,
  AlertCircle,
  Loader2,
} from 'lucide-react';

declare global {
  interface Window {
    emailjs: {
      init: (userId: string) => void;
      sendForm: (serviceId: string, templateId: string, form: HTMLFormElement) => Promise<{ status: number; text: string }>;
    };
  }
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isHovering, setIsHovering] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [showPopup, setShowPopup] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [formTouched, setFormTouched] = useState<Record<string, boolean>>({});
  const formRef = useRef<HTMLFormElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const dot = cursorDotRef.current;

    const handleMouseMove = (e: MouseEvent) => {
      if (cursor) {
        cursor.style.transform = `translate(${e.clientX - 12}px, ${e.clientY - 12}px)`;
      }
      if (dot) {
        dot.style.transform = `translate(${e.clientX - 2}px, ${e.clientY - 2}px)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'skills', 'projects', 'contact'];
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

    // Initialize EmailJS
    if (window.emailjs) {
      window.emailjs.init('TNzDjkcFgaKOX9w89');
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowPopup(false);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const validateField = (name: string, value: string): string => {
    switch (name) {
      case 'user_name':
        if (!value.trim()) return 'Name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        return '';
      case 'user_email':
        if (!value.trim()) return 'Email is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email';
        return '';
      case 'title':
        if (!value.trim()) return 'Subject is required';
        return '';
      case 'message':
        if (!value.trim()) return 'Message is required';
        if (value.trim().length < 10) return 'Message must be at least 10 characters';
        return '';
      default:
        return '';
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormTouched(prev => ({ ...prev, [name]: true }));
    setFormErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (formTouched[name]) {
      setFormErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    const form = formRef.current;
    const formData = new FormData(form);
    const errors: Record<string, string> = {};
    const touched: Record<string, boolean> = {};

    ['user_name', 'user_email', 'title', 'message'].forEach(field => {
      touched[field] = true;
      errors[field] = validateField(field, (formData.get(field) as string) || '');
    });

    setFormTouched(touched);
    setFormErrors(errors);

    if (Object.values(errors).some(err => err)) return;

    setFormStatus('sending');

    // Send admin email + auto-reply to user
    Promise.all([
      window.emailjs.sendForm('service_4jboy6s', 'template_0mp74o6', form),
      window.emailjs.sendForm('service_4jboy6s', 'template_za1zs87', form),
    ])
      .then(() => {
        setFormStatus('success');
        setShowPopup(true);
        form.reset();
        setFormErrors({});
        setFormTouched({});
        setTimeout(() => setFormStatus('idle'), 4000);
      })
      .catch(() => {
        setFormStatus('error');
        setTimeout(() => setFormStatus('idle'), 4000);
      });
  };

  const skills = {
    frontend: [
      { name: 'React.js', level: 85 },
      { name: 'Angular', level: 70 },
      { name: 'JavaScript', level: 90 },
      { name: 'jQuery', level: 80 },
      { name: 'HTML & CSS', level: 92 },
      { name: 'Bootstrap', level: 85 }
    ],
    backend: [
      { name: 'Node.js', level: 90 },
      { name: 'Express.js', level: 88 },
      { name: 'REST APIs', level: 90 },
      { name: 'MongoDB', level: 82 },
      { name: 'MySQL', level: 80 },
      { name: 'Firebase', level: 78 }
    ],
    tools: [
      { name: 'Git', level: 85 },
      { name: 'Meta WhatsApp API', level: 88 },
      { name: 'EJS Templates', level: 82 },
      { name: 'Postman', level: 85 },
      { name: 'VS Code', level: 90 },
      { name: 'Payment Gateways', level: 78 }
    ]
  };

  const projects = [
    {
      title: 'WhatsApp Chatbot Backend',
      description: 'Developed a WhatsApp chatbot using Node.js, integrating Meta WhatsApp Business API and third-party APIs for automated interactions, scheduling, and real-time notifications with admin and user panels.',
      technologies: ['Node.js', 'Meta API', 'MySQL', 'REST APIs'],
      image: 'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=800',
      icon: MessageCircle,
      iconColor: 'text-green-400',
      iconBg: 'bg-green-400/10 border-green-400/30',
      label: 'WhatsApp Bot',
    },
    {
      title: 'Taxi Booking Platform',
      description: 'Built the frontend of a taxi booking system with admin panel, web panel, and booking panel using Node.js, Express, and EJS. Contributed to backend API integration and responsive UI design.',
      technologies: ['Node.js', 'Express', 'EJS', 'Bootstrap'],
      image: 'https://images.pexels.com/photos/2526128/pexels-photo-2526128.jpeg?auto=compress&cs=tinysrgb&w=800',
      icon: Car,
      iconColor: 'text-cyan-400',
      iconBg: 'bg-cyan-400/10 border-cyan-400/30',
      label: 'Web App',
    },
    {
      title: 'Drone Booking Service',
      description: 'Developed the complete backend for a drone booking platform for farmers, with RESTful APIs supporting booking workflows, real-time chat, payment gateway, and Firebase push notifications.',
      technologies: ['Node.js', 'Firebase', 'REST APIs', 'Payment Gateway'],
      image: 'https://images.pexels.com/photos/442587/pexels-photo-442587.jpeg?auto=compress&cs=tinysrgb&w=800',
      icon: Plane,
      iconColor: 'text-emerald-400',
      iconBg: 'bg-emerald-400/10 border-emerald-400/30',
      label: 'Web App',
    },
    {
      title: 'Cinema Platform',
      description: 'Built scalable backend for a cinema platform where talent can create profiles, get approved by admins, and be hired for movie projects. Includes real-time chat, payments, and Firebase notifications.',
      technologies: ['Node.js', 'MySQL', 'Firebase', 'REST APIs'],
      image: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=800',
      icon: Film,
      iconColor: 'text-yellow-400',
      iconBg: 'bg-yellow-400/10 border-yellow-400/30',
      label: 'Web App',
    }
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-white cursor-none overflow-x-hidden">
      {/* Custom Cursor */}
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 w-6 h-6 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full pointer-events-none z-50 ${
          isHovering ? 'scale-150 opacity-80' : 'scale-100 opacity-60'
        }`}
        style={{ willChange: 'transform', transition: 'scale 0.2s, opacity 0.2s' }}
      />
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-1 h-1 bg-white rounded-full pointer-events-none z-50"
        style={{ willChange: 'transform' }}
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
            <div className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400 animate-pulse-glow">Sathish M</div>
             
            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="flex space-x-8">
                {['home', 'about', 'experience', 'skills', 'projects', 'contact'].map((item) => (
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
                {['home', 'about', 'experience', 'skills', 'projects', 'contact'].map((item) => (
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
                Sathish M
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in-delayed">
              Software Developer specializing in Node.js & React.js — building robust backends and seamless digital experiences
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
              <h3 className="text-2xl font-bold text-cyan-400">Passionate Software Developer</h3>
              <p className="text-lg text-slate-300 leading-relaxed">
                Backend Developer at Hepto Technologies with expertise in Node.js and React.js.
                I specialize in building WhatsApp chatbots, scalable REST APIs, and full-stack web
                applications that deliver real business value.
              </p>
              <p className="text-lg text-slate-300 leading-relaxed">
                From developing chatbot backends with Meta's WhatsApp Business API to building
                complete booking platforms and cinema portals, I thrive on challenges and deliver
                high-quality results. I'm passionate about clean code, seamless integrations, and
                creating solutions that work at scale.
              </p>
              
              <div className="grid grid-cols-2 gap-4 pt-6">
                <div className="text-center p-4 bg-slate-800 rounded-lg hover:bg-slate-700 transition-all duration-300 hover:scale-105 animate-count-up">
                  <div className="text-3xl font-bold text-cyan-400">10+</div>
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

      {/* Experience & Education Section */}
      <section id="experience" className="py-20 bg-slate-800/50 px-4 sm:px-6 lg:px-8 animate-fade-in-scroll">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-slide-up">Experience & Education</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-emerald-400 mx-auto rounded-full animate-expand"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Experience */}
            <div className="animate-slide-in-left">
              <div className="flex items-center mb-8">
                <Briefcase className="text-cyan-400 mr-3" size={28} />
                <h3 className="text-2xl font-bold">Experience</h3>
              </div>
              <div className="space-y-8">
                <div className="relative pl-8 border-l-2 border-cyan-400/30">
                  <div className="absolute -left-2.5 top-0 w-5 h-5 bg-cyan-400 rounded-full"></div>
                  <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105">
                    <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                      <h4 className="text-lg font-bold text-cyan-400">Backend Developer</h4>
                      <span className="text-sm text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full">May 2023 - Present</span>
                    </div>
                    <p className="text-slate-400 mb-3 font-medium">Hepto Technologies</p>
                    <ul className="text-slate-300 space-y-2 text-sm">
                      <li>Developed WhatsApp chatbots using Meta's platform and third-party APIs</li>
                      <li>Built robust backend systems with seamless front-end integration</li>
                      <li>Collaborated with cross-functional teams to deliver scalable solutions</li>
                    </ul>
                  </div>
                </div>

                <div className="relative pl-8 border-l-2 border-cyan-400/30">
                  <div className="absolute -left-2.5 top-0 w-5 h-5 bg-slate-600 rounded-full border-2 border-cyan-400"></div>
                  <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105">
                    <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                      <h4 className="text-lg font-bold text-cyan-400">Trainee</h4>
                      <span className="text-sm text-slate-400 bg-slate-700 px-3 py-1 rounded-full">Nov 2022 - Apr 2023</span>
                    </div>
                    <p className="text-slate-400 mb-3 font-medium">PCS Technology</p>
                    <ul className="text-slate-300 space-y-2 text-sm">
                      <li>Hands-on training in React.js and Node.js web development</li>
                      <li>Built proficiency in HTML, JavaScript, and full-stack workflows</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="animate-slide-in-right">
              <div className="flex items-center mb-8">
                <GraduationCap className="text-emerald-400 mr-3" size={28} />
                <h3 className="text-2xl font-bold">Education</h3>
              </div>
              <div className="space-y-8">
                <div className="relative pl-8 border-l-2 border-emerald-400/30">
                  <div className="absolute -left-2.5 top-0 w-5 h-5 bg-emerald-400 rounded-full"></div>
                  <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-emerald-400/50 transition-all duration-300 hover:scale-105">
                    <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                      <h4 className="text-lg font-bold text-emerald-400">BCA</h4>
                      <span className="text-sm text-slate-400 bg-slate-700 px-3 py-1 rounded-full">2019 - 2022</span>
                    </div>
                    <p className="text-slate-400 mb-1 font-medium">JP College of Arts and Science, Aagarakattu</p>
                    <p className="text-cyan-400 text-sm">CGPA: 75%</p>
                  </div>
                </div>

                <div className="relative pl-8 border-l-2 border-emerald-400/30">
                  <div className="absolute -left-2.5 top-0 w-5 h-5 bg-slate-600 rounded-full border-2 border-emerald-400"></div>
                  <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-emerald-400/50 transition-all duration-300 hover:scale-105">
                    <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                      <h4 className="text-lg font-bold text-emerald-400">HSC</h4>
                      <span className="text-sm text-slate-400 bg-slate-700 px-3 py-1 rounded-full">2018 - 2019</span>
                    </div>
                    <p className="text-slate-400 mb-1 font-medium">Punitha Arulappar HSS, Avudayanoor</p>
                    <p className="text-cyan-400 text-sm">CGPA: 70.25%</p>
                  </div>
                </div>

                <div className="relative pl-8 border-l-2 border-emerald-400/30">
                  <div className="absolute -left-2.5 top-0 w-5 h-5 bg-slate-600 rounded-full border-2 border-emerald-400"></div>
                  <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-emerald-400/50 transition-all duration-300 hover:scale-105">
                    <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                      <h4 className="text-lg font-bold text-emerald-400">SSLC</h4>
                      <span className="text-sm text-slate-400 bg-slate-700 px-3 py-1 rounded-full">2016 - 2017</span>
                    </div>
                    <p className="text-slate-400 mb-1 font-medium">Punitha Arulappar HSS, Avudayanoor</p>
                    <p className="text-cyan-400 text-sm">CGPA: 82%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 animate-fade-in-scroll">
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
      <section id="projects" className="py-20 bg-slate-800/50 px-4 sm:px-6 lg:px-8 animate-fade-in-scroll">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-slide-up">Featured Projects</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-emerald-400 mx-auto rounded-full animate-expand"></div>
          </div>

          <div className="space-y-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`group relative bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-cyan-400/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-400/10 animate-project-card ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex flex-col md:flex`}
                style={{ animationDelay: `${index * 0.2}s` }}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                {/* Project Image Side */}
                <div className="relative md:w-2/5 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-56 md:h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-slate-900/90 via-slate-900/40 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <div className={`p-2.5 rounded-xl border backdrop-blur-sm ${project.iconBg}`}>
                      <project.icon size={22} className={project.iconColor} />
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 md:hidden">
                    <span className="text-xs font-mono text-cyan-400 bg-slate-900/80 px-3 py-1 rounded-full backdrop-blur-sm">
                      0{index + 1}
                    </span>
                  </div>
                </div>

                {/* Project Content Side */}
                <div className="md:w-3/5 p-6 md:p-8 flex flex-col justify-center relative">
                  {/* Project Number */}
                  <span className="hidden md:block absolute top-6 right-8 text-6xl font-bold text-slate-700/50 group-hover:text-cyan-400/10 transition-colors duration-500">
                    0{index + 1}
                  </span>

                  {/* Icon Badge */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2 rounded-lg border ${project.iconBg}`}>
                      <project.icon size={20} className={project.iconColor} />
                    </div>
                    <span className={`text-xs font-semibold uppercase tracking-wider ${project.iconColor}`}>
                      {project.label}
                    </span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 mb-5 leading-relaxed text-sm md:text-base">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1.5 bg-slate-700/80 text-cyan-400 text-xs font-medium rounded-lg border border-slate-600/50 hover:bg-cyan-400 hover:text-slate-900 hover:border-cyan-400 transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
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
                  <p className="text-slate-300">sathishmohan826@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 p-4 bg-slate-800 rounded-lg hover:bg-slate-700 transition-all duration-300 hover:scale-105 animate-contact-item" style={{ animationDelay: '0.1s' }}>
                <Phone className="text-emerald-400" size={24} />
                <div>
                  <h4 className="font-medium">Phone</h4>
                  <p className="text-slate-300">+91 6379982716</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 p-4 bg-slate-800 rounded-lg hover:bg-slate-700 transition-all duration-300 hover:scale-105 animate-contact-item" style={{ animationDelay: '0.2s' }}>
                <MapPin className="text-yellow-400" size={24} />
                <div>
                  <h4 className="font-medium">Location</h4>
                  <p className="text-slate-300">Tenkasi, Tamil Nadu, India</p>
                </div>
              </div>

              <div className="flex space-x-4 pt-6">
                <a
                  href="https://linkedin.com/in/mcsathish"
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  className="p-3 bg-slate-700 hover:bg-blue-500 rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-lg animate-social-icon"
                >
                  <Linkedin size={24} />
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5 animate-slide-in-right" noValidate>
              <div>
                <input
                  type="text"
                  name="user_name"
                  placeholder="Your Name"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  className={`w-full px-4 py-3 bg-slate-700 border rounded-lg focus:outline-none focus:ring-1 text-white placeholder-slate-400 transition-all duration-300 ${
                    formTouched.user_name && formErrors.user_name
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-500/50'
                      : formTouched.user_name && !formErrors.user_name
                      ? 'border-green-500 focus:border-green-500 focus:ring-green-500/50'
                      : 'border-slate-600 focus:border-cyan-400 focus:ring-cyan-400/50'
                  }`}
                />
                {formTouched.user_name && formErrors.user_name && (
                  <p className="mt-1.5 text-sm text-red-400 flex items-center gap-1.5 animate-slide-down">
                    <AlertCircle size={14} /> {formErrors.user_name}
                  </p>
                )}
              </div>
              <div>
                <input
                  type="email"
                  name="user_email"
                  placeholder="Your Email"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  className={`w-full px-4 py-3 bg-slate-700 border rounded-lg focus:outline-none focus:ring-1 text-white placeholder-slate-400 transition-all duration-300 ${
                    formTouched.user_email && formErrors.user_email
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-500/50'
                      : formTouched.user_email && !formErrors.user_email
                      ? 'border-green-500 focus:border-green-500 focus:ring-green-500/50'
                      : 'border-slate-600 focus:border-cyan-400 focus:ring-cyan-400/50'
                  }`}
                />
                {formTouched.user_email && formErrors.user_email && (
                  <p className="mt-1.5 text-sm text-red-400 flex items-center gap-1.5 animate-slide-down">
                    <AlertCircle size={14} /> {formErrors.user_email}
                  </p>
                )}
              </div>
              <div>
                <input
                  type="text"
                  name="title"
                  placeholder="Subject"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  className={`w-full px-4 py-3 bg-slate-700 border rounded-lg focus:outline-none focus:ring-1 text-white placeholder-slate-400 transition-all duration-300 ${
                    formTouched.title && formErrors.title
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-500/50'
                      : formTouched.title && !formErrors.title
                      ? 'border-green-500 focus:border-green-500 focus:ring-green-500/50'
                      : 'border-slate-600 focus:border-cyan-400 focus:ring-cyan-400/50'
                  }`}
                />
                {formTouched.title && formErrors.title && (
                  <p className="mt-1.5 text-sm text-red-400 flex items-center gap-1.5 animate-slide-down">
                    <AlertCircle size={14} /> {formErrors.title}
                  </p>
                )}
              </div>
              <div>
                <textarea
                  rows={5}
                  name="message"
                  placeholder="Your Message"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  className={`w-full px-4 py-3 bg-slate-700 border rounded-lg focus:outline-none focus:ring-1 text-white placeholder-slate-400 resize-none transition-all duration-300 ${
                    formTouched.message && formErrors.message
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-500/50'
                      : formTouched.message && !formErrors.message
                      ? 'border-green-500 focus:border-green-500 focus:ring-green-500/50'
                      : 'border-slate-600 focus:border-cyan-400 focus:ring-cyan-400/50'
                  }`}
                ></textarea>
                {formTouched.message && formErrors.message && (
                  <p className="mt-1.5 text-sm text-red-400 flex items-center gap-1.5 animate-slide-down">
                    <AlertCircle size={14} /> {formErrors.message}
                  </p>
                )}
              </div>
              <button
                type="submit"
                disabled={formStatus === 'sending'}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                className={`w-full px-6 py-3 font-medium rounded-lg transform transition-all duration-300 flex items-center justify-center gap-2 ${
                  formStatus === 'error'
                    ? 'bg-red-500 hover:bg-red-600 shadow-red-500/25'
                    : 'bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/25'
                } text-white disabled:opacity-70 disabled:hover:scale-100`}
              >
                {formStatus === 'idle' && <><Send size={18} /> Send Message</>}
                {formStatus === 'sending' && <><Loader2 size={18} className="animate-spin" /> Sending...</>}
                {formStatus === 'error' && <><AlertCircle size={18} /> Failed, Try Again</>}
                {formStatus === 'success' && <><Send size={18} /> Send Message</>}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center border-t border-slate-800 animate-fade-in">
        <p className="text-slate-400">
          © 2025 Sathish M. Built with React & Tailwind CSS.
        </p>
      </footer>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/916379982716"
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        className="fixed bottom-24 right-6 z-40 p-4 bg-green-500 hover:bg-green-600 rounded-full shadow-lg shadow-green-500/30 hover:shadow-green-500/50 hover:scale-110 transition-all duration-300 animate-bounce-slow"
      >
        <svg viewBox="0 0 24 24" width="28" height="28" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>

      {/* Success Popup Modal */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in" onClick={() => setShowPopup(false)}></div>
          <div className="relative z-10 bg-slate-800 border border-slate-700 rounded-2xl p-8 max-w-md w-full shadow-2xl shadow-cyan-500/10 animate-popup-in">
            {/* Close Button */}
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 z-10 p-1 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-all duration-200"
            >
              <X size={20} />
            </button>

            {/* Success Icon */}
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center animate-popup-icon">
                <CheckCircle size={40} className="text-white" />
              </div>
            </div>

            {/* Content */}
            <h3 className="text-2xl font-bold text-center text-white mb-3">Thank You!</h3>
            <p className="text-slate-300 text-center leading-relaxed mb-2">
              Your message has been sent successfully. I'll get back to you within <span className="text-cyan-400 font-semibold">24-72 hours</span>.
            </p>
            <p className="text-slate-400 text-center text-sm mb-6">
              A confirmation email has been sent to your inbox.
            </p>

            {/* Divider */}
            <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-emerald-400 mx-auto rounded-full mb-6"></div>

            {/* Action Button */}
            <button
              onClick={() => setShowPopup(false)}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              className="w-full px-6 py-3 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white font-medium rounded-lg hover:from-cyan-600 hover:to-emerald-600 hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-300"
            >
              Got it!
            </button>
          </div>
        </div>
      )}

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

        @keyframes popup-in {
          0% {
            opacity: 0;
            transform: scale(0.7) translateY(20px);
          }
          60% {
            transform: scale(1.05) translateY(0);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        @keyframes popup-icon {
          0% {
            opacity: 0;
            transform: scale(0) rotate(-45deg);
          }
          60% {
            transform: scale(1.2) rotate(10deg);
          }
          100% {
            opacity: 1;
            transform: scale(1) rotate(0deg);
          }
        }

        .animate-popup-in {
          animation: popup-in 0.5s ease-out;
        }

        .animate-popup-icon {
          animation: popup-icon 0.6s ease-out 0.2s both;
        }

        html {
          scroll-behavior: smooth;
        }

        /* Custom Scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: #0f172a;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #06b6d4, #34d399);
          border-radius: 10px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #22d3ee, #6ee7b7);
        }

        /* Firefox scrollbar */
        html {
          scrollbar-width: thin;
          scrollbar-color: #06b6d4 #0f172a;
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
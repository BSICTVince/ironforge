import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  ArrowRight, 
  Play, 
  Star, 
  Dumbbell, 
  Flame,
  Target,
  Users,
  Trophy,
  Timer,
  ChevronDown,
  Send
} from 'lucide-react';
import axios from 'axios';
import AnimatedSection from '../components/AnimatedSection';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const programs = [
    {
      id: 1,
      title: 'Strength Training',
      description: 'Build muscle and increase power with personalized weight programs',
      image: 'https://images.unsplash.com/photo-1674748596342-8fd299450a71?w=800&q=80',
      icon: Dumbbell,
      featured: true
    },
    {
      id: 2,
      title: 'HIIT Cardio',
      description: 'Burn fat fast with high-intensity interval training sessions',
      image: 'https://images.unsplash.com/photo-1677764110182-6fcbec19f41b?w=800&q=80',
      icon: Flame
    },
    {
      id: 3,
      title: 'Personal Coaching',
      description: 'One-on-one sessions tailored to your specific fitness goals',
      image: 'https://images.unsplash.com/photo-1758875568468-194dfe762ba9?w=800&q=80',
      icon: Target
    },
    {
      id: 4,
      title: 'Group Classes',
      description: 'Motivating group workouts for all fitness levels',
      image: 'https://images.unsplash.com/photo-1549995546-87cb41aa98a4?w=800&q=80',
      icon: Users
    }
  ];

  const workouts = [
    {
      id: 1,
      title: 'Power Lifting',
      description: 'Master compound lifts and build raw strength',
      image: 'https://images.unsplash.com/photo-1674748596342-8fd299450a71?w=800&q=80',
      icon: Trophy
    },
    {
      id: 2,
      title: 'Functional Training',
      description: 'Improve mobility and everyday movement patterns',
      image: 'https://images.unsplash.com/photo-1677764110182-6fcbec19f41b?w=800&q=80',
      icon: Timer
    }
  ];

  const galleryImages = [
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80',
    'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&q=80',
    'https://images.unsplash.com/photo-1558611848-73f7eb4001a1?w=600&q=80',
    'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=600&q=80',
    'https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=600&q=80',
    'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=600&q=80',
    'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&q=80',
    'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80'
  ];

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await axios.post(`${API}/contact`, formData);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#050505]">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        id="home" 
        className="relative h-screen flex items-center justify-center overflow-hidden"
        data-testid="hero-section"
      >
        {/* Parallax Background */}
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: heroY }}
        >
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80')`
            }}
          />
          <div className="absolute inset-0 hero-gradient" />
        </motion.div>

        {/* Web pattern overlay */}
        <div className="absolute inset-0 web-pattern z-10" />

        {/* Hero Content */}
        <motion.div 
          className="relative z-20 text-center px-6 max-w-5xl mx-auto"
          style={{ opacity: heroOpacity }}
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="inline-block px-4 py-2 border border-[#E62429]/50 text-[#E62429] text-sm font-medium tracking-[0.3em] uppercase mb-8">
              Transform Your Body
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-heading font-black text-5xl sm:text-6xl lg:text-8xl uppercase tracking-tighter mb-6 text-white"
            data-testid="hero-title"
          >
            Forge Your <br />
            <span className="text-gradient">Strength</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-[#A1A1AA] text-lg md:text-xl max-w-2xl mx-auto mb-10"
          >
            Elite personal training and customized workout programs. Push your limits, break barriers, and become the strongest version of yourself.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#contact"
              className="btn-skewed bg-[#E62429] hover:bg-[#C41E23] text-white px-10 py-4 font-bold tracking-[0.2em] uppercase transition-all duration-300 glow-red-hover"
              data-testid="hero-join-btn"
            >
              <span>Start Training</span>
            </a>
            <button 
              className="flex items-center gap-3 text-white hover:text-[#E62429] transition-colors group"
              data-testid="hero-tour-btn"
            >
              <span className="w-14 h-14 rounded-full border-2 border-white/30 group-hover:border-[#E62429] flex items-center justify-center transition-colors">
                <Play size={20} className="ml-1" />
              </span>
              <span className="font-medium tracking-wider uppercase text-sm">Watch Demo</span>
            </button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
        >
          <a href="#about" className="flex flex-col items-center gap-2 text-white/50 hover:text-white transition-colors">
            <span className="text-xs tracking-[0.3em] uppercase">Scroll</span>
            <ChevronDown className="animate-bounce" />
          </a>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding" data-testid="about-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div className="relative">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1758875568932-0eefd3e60090?w=800&q=80"
                    alt="Coach Marcus - Personal Trainer"
                    className="w-full h-full object-cover image-zoom"
                  />
                </div>
                {/* Floating Stats Card */}
                <div className="absolute -bottom-8 -right-8 bg-[#161618] border border-white/10 p-6 glass">
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <span className="block font-heading font-black text-4xl text-[#E62429]">12+</span>
                      <span className="text-xs text-[#A1A1AA] uppercase tracking-wider">Years Exp</span>
                    </div>
                    <div className="w-px h-12 bg-white/10" />
                    <div className="text-center">
                      <span className="block font-heading font-black text-4xl text-white">500+</span>
                      <span className="text-xs text-[#A1A1AA] uppercase tracking-wider">Clients</span>
                    </div>
                    <div className="w-px h-12 bg-white/10" />
                    <div className="text-center">
                      <span className="block font-heading font-black text-4xl text-white">100%</span>
                      <span className="text-xs text-[#A1A1AA] uppercase tracking-wider">Dedication</span>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={0.2}>
              <span className="inline-block px-4 py-2 border border-[#E62429]/50 text-[#E62429] text-sm font-medium tracking-[0.3em] uppercase mb-6">
                Meet Your Coach
              </span>
              <h2 className="font-heading font-black text-4xl md:text-5xl uppercase tracking-tight text-white mb-6">
                Coach Marcus <br />
                <span className="text-gradient">Your Transformation Partner</span>
              </h2>
              <p className="text-[#A1A1AA] text-lg leading-relaxed mb-6">
                With over 12 years of experience in professional fitness training, I've helped hundreds of clients transform their bodies and lives. From competitive athletes to fitness beginners, my personalized approach guarantees results.
              </p>
              <p className="text-[#A1A1AA] leading-relaxed mb-8">
                Certified by NASM, ACE, and CrossFit L3, I combine science-based training methods with motivational coaching to help you break through plateaus and achieve goals you never thought possible.
              </p>
              
              {/* Certifications */}
              <div className="flex items-center gap-4 mb-8">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} className="text-[#FFD700] fill-[#FFD700]" />
                  ))}
                </div>
                <span className="text-[#A1A1AA] text-sm">Top Rated Trainer in Los Angeles</span>
              </div>

              <Link
                to="/programs"
                className="inline-flex items-center gap-3 text-white hover:text-[#E62429] transition-colors group font-medium tracking-wider uppercase text-sm"
                data-testid="about-explore-btn"
              >
                View Training Programs
                <ArrowRight className="group-hover:translate-x-2 transition-transform" size={18} />
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Programs Preview Section */}
      <section id="programs" className="section-padding bg-[#0F0F11]" data-testid="programs-section">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection direction="up" className="text-center mb-16">
            <span className="inline-block px-4 py-2 border border-[#E62429]/50 text-[#E62429] text-sm font-medium tracking-[0.3em] uppercase mb-6">
              Training Programs
            </span>
            <h2 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight text-white">
              Train Like A <span className="text-gradient">Champion</span>
            </h2>
          </AnimatedSection>

          <div className="bento-grid">
            {programs.map((program, index) => {
              const Icon = program.icon;
              return (
                <AnimatedSection
                  key={program.id}
                  direction={index % 2 === 0 ? 'left' : 'right'}
                  delay={index * 0.1}
                  className={program.featured ? 'bento-large' : ''}
                >
                  <div 
                    className={`card-hover bg-[#161618] border border-white/5 overflow-hidden group relative h-full ${
                      program.featured ? 'min-h-[500px]' : 'min-h-[300px]'
                    }`}
                    data-testid={`program-card-${program.id}`}
                  >
                    <div className="absolute inset-0">
                      <img
                        src={program.image}
                        alt={program.title}
                        className="card-image w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/50 to-transparent" />
                    </div>
                    <div className="absolute inset-0 flex flex-col justify-end p-8">
                      <div className="w-14 h-14 bg-[#E62429]/20 border border-[#E62429]/50 flex items-center justify-center mb-4">
                        <Icon className="text-[#E62429]" size={24} />
                      </div>
                      <h3 className="font-heading font-bold text-2xl text-white mb-2 uppercase">
                        {program.title}
                      </h3>
                      <p className="text-[#A1A1AA] text-sm">
                        {program.description}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>

          <AnimatedSection direction="up" delay={0.4} className="text-center mt-12">
            <Link
              to="/programs"
              className="btn-skewed bg-[#E62429] hover:bg-[#C41E23] text-white px-10 py-4 font-bold tracking-[0.2em] uppercase transition-all duration-300 glow-red-hover inline-block"
              data-testid="view-all-programs-btn"
            >
              <span>View All Programs</span>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="section-padding" data-testid="gallery-section">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection direction="up" className="text-center mb-16">
            <span className="inline-block px-4 py-2 border border-[#E62429]/50 text-[#E62429] text-sm font-medium tracking-[0.3em] uppercase mb-6">
              The Iron Forge
            </span>
            <h2 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight text-white">
              Where Champions <span className="text-gradient">Train</span>
            </h2>
          </AnimatedSection>

          <div className="gallery-grid">
            {galleryImages.map((image, index) => (
              <AnimatedSection
                key={index}
                direction="scale"
                delay={index * 0.05}
              >
                <div 
                  className="aspect-square overflow-hidden group cursor-pointer spotlight"
                  data-testid={`gallery-image-${index}`}
                >
                  <img
                    src={image}
                    alt={`Gallery ${index + 1}`}
                    className="w-full h-full object-cover image-zoom"
                  />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Workouts Preview */}
      <section id="workouts" className="section-padding bg-[#0F0F11]" data-testid="workouts-section">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection direction="up" className="text-center mb-16">
            <span className="inline-block px-4 py-2 border border-[#E62429]/50 text-[#E62429] text-sm font-medium tracking-[0.3em] uppercase mb-6">
              Workout Programs
            </span>
            <h2 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight text-white">
              Workout <span className="text-gradient">Library</span>
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8">
            {workouts.map((workout, index) => {
              const Icon = workout.icon;
              return (
                <AnimatedSection
                  key={workout.id}
                  direction={index === 0 ? 'left' : 'right'}
                  delay={index * 0.1}
                >
                  <div 
                    className="card-hover bg-[#161618] border border-white/5 overflow-hidden group relative min-h-[400px]"
                    data-testid={`workout-card-${workout.id}`}
                  >
                    <div className="absolute inset-0">
                      <img
                        src={workout.image}
                        alt={workout.title}
                        className="card-image w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/50 to-transparent" />
                    </div>
                    <div className="absolute inset-0 flex flex-col justify-end p-8">
                      <div className="w-14 h-14 bg-[#E62429]/20 border border-[#E62429]/50 flex items-center justify-center mb-4">
                        <Icon className="text-[#E62429]" size={24} />
                      </div>
                      <h3 className="font-heading font-bold text-2xl text-white mb-2 uppercase">
                        {workout.title}
                      </h3>
                      <p className="text-[#A1A1AA] text-sm">
                        {workout.description}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>

          <AnimatedSection direction="up" delay={0.3} className="text-center mt-12">
            <Link
              to="/workouts"
              className="btn-skewed bg-[#E62429] hover:bg-[#C41E23] text-white px-10 py-4 font-bold tracking-[0.2em] uppercase transition-all duration-300 glow-red-hover inline-block"
              data-testid="view-all-workouts-btn"
            >
              <span>Explore All Workouts</span>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding" data-testid="contact-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <AnimatedSection direction="left">
              <span className="inline-block px-4 py-2 border border-[#E62429]/50 text-[#E62429] text-sm font-medium tracking-[0.3em] uppercase mb-6">
                Get Started
              </span>
              <h2 className="font-heading font-black text-4xl md:text-5xl uppercase tracking-tight text-white mb-6">
                Begin Your <span className="text-gradient">Transformation</span>
              </h2>
              <p className="text-[#A1A1AA] text-lg leading-relaxed mb-8">
                Ready to take your fitness to the next level? Contact me for a free consultation and let's create a plan tailored to your goals.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#E62429]/20 border border-[#E62429]/50 flex items-center justify-center flex-shrink-0">
                    <span className="text-[#E62429] font-heading font-bold">01</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Location</h4>
                    <p className="text-[#A1A1AA] text-sm">456 Fitness Boulevard, Los Angeles, CA 90028</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#E62429]/20 border border-[#E62429]/50 flex items-center justify-center flex-shrink-0">
                    <span className="text-[#E62429] font-heading font-bold">02</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Phone</h4>
                    <p className="text-[#A1A1AA] text-sm">+1 (310) 555-1234</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#E62429]/20 border border-[#E62429]/50 flex items-center justify-center flex-shrink-0">
                    <span className="text-[#E62429] font-heading font-bold">03</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Email</h4>
                    <p className="text-[#A1A1AA] text-sm">coach@ironforge.fit</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={0.2}>
              <form onSubmit={handleSubmit} className="bg-[#161618] border border-white/5 p-8" data-testid="contact-form">
                <div className="grid sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm text-[#A1A1AA] mb-2 uppercase tracking-wider">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="form-input w-full"
                      placeholder="Your Name"
                      required
                      data-testid="contact-name-input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-[#A1A1AA] mb-2 uppercase tracking-wider">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="form-input w-full"
                      placeholder="your@email.com"
                      required
                      data-testid="contact-email-input"
                    />
                  </div>
                </div>
                <div className="mb-6">
                  <label className="block text-sm text-[#A1A1AA] mb-2 uppercase tracking-wider">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="form-input w-full"
                    placeholder="+1 (xxx) xxx-xxxx"
                    data-testid="contact-phone-input"
                  />
                </div>
                <div className="mb-6">
                  <label className="block text-sm text-[#A1A1AA] mb-2 uppercase tracking-wider">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="form-input w-full resize-none"
                    placeholder="Tell me about your fitness goals..."
                    required
                    data-testid="contact-message-input"
                  />
                </div>

                {submitStatus === 'success' && (
                  <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 text-green-400 text-sm" data-testid="contact-success">
                    Thanks! I'll get back to you within 24 hours.
                  </div>
                )}
                {submitStatus === 'error' && (
                  <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 text-red-400 text-sm" data-testid="contact-error">
                    Something went wrong. Please try again.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-skewed w-full bg-[#E62429] hover:bg-[#C41E23] text-white py-4 font-bold tracking-[0.2em] uppercase transition-all duration-300 glow-red-hover disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                  data-testid="contact-submit-btn"
                >
                  <span>{isSubmitting ? 'Sending...' : 'Get Free Consultation'}</span>
                  {!isSubmitting && <Send size={18} className="transform skew-x-[10deg]" />}
                </button>
              </form>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

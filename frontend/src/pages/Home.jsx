import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  ArrowRight, 
  Play, 
  Star, 
  Waves, 
  Utensils, 
  Dumbbell,
  SpadeIcon as Spa,
  Mountain,
  Compass,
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

  const amenities = [
    {
      id: 1,
      title: 'Infinity Pool',
      description: 'Breathtaking ocean views from our cliff-edge infinity pool',
      image: 'https://images.unsplash.com/photo-1574728435494-4134e681f687?w=800&q=80',
      icon: Waves,
      featured: true
    },
    {
      id: 2,
      title: 'Fine Dining',
      description: 'World-class cuisine by Michelin-starred chefs',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
      icon: Utensils
    },
    {
      id: 3,
      title: 'Luxury Spa',
      description: 'Rejuvenate with exclusive treatments',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80',
      icon: Spa
    },
    {
      id: 4,
      title: 'Fitness Center',
      description: 'State-of-the-art equipment with personal trainers',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
      icon: Dumbbell
    }
  ];

  const activities = [
    {
      id: 1,
      title: 'Adventure Trails',
      description: 'Explore scenic mountain paths with guided tours',
      image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80',
      icon: Mountain
    },
    {
      id: 2,
      title: 'Water Sports',
      description: 'Kayaking, surfing, and snorkeling adventures',
      image: 'https://images.unsplash.com/photo-1530053969600-caed2596d242?w=800&q=80',
      icon: Compass
    }
  ];

  const galleryImages = [
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80',
    'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80',
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&q=80',
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80',
    'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80',
    'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&q=80',
    'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80',
    'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=600&q=80'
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
              backgroundImage: `url('https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1920&q=80')`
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
              Welcome to Paradise
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-heading font-black text-5xl sm:text-6xl lg:text-8xl uppercase tracking-tighter mb-6 text-white"
            data-testid="hero-title"
          >
            Experience <br />
            <span className="text-gradient">Extraordinary</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-[#A1A1AA] text-lg md:text-xl max-w-2xl mx-auto mb-10"
          >
            Where luxury meets adventure. Immerse yourself in an unforgettable escape at Eden Resort — your private sanctuary awaits.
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
              data-testid="hero-book-btn"
            >
              <span>Book Your Stay</span>
            </a>
            <button 
              className="flex items-center gap-3 text-white hover:text-[#E62429] transition-colors group"
              data-testid="hero-tour-btn"
            >
              <span className="w-14 h-14 rounded-full border-2 border-white/30 group-hover:border-[#E62429] flex items-center justify-center transition-colors">
                <Play size={20} className="ml-1" />
              </span>
              <span className="font-medium tracking-wider uppercase text-sm">Virtual Tour</span>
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
                    src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80"
                    alt="Eden Resort Exterior"
                    className="w-full h-full object-cover image-zoom"
                  />
                </div>
                {/* Floating Stats Card */}
                <div className="absolute -bottom-8 -right-8 bg-[#161618] border border-white/10 p-6 glass">
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <span className="block font-heading font-black text-4xl text-[#E62429]">15+</span>
                      <span className="text-xs text-[#A1A1AA] uppercase tracking-wider">Years</span>
                    </div>
                    <div className="w-px h-12 bg-white/10" />
                    <div className="text-center">
                      <span className="block font-heading font-black text-4xl text-white">5</span>
                      <span className="text-xs text-[#A1A1AA] uppercase tracking-wider">Stars</span>
                    </div>
                    <div className="w-px h-12 bg-white/10" />
                    <div className="text-center">
                      <span className="block font-heading font-black text-4xl text-white">98%</span>
                      <span className="text-xs text-[#A1A1AA] uppercase tracking-wider">Happy</span>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={0.2}>
              <span className="inline-block px-4 py-2 border border-[#E62429]/50 text-[#E62429] text-sm font-medium tracking-[0.3em] uppercase mb-6">
                About Us
              </span>
              <h2 className="font-heading font-black text-4xl md:text-5xl uppercase tracking-tight text-white mb-6">
                A Legacy of <br />
                <span className="text-gradient">Luxury & Adventure</span>
              </h2>
              <p className="text-[#A1A1AA] text-lg leading-relaxed mb-6">
                Nestled along the pristine coastline of Malibu, Eden Resort stands as a testament to unparalleled luxury. For over 15 years, we've crafted extraordinary experiences that blend opulent comfort with thrilling adventures.
              </p>
              <p className="text-[#A1A1AA] leading-relaxed mb-8">
                Our 120-acre property features world-class amenities, from cliff-edge infinity pools to private beach access, all designed to create memories that last a lifetime. Every detail is meticulously curated to exceed your expectations.
              </p>
              
              {/* Rating */}
              <div className="flex items-center gap-4 mb-8">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} className="text-[#FFD700] fill-[#FFD700]" />
                  ))}
                </div>
                <span className="text-[#A1A1AA] text-sm">Rated #1 Luxury Resort in California</span>
              </div>

              <Link
                to="/amenities"
                className="inline-flex items-center gap-3 text-white hover:text-[#E62429] transition-colors group font-medium tracking-wider uppercase text-sm"
                data-testid="about-explore-btn"
              >
                Explore Our Amenities
                <ArrowRight className="group-hover:translate-x-2 transition-transform" size={18} />
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Amenities Preview Section */}
      <section id="amenities" className="section-padding bg-[#0F0F11]" data-testid="amenities-section">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection direction="up" className="text-center mb-16">
            <span className="inline-block px-4 py-2 border border-[#E62429]/50 text-[#E62429] text-sm font-medium tracking-[0.3em] uppercase mb-6">
              World-Class Amenities
            </span>
            <h2 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight text-white">
              Luxury at Every <span className="text-gradient">Turn</span>
            </h2>
          </AnimatedSection>

          <div className="bento-grid">
            {amenities.map((amenity, index) => {
              const Icon = amenity.icon;
              return (
                <AnimatedSection
                  key={amenity.id}
                  direction={index % 2 === 0 ? 'left' : 'right'}
                  delay={index * 0.1}
                  className={amenity.featured ? 'bento-large' : ''}
                >
                  <div 
                    className={`card-hover bg-[#161618] border border-white/5 overflow-hidden group relative h-full ${
                      amenity.featured ? 'min-h-[500px]' : 'min-h-[300px]'
                    }`}
                    data-testid={`amenity-card-${amenity.id}`}
                  >
                    <div className="absolute inset-0">
                      <img
                        src={amenity.image}
                        alt={amenity.title}
                        className="card-image w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/50 to-transparent" />
                    </div>
                    <div className="absolute inset-0 flex flex-col justify-end p-8">
                      <div className="w-14 h-14 bg-[#E62429]/20 border border-[#E62429]/50 flex items-center justify-center mb-4">
                        <Icon className="text-[#E62429]" size={24} />
                      </div>
                      <h3 className="font-heading font-bold text-2xl text-white mb-2 uppercase">
                        {amenity.title}
                      </h3>
                      <p className="text-[#A1A1AA] text-sm">
                        {amenity.description}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>

          <AnimatedSection direction="up" delay={0.4} className="text-center mt-12">
            <Link
              to="/amenities"
              className="btn-skewed bg-[#E62429] hover:bg-[#C41E23] text-white px-10 py-4 font-bold tracking-[0.2em] uppercase transition-all duration-300 glow-red-hover inline-block"
              data-testid="view-all-amenities-btn"
            >
              <span>View All Amenities</span>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="section-padding" data-testid="gallery-section">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection direction="up" className="text-center mb-16">
            <span className="inline-block px-4 py-2 border border-[#E62429]/50 text-[#E62429] text-sm font-medium tracking-[0.3em] uppercase mb-6">
              Visual Journey
            </span>
            <h2 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight text-white">
              Capture the <span className="text-gradient">Moment</span>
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

      {/* Things To Do Preview */}
      <section id="activities" className="section-padding bg-[#0F0F11]" data-testid="activities-section">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection direction="up" className="text-center mb-16">
            <span className="inline-block px-4 py-2 border border-[#E62429]/50 text-[#E62429] text-sm font-medium tracking-[0.3em] uppercase mb-6">
              Adventures Await
            </span>
            <h2 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight text-white">
              Things To <span className="text-gradient">Do</span>
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8">
            {activities.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <AnimatedSection
                  key={activity.id}
                  direction={index === 0 ? 'left' : 'right'}
                  delay={index * 0.1}
                >
                  <div 
                    className="card-hover bg-[#161618] border border-white/5 overflow-hidden group relative min-h-[400px]"
                    data-testid={`activity-card-${activity.id}`}
                  >
                    <div className="absolute inset-0">
                      <img
                        src={activity.image}
                        alt={activity.title}
                        className="card-image w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/50 to-transparent" />
                    </div>
                    <div className="absolute inset-0 flex flex-col justify-end p-8">
                      <div className="w-14 h-14 bg-[#E62429]/20 border border-[#E62429]/50 flex items-center justify-center mb-4">
                        <Icon className="text-[#E62429]" size={24} />
                      </div>
                      <h3 className="font-heading font-bold text-2xl text-white mb-2 uppercase">
                        {activity.title}
                      </h3>
                      <p className="text-[#A1A1AA] text-sm">
                        {activity.description}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>

          <AnimatedSection direction="up" delay={0.3} className="text-center mt-12">
            <Link
              to="/things-to-do"
              className="btn-skewed bg-[#E62429] hover:bg-[#C41E23] text-white px-10 py-4 font-bold tracking-[0.2em] uppercase transition-all duration-300 glow-red-hover inline-block"
              data-testid="view-all-activities-btn"
            >
              <span>Explore All Activities</span>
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
                Get In Touch
              </span>
              <h2 className="font-heading font-black text-4xl md:text-5xl uppercase tracking-tight text-white mb-6">
                Book Your <span className="text-gradient">Escape</span>
              </h2>
              <p className="text-[#A1A1AA] text-lg leading-relaxed mb-8">
                Ready to experience paradise? Reach out to our concierge team to plan your perfect getaway. We're here to make every moment unforgettable.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#E62429]/20 border border-[#E62429]/50 flex items-center justify-center flex-shrink-0">
                    <span className="text-[#E62429] font-heading font-bold">01</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Address</h4>
                    <p className="text-[#A1A1AA] text-sm">123 Paradise Bay Road, Malibu, CA 90265</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#E62429]/20 border border-[#E62429]/50 flex items-center justify-center flex-shrink-0">
                    <span className="text-[#E62429] font-heading font-bold">02</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Phone</h4>
                    <p className="text-[#A1A1AA] text-sm">+1 (800) 555-1234</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#E62429]/20 border border-[#E62429]/50 flex items-center justify-center flex-shrink-0">
                    <span className="text-[#E62429] font-heading font-bold">03</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">Email</h4>
                    <p className="text-[#A1A1AA] text-sm">hello@edenresort.com</p>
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
                    placeholder="Tell us about your dream vacation..."
                    required
                    data-testid="contact-message-input"
                  />
                </div>

                {submitStatus === 'success' && (
                  <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 text-green-400 text-sm" data-testid="contact-success">
                    Thank you! We'll get back to you within 24 hours.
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
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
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

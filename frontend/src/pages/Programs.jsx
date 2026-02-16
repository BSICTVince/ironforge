import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  ArrowLeft, 
  Dumbbell, 
  Flame,
  Target,
  Users,
  Zap,
  Heart,
  Clock,
  Calendar,
  Check
} from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const Programs = () => {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, 150]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const programs = [
    {
      id: 1,
      title: 'Strength Training',
      description: 'Build lean muscle mass and increase your overall strength with our comprehensive weight training program. Using progressive overload techniques, we\'ll help you lift heavier and get stronger each week.',
      image: 'https://images.unsplash.com/photo-1674748596342-8fd299450a71?w=1200&q=80',
      icon: Dumbbell,
      features: ['Progressive Overload', 'Compound Movements', 'Form Coaching', 'Periodization']
    },
    {
      id: 2,
      title: 'HIIT Cardio',
      description: 'Maximize fat burn and improve cardiovascular health with high-intensity interval training. Short, intense bursts followed by recovery periods keep your metabolism elevated for hours after training.',
      image: 'https://images.unsplash.com/photo-1677764110182-6fcbec19f41b?w=1200&q=80',
      icon: Flame,
      features: ['Fat Burning', 'Metabolic Boost', '30-Min Sessions', 'Cardio Conditioning']
    },
    {
      id: 3,
      title: 'Personal Coaching',
      description: 'Get one-on-one attention with customized workout plans designed specifically for your body type, goals, and schedule. Every session is tailored to push you towards your transformation.',
      image: 'https://images.unsplash.com/photo-1758875568468-194dfe762ba9?w=1200&q=80',
      icon: Target,
      features: ['1-on-1 Sessions', 'Custom Programs', 'Nutrition Guidance', 'Progress Tracking']
    },
    {
      id: 4,
      title: 'Group Classes',
      description: 'Train alongside like-minded individuals in our high-energy group sessions. The community atmosphere and friendly competition will keep you motivated and accountable.',
      image: 'https://images.unsplash.com/photo-1549995546-87cb41aa98a4?w=1200&q=80',
      icon: Users,
      features: ['Community Vibe', 'All Levels Welcome', 'Motivating Energy', 'Affordable Plans']
    }
  ];

  const packages = [
    {
      id: 1,
      title: 'Starter',
      price: '$99',
      period: '/month',
      description: 'Perfect for beginners',
      features: [
        '3 Group Classes/Week',
        'Fitness Assessment',
        'Basic Nutrition Guide',
        'App Access'
      ]
    },
    {
      id: 2,
      title: 'Pro',
      price: '$199',
      period: '/month',
      description: 'Most popular choice',
      featured: true,
      features: [
        'Unlimited Group Classes',
        '2 Personal Sessions/Month',
        'Custom Meal Plan',
        'Progress Tracking',
        '24/7 Gym Access'
      ]
    },
    {
      id: 3,
      title: 'Elite',
      price: '$349',
      period: '/month',
      description: 'For serious athletes',
      features: [
        'Everything in Pro',
        '8 Personal Sessions/Month',
        'Weekly Check-ins',
        'Competition Prep',
        'Recovery Sessions'
      ]
    }
  ];

  const extras = [
    { icon: Zap, title: 'Energy Systems', description: 'Train all energy systems' },
    { icon: Heart, title: 'Heart Health', description: 'Improve cardiovascular fitness' },
    { icon: Clock, title: 'Flexible Schedule', description: '5AM - 10PM availability' },
    { icon: Calendar, title: 'Easy Booking', description: 'Online scheduling system' },
  ];

  return (
    <div className="bg-[#050505] min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden" data-testid="programs-hero">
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
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
        </motion.div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-[#A1A1AA] hover:text-white transition-colors mb-8"
              data-testid="back-to-home-btn"
            >
              <ArrowLeft size={18} />
              <span className="text-sm tracking-wider uppercase">Back to Home</span>
            </Link>
            <h1 className="font-heading font-black text-5xl sm:text-6xl lg:text-7xl uppercase tracking-tighter text-white" data-testid="programs-title">
              Training <span className="text-gradient">Programs</span>
            </h1>
            <p className="text-[#A1A1AA] text-lg mt-6 max-w-2xl mx-auto">
              Science-backed training methods designed to transform your body and elevate your performance
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Programs */}
      <section className="section-padding" data-testid="main-programs">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection direction="up" className="mb-16">
            <span className="inline-block px-4 py-2 border border-[#E62429]/50 text-[#E62429] text-sm font-medium tracking-[0.3em] uppercase mb-6">
              Our Programs
            </span>
            <h2 className="font-heading font-black text-4xl md:text-5xl uppercase tracking-tight text-white">
              Choose Your <span className="text-gradient">Path</span>
            </h2>
          </AnimatedSection>

          <div className="space-y-24">
            {programs.map((program, index) => {
              const Icon = program.icon;
              const isEven = index % 2 === 0;
              
              return (
                <div 
                  key={program.id}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:flex-row-reverse' : ''}`}
                  data-testid={`program-detail-${program.id}`}
                >
                  <AnimatedSection direction={isEven ? 'left' : 'right'} className={!isEven ? 'lg:order-2' : ''}>
                    <div className="relative overflow-hidden group">
                      <img
                        src={program.image}
                        alt={program.title}
                        className="w-full aspect-[4/3] object-cover image-zoom"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                  </AnimatedSection>

                  <AnimatedSection direction={isEven ? 'right' : 'left'} delay={0.2} className={!isEven ? 'lg:order-1' : ''}>
                    <div className="w-16 h-16 bg-[#E62429]/20 border border-[#E62429]/50 flex items-center justify-center mb-6">
                      <Icon className="text-[#E62429]" size={28} />
                    </div>
                    <h3 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4 uppercase">
                      {program.title}
                    </h3>
                    <p className="text-[#A1A1AA] text-lg leading-relaxed mb-8">
                      {program.description}
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      {program.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <Check size={18} className="text-[#E62429]" />
                          <span className="text-white text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </AnimatedSection>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Extras Strip */}
      <section className="py-16 bg-[#0F0F11] border-y border-white/5" data-testid="extras-section">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {extras.map((item, index) => {
              const Icon = item.icon;
              return (
                <AnimatedSection key={index} direction="up" delay={index * 0.1}>
                  <div className="text-center">
                    <div className="w-14 h-14 mx-auto bg-[#E62429]/10 border border-[#E62429]/30 flex items-center justify-center mb-4">
                      <Icon className="text-[#E62429]" size={24} />
                    </div>
                    <h4 className="font-semibold text-white mb-1">{item.title}</h4>
                    <p className="text-[#52525B] text-sm">{item.description}</p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="section-padding" data-testid="pricing-section">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection direction="up" className="text-center mb-16">
            <span className="inline-block px-4 py-2 border border-[#E62429]/50 text-[#E62429] text-sm font-medium tracking-[0.3em] uppercase mb-6">
              Membership Plans
            </span>
            <h2 className="font-heading font-black text-4xl md:text-5xl uppercase tracking-tight text-white">
              Invest In <span className="text-gradient">Yourself</span>
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <AnimatedSection
                key={pkg.id}
                direction="up"
                delay={index * 0.1}
              >
                <div 
                  className={`bg-[#161618] border ${pkg.featured ? 'border-[#E62429]' : 'border-white/5'} p-8 h-full flex flex-col relative`}
                  data-testid={`package-card-${pkg.id}`}
                >
                  {pkg.featured && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#E62429] px-4 py-1">
                      <span className="text-white text-xs font-bold uppercase tracking-wider">Most Popular</span>
                    </div>
                  )}
                  <h3 className="font-heading font-bold text-2xl text-white mb-2 uppercase">
                    {pkg.title}
                  </h3>
                  <p className="text-[#52525B] text-sm mb-6">{pkg.description}</p>
                  <div className="mb-6">
                    <span className="font-heading font-black text-5xl text-white">{pkg.price}</span>
                    <span className="text-[#A1A1AA]">{pkg.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8 flex-grow">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <Check size={16} className="text-[#E62429]" />
                        <span className="text-[#A1A1AA] text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/#contact"
                    className={`btn-skewed w-full py-4 font-bold tracking-[0.2em] uppercase transition-all duration-300 text-center ${
                      pkg.featured 
                        ? 'bg-[#E62429] hover:bg-[#C41E23] text-white glow-red-hover' 
                        : 'bg-transparent border border-white/20 hover:border-white text-white'
                    }`}
                    data-testid={`join-${pkg.title.toLowerCase()}-btn`}
                  >
                    <span>Get Started</span>
                  </Link>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Programs;

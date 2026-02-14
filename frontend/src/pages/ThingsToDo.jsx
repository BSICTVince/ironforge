import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  ArrowLeft, 
  Mountain,
  Compass,
  Anchor,
  Bike,
  Camera,
  Sailboat,
  Sun,
  TreePine,
  Clock,
  MapPin,
  Star
} from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const ThingsToDo = () => {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, 150]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const activities = [
    {
      id: 1,
      title: 'Mountain Hiking',
      description: 'Explore scenic trails through the Santa Monica Mountains. Our guided hikes range from easy coastal walks to challenging peak climbs with breathtaking ocean views.',
      image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&q=80',
      icon: Mountain,
      duration: '2-6 hours',
      difficulty: 'Easy to Advanced',
      highlights: ['Guided Tours', 'Sunrise Hikes', 'Wildlife Spotting', 'Photography Stops']
    },
    {
      id: 2,
      title: 'Water Sports',
      description: 'Dive into adventure with our comprehensive water sports program. From surfing lessons to deep-sea diving, experience the Pacific Ocean like never before.',
      image: 'https://images.unsplash.com/photo-1530053969600-caed2596d242?w=1200&q=80',
      icon: Anchor,
      duration: '1-4 hours',
      difficulty: 'Beginner to Expert',
      highlights: ['Surfing Lessons', 'Scuba Diving', 'Snorkeling', 'Jet Skiing']
    },
    {
      id: 3,
      title: 'Yacht Cruises',
      description: 'Set sail on our luxury yacht fleet for an unforgettable maritime experience. Sunset cruises, private charters, and whale watching adventures await.',
      image: 'https://images.unsplash.com/photo-1540946485063-a40da27545f8?w=1200&q=80',
      icon: Sailboat,
      duration: '3-8 hours',
      difficulty: 'All Levels',
      highlights: ['Sunset Cruises', 'Private Charters', 'Whale Watching', 'Island Hopping']
    },
    {
      id: 4,
      title: 'Cycling Tours',
      description: 'Pedal through paradise on our curated cycling routes. From coastal paths to mountain trails, experience Malibu\'s stunning landscapes on two wheels.',
      image: 'https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=1200&q=80',
      icon: Bike,
      duration: '2-5 hours',
      difficulty: 'Moderate',
      highlights: ['E-Bike Available', 'Coastal Routes', 'Wine Country Tours', 'Expert Guides']
    }
  ];

  const quickActivities = [
    {
      icon: Sun,
      title: 'Beach Activities',
      description: 'Private beach access with volleyball, paddleboarding, and beach yoga sessions.',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80'
    },
    {
      icon: Camera,
      title: 'Photography Tours',
      description: 'Capture stunning moments with our professional photography guides at scenic locations.',
      image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&q=80'
    },
    {
      icon: TreePine,
      title: 'Nature Walks',
      description: 'Gentle guided walks through coastal gardens and native plant trails.',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=80'
    },
    {
      icon: Compass,
      title: 'Exploration Tours',
      description: 'Discover hidden gems of Malibu with our local expert guides.',
      image: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=600&q=80'
    }
  ];

  const experiences = [
    {
      title: 'Sunrise Yoga',
      time: '6:00 AM',
      location: 'Oceanfront Deck',
      rating: 4.9
    },
    {
      title: 'Wine Tasting',
      time: '4:00 PM',
      location: 'Wine Cellar',
      rating: 4.8
    },
    {
      title: 'Stargazing',
      time: '9:00 PM',
      location: 'Observatory Hill',
      rating: 5.0
    },
    {
      title: 'Cooking Class',
      time: '11:00 AM',
      location: 'Chef\'s Kitchen',
      rating: 4.9
    }
  ];

  return (
    <div className="bg-[#050505] min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden" data-testid="things-hero">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: heroY }}
        >
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1533577116850-9cc66cad8a9b?w=1920&q=80')`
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
            <h1 className="font-heading font-black text-5xl sm:text-6xl lg:text-7xl uppercase tracking-tighter text-white" data-testid="things-title">
              Things To <span className="text-gradient">Do</span>
            </h1>
            <p className="text-[#A1A1AA] text-lg mt-6 max-w-2xl mx-auto">
              From thrilling adventures to tranquil experiences, discover endless possibilities
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Activities */}
      <section className="section-padding" data-testid="main-activities">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection direction="up" className="mb-16">
            <span className="inline-block px-4 py-2 border border-[#E62429]/50 text-[#E62429] text-sm font-medium tracking-[0.3em] uppercase mb-6">
              Adventure Awaits
            </span>
            <h2 className="font-heading font-black text-4xl md:text-5xl uppercase tracking-tight text-white">
              Featured <span className="text-gradient">Activities</span>
            </h2>
          </AnimatedSection>

          <div className="space-y-24">
            {activities.map((activity, index) => {
              const Icon = activity.icon;
              const isEven = index % 2 === 0;
              
              return (
                <div 
                  key={activity.id}
                  className={`grid lg:grid-cols-2 gap-12 items-center`}
                  data-testid={`activity-detail-${activity.id}`}
                >
                  <AnimatedSection direction={isEven ? 'left' : 'right'} className={!isEven ? 'lg:order-2' : ''}>
                    <div className="relative overflow-hidden group">
                      <img
                        src={activity.image}
                        alt={activity.title}
                        className="w-full aspect-[4/3] object-cover image-zoom"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      {/* Activity badge */}
                      <div className="absolute top-4 left-4 bg-[#E62429] px-4 py-2">
                        <span className="font-bold text-white text-sm uppercase">{activity.difficulty}</span>
                      </div>
                    </div>
                  </AnimatedSection>

                  <AnimatedSection direction={isEven ? 'right' : 'left'} delay={0.2} className={!isEven ? 'lg:order-1' : ''}>
                    <div className="w-16 h-16 bg-[#E62429]/20 border border-[#E62429]/50 flex items-center justify-center mb-6">
                      <Icon className="text-[#E62429]" size={28} />
                    </div>
                    <h3 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4 uppercase">
                      {activity.title}
                    </h3>
                    <p className="text-[#A1A1AA] text-lg leading-relaxed mb-6">
                      {activity.description}
                    </p>
                    
                    <div className="flex items-center gap-6 mb-8">
                      <div className="flex items-center gap-2">
                        <Clock size={18} className="text-[#E62429]" />
                        <span className="text-white text-sm">{activity.duration}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      {activity.highlights.map((highlight, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-[#E62429]" />
                          <span className="text-white text-sm">{highlight}</span>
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

      {/* Quick Activities Grid */}
      <section className="section-padding bg-[#0F0F11]" data-testid="quick-activities">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection direction="up" className="text-center mb-16">
            <span className="inline-block px-4 py-2 border border-[#E62429]/50 text-[#E62429] text-sm font-medium tracking-[0.3em] uppercase mb-6">
              More Experiences
            </span>
            <h2 className="font-heading font-black text-4xl md:text-5xl uppercase tracking-tight text-white">
              Quick <span className="text-gradient">Getaways</span>
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActivities.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <AnimatedSection
                  key={index}
                  direction="up"
                  delay={index * 0.1}
                >
                  <div 
                    className="card-hover bg-[#161618] border border-white/5 overflow-hidden group h-full"
                    data-testid={`quick-activity-${index}`}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={activity.image}
                        alt={activity.title}
                        className="card-image w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#161618] to-transparent" />
                      <div className="absolute bottom-4 left-4 w-12 h-12 bg-[#E62429]/20 border border-[#E62429]/50 flex items-center justify-center">
                        <Icon className="text-[#E62429]" size={20} />
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-heading font-bold text-lg text-white mb-2 uppercase">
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
        </div>
      </section>

      {/* Daily Experiences */}
      <section className="section-padding" data-testid="daily-experiences">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <span className="inline-block px-4 py-2 border border-[#E62429]/50 text-[#E62429] text-sm font-medium tracking-[0.3em] uppercase mb-6">
                Daily Schedule
              </span>
              <h2 className="font-heading font-black text-4xl md:text-5xl uppercase tracking-tight text-white mb-6">
                Curated <span className="text-gradient">Experiences</span>
              </h2>
              <p className="text-[#A1A1AA] text-lg leading-relaxed mb-8">
                Join our daily activities designed to enrich your stay. From morning yoga sessions to evening stargazing, there's something for everyone.
              </p>

              <div className="space-y-4">
                {experiences.map((exp, index) => (
                  <AnimatedSection
                    key={index}
                    direction="left"
                    delay={index * 0.1}
                  >
                    <div 
                      className="bg-[#161618] border border-white/5 p-4 flex items-center justify-between hover:border-[#E62429]/30 transition-colors"
                      data-testid={`experience-${index}`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-[#E62429]/10 flex items-center justify-center">
                          <Clock className="text-[#E62429]" size={20} />
                        </div>
                        <div>
                          <h4 className="font-semibold text-white">{exp.title}</h4>
                          <div className="flex items-center gap-3 text-sm text-[#A1A1AA]">
                            <span>{exp.time}</span>
                            <span className="w-1 h-1 bg-[#52525B] rounded-full" />
                            <span className="flex items-center gap-1">
                              <MapPin size={12} />
                              {exp.location}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-[#FFD700]">
                        <Star size={16} className="fill-[#FFD700]" />
                        <span className="text-sm font-semibold">{exp.rating}</span>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={0.2}>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1545389336-cf090694435e?w=800&q=80"
                  alt="Morning Yoga"
                  className="w-full aspect-square object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <span className="inline-block bg-[#E62429] px-4 py-2 text-white font-bold text-sm uppercase mb-4">
                    Guest Favorite
                  </span>
                  <h3 className="font-heading font-bold text-2xl text-white">
                    Oceanfront Sunrise Yoga
                  </h3>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#0F0F11] border-t border-white/5" data-testid="cta-section">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <AnimatedSection direction="up">
            <h2 className="font-heading font-black text-4xl md:text-5xl uppercase tracking-tight text-white mb-6">
              Ready for <span className="text-gradient">Adventure?</span>
            </h2>
            <p className="text-[#A1A1AA] text-lg mb-10">
              Our concierge team is ready to help you plan the perfect itinerary
            </p>
            <Link
              to="/#contact"
              className="btn-skewed bg-[#E62429] hover:bg-[#C41E23] text-white px-12 py-4 font-bold tracking-[0.2em] uppercase transition-all duration-300 glow-red-hover inline-block"
              data-testid="plan-adventure-btn"
            >
              <span>Plan Your Adventure</span>
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default ThingsToDo;

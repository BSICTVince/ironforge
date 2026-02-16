import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  ArrowLeft, 
  Trophy,
  Timer,
  Zap,
  Target,
  Dumbbell,
  Heart,
  Clock,
  Flame,
  Star
} from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const Workouts = () => {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, 150]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const workouts = [
    {
      id: 1,
      title: 'Power Lifting',
      description: 'Master the big three lifts - squat, bench, and deadlift. This program focuses on building raw strength through progressive overload and proper form technique.',
      image: 'https://images.unsplash.com/photo-1674748596342-8fd299450a71?w=1200&q=80',
      icon: Trophy,
      duration: '60-90 mins',
      difficulty: 'Advanced',
      highlights: ['Squat Variations', 'Bench Press', 'Deadlift Mastery', 'Accessory Work']
    },
    {
      id: 2,
      title: 'Functional Training',
      description: 'Improve everyday movement patterns with exercises that translate to real-life activities. Build stability, mobility, and practical strength.',
      image: 'https://images.unsplash.com/photo-1677764110182-6fcbec19f41b?w=1200&q=80',
      icon: Timer,
      duration: '45-60 mins',
      difficulty: 'All Levels',
      highlights: ['Movement Patterns', 'Core Stability', 'Balance Work', 'Mobility Drills']
    },
    {
      id: 3,
      title: 'Athletic Performance',
      description: 'Train like an athlete with explosive movements, agility drills, and sport-specific conditioning. Perfect for improving speed, power, and coordination.',
      image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1200&q=80',
      icon: Zap,
      duration: '60 mins',
      difficulty: 'Intermediate',
      highlights: ['Plyometrics', 'Speed Drills', 'Agility Training', 'Power Development']
    },
    {
      id: 4,
      title: 'Body Recomposition',
      description: 'The ultimate transformation program combining muscle building with fat loss. Strategic training and nutrition for a complete physique overhaul.',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=1200&q=80',
      icon: Target,
      duration: '45-75 mins',
      difficulty: 'Intermediate',
      highlights: ['Hypertrophy', 'Metabolic Training', 'Nutrition Guidance', 'Progress Photos']
    }
  ];

  const quickWorkouts = [
    {
      icon: Dumbbell,
      title: 'Upper Body Blast',
      description: 'Chest, back, shoulders, and arms in one intense session.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80'
    },
    {
      icon: Flame,
      title: 'Leg Day Destroyer',
      description: 'Quads, hamstrings, glutes - build powerful legs.',
      image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&q=80'
    },
    {
      icon: Heart,
      title: 'Cardio Conditioning',
      description: 'Heart-pumping circuits to boost endurance.',
      image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=600&q=80'
    },
    {
      icon: Zap,
      title: 'Core Crusher',
      description: 'Abs, obliques, and deep core strength.',
      image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80'
    }
  ];

  const weeklySchedule = [
    {
      day: 'Monday',
      workout: 'Push Day',
      time: '6:00 AM / 6:00 PM',
      rating: 4.9
    },
    {
      day: 'Tuesday',
      workout: 'Pull Day',
      time: '6:00 AM / 6:00 PM',
      rating: 4.8
    },
    {
      day: 'Wednesday',
      workout: 'Leg Day',
      time: '6:00 AM / 6:00 PM',
      rating: 5.0
    },
    {
      day: 'Thursday',
      workout: 'HIIT Cardio',
      time: '6:00 AM / 7:00 PM',
      rating: 4.9
    },
    {
      day: 'Friday',
      workout: 'Full Body',
      time: '6:00 AM / 6:00 PM',
      rating: 4.7
    },
    {
      day: 'Saturday',
      workout: 'Open Gym + Coaching',
      time: '8:00 AM - 12:00 PM',
      rating: 4.9
    }
  ];

  return (
    <div className="bg-[#050505] min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden" data-testid="workouts-hero">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: heroY }}
        >
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1576678927484-cc907957088c?w=1920&q=80')`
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
            <h1 className="font-heading font-black text-5xl sm:text-6xl lg:text-7xl uppercase tracking-tighter text-white" data-testid="workouts-title">
              Workout <span className="text-gradient">Library</span>
            </h1>
            <p className="text-[#A1A1AA] text-lg mt-6 max-w-2xl mx-auto">
              From beginner-friendly routines to advanced training splits - find the perfect workout for your goals
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Workouts */}
      <section className="section-padding" data-testid="main-workouts">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection direction="up" className="mb-16">
            <span className="inline-block px-4 py-2 border border-[#E62429]/50 text-[#E62429] text-sm font-medium tracking-[0.3em] uppercase mb-6">
              Featured Workouts
            </span>
            <h2 className="font-heading font-black text-4xl md:text-5xl uppercase tracking-tight text-white">
              Signature <span className="text-gradient">Programs</span>
            </h2>
          </AnimatedSection>

          <div className="space-y-24">
            {workouts.map((workout, index) => {
              const Icon = workout.icon;
              const isEven = index % 2 === 0;
              
              return (
                <div 
                  key={workout.id}
                  className={`grid lg:grid-cols-2 gap-12 items-center`}
                  data-testid={`workout-detail-${workout.id}`}
                >
                  <AnimatedSection direction={isEven ? 'left' : 'right'} className={!isEven ? 'lg:order-2' : ''}>
                    <div className="relative overflow-hidden group">
                      <img
                        src={workout.image}
                        alt={workout.title}
                        className="w-full aspect-[4/3] object-cover image-zoom"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="absolute top-4 left-4 bg-[#E62429] px-4 py-2">
                        <span className="font-bold text-white text-sm uppercase">{workout.difficulty}</span>
                      </div>
                    </div>
                  </AnimatedSection>

                  <AnimatedSection direction={isEven ? 'right' : 'left'} delay={0.2} className={!isEven ? 'lg:order-1' : ''}>
                    <div className="w-16 h-16 bg-[#E62429]/20 border border-[#E62429]/50 flex items-center justify-center mb-6">
                      <Icon className="text-[#E62429]" size={28} />
                    </div>
                    <h3 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4 uppercase">
                      {workout.title}
                    </h3>
                    <p className="text-[#A1A1AA] text-lg leading-relaxed mb-6">
                      {workout.description}
                    </p>
                    
                    <div className="flex items-center gap-6 mb-8">
                      <div className="flex items-center gap-2">
                        <Clock size={18} className="text-[#E62429]" />
                        <span className="text-white text-sm">{workout.duration}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      {workout.highlights.map((highlight, i) => (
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

      {/* Quick Workouts Grid */}
      <section className="section-padding bg-[#0F0F11]" data-testid="quick-workouts">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection direction="up" className="text-center mb-16">
            <span className="inline-block px-4 py-2 border border-[#E62429]/50 text-[#E62429] text-sm font-medium tracking-[0.3em] uppercase mb-6">
              Quick Sessions
            </span>
            <h2 className="font-heading font-black text-4xl md:text-5xl uppercase tracking-tight text-white">
              Express <span className="text-gradient">Workouts</span>
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickWorkouts.map((workout, index) => {
              const Icon = workout.icon;
              return (
                <AnimatedSection
                  key={index}
                  direction="up"
                  delay={index * 0.1}
                >
                  <div 
                    className="card-hover bg-[#161618] border border-white/5 overflow-hidden group h-full"
                    data-testid={`quick-workout-${index}`}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={workout.image}
                        alt={workout.title}
                        className="card-image w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#161618] to-transparent" />
                      <div className="absolute bottom-4 left-4 w-12 h-12 bg-[#E62429]/20 border border-[#E62429]/50 flex items-center justify-center">
                        <Icon className="text-[#E62429]" size={20} />
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-heading font-bold text-lg text-white mb-2 uppercase">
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
        </div>
      </section>

      {/* Weekly Schedule */}
      <section className="section-padding" data-testid="weekly-schedule">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <span className="inline-block px-4 py-2 border border-[#E62429]/50 text-[#E62429] text-sm font-medium tracking-[0.3em] uppercase mb-6">
                Weekly Schedule
              </span>
              <h2 className="font-heading font-black text-4xl md:text-5xl uppercase tracking-tight text-white mb-6">
                Training <span className="text-gradient">Calendar</span>
              </h2>
              <p className="text-[#A1A1AA] text-lg leading-relaxed mb-8">
                Join our structured weekly classes or book personal sessions. Multiple time slots available to fit your schedule.
              </p>

              <div className="space-y-4">
                {weeklySchedule.map((session, index) => (
                  <AnimatedSection
                    key={index}
                    direction="left"
                    delay={index * 0.1}
                  >
                    <div 
                      className="bg-[#161618] border border-white/5 p-4 flex items-center justify-between hover:border-[#E62429]/30 transition-colors"
                      data-testid={`schedule-${index}`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-[#E62429]/10 flex items-center justify-center">
                          <Dumbbell className="text-[#E62429]" size={20} />
                        </div>
                        <div>
                          <h4 className="font-semibold text-white">{session.day}</h4>
                          <div className="flex items-center gap-3 text-sm text-[#A1A1AA]">
                            <span>{session.workout}</span>
                            <span className="w-1 h-1 bg-[#52525B] rounded-full" />
                            <span>{session.time}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-[#FFD700]">
                        <Star size={16} className="fill-[#FFD700]" />
                        <span className="text-sm font-semibold">{session.rating}</span>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={0.2}>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800&q=80"
                  alt="Group Training"
                  className="w-full aspect-square object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <span className="inline-block bg-[#E62429] px-4 py-2 text-white font-bold text-sm uppercase mb-4">
                    Client Favorite
                  </span>
                  <h3 className="font-heading font-bold text-2xl text-white">
                    Saturday Open Gym Sessions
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
              Ready to <span className="text-gradient">Train?</span>
            </h2>
            <p className="text-[#A1A1AA] text-lg mb-10">
              Book your free consultation and let's build your personalized workout plan
            </p>
            <Link
              to="/#contact"
              className="btn-skewed bg-[#E62429] hover:bg-[#C41E23] text-white px-12 py-4 font-bold tracking-[0.2em] uppercase transition-all duration-300 glow-red-hover inline-block"
              data-testid="start-training-btn"
            >
              <span>Start Training Today</span>
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Workouts;

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  ArrowLeft, 
  Waves, 
  Utensils, 
  Dumbbell,
  SpadeIcon as Spa,
  Bed,
  Wine,
  Car,
  Wifi,
  Clock,
  Users,
  Check
} from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

const Amenities = () => {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, 150]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const amenities = [
    {
      id: 1,
      title: 'Infinity Pool',
      description: 'Our signature cliff-edge infinity pool offers breathtaking panoramic ocean views. Spanning 75 meters, it\'s one of the longest resort pools in California, featuring underwater speakers and a swim-up bar.',
      image: 'https://images.unsplash.com/photo-1574728435494-4134e681f687?w=1200&q=80',
      icon: Waves,
      features: ['75m Length', 'Heated Year-Round', 'Swim-up Bar', 'Underwater Speakers']
    },
    {
      id: 2,
      title: 'Fine Dining',
      description: 'Experience culinary excellence at our three signature restaurants. Our Michelin-starred chefs craft unforgettable dishes using locally-sourced ingredients and innovative techniques.',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80',
      icon: Utensils,
      features: ['3 Restaurants', 'Michelin-Starred Chef', 'Farm-to-Table', '24hr Room Service']
    },
    {
      id: 3,
      title: 'Luxury Spa',
      description: 'Rejuvenate mind, body, and soul at our 30,000 sq ft wellness sanctuary. Featuring ancient healing traditions combined with modern techniques, our spa offers over 50 treatments.',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80',
      icon: Spa,
      features: ['30,000 sq ft', '50+ Treatments', 'Couples Suites', 'Thermal Circuit']
    },
    {
      id: 4,
      title: 'Fitness Center',
      description: 'State-of-the-art equipment meets personalized training at our 24-hour fitness facility. From Technogym equipment to yoga studios, achieve your wellness goals in paradise.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80',
      icon: Dumbbell,
      features: ['24/7 Access', 'Personal Trainers', 'Yoga Studio', 'Peloton Bikes']
    }
  ];

  const rooms = [
    {
      id: 1,
      title: 'Ocean View Suite',
      description: 'Wake up to stunning Pacific views in our signature suite. Features floor-to-ceiling windows, private balcony, and luxurious amenities.',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
      size: '850 sq ft',
      capacity: '2 Adults',
      price: 'From $799/night'
    },
    {
      id: 2,
      title: 'Presidential Villa',
      description: 'The pinnacle of luxury living. Private infinity pool, personal butler, and direct beach access make this our most exclusive accommodation.',
      image: 'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800&q=80',
      size: '3,500 sq ft',
      capacity: '6 Adults',
      price: 'From $4,999/night'
    },
    {
      id: 3,
      title: 'Family Bungalow',
      description: 'Spacious two-bedroom bungalow perfect for families. Kid-friendly amenities, connecting rooms, and garden views.',
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80',
      size: '1,200 sq ft',
      capacity: '4 Adults + 2 Children',
      price: 'From $1,299/night'
    },
    {
      id: 4,
      title: 'Beachfront Cabana',
      description: 'Steps from the sand, our beachfront cabanas offer intimate privacy with direct ocean access and outdoor shower.',
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
      size: '650 sq ft',
      capacity: '2 Adults',
      price: 'From $999/night'
    }
  ];

  const additionalAmenities = [
    { icon: Wine, title: 'Wine Cellar', description: '2,000+ bottles' },
    { icon: Car, title: 'Valet Parking', description: 'Complimentary' },
    { icon: Wifi, title: 'High-Speed WiFi', description: 'Property-wide' },
    { icon: Clock, title: '24hr Concierge', description: 'At your service' },
  ];

  return (
    <div className="bg-[#050505] min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden" data-testid="amenities-hero">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: heroY }}
        >
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80')`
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
            <h1 className="font-heading font-black text-5xl sm:text-6xl lg:text-7xl uppercase tracking-tighter text-white" data-testid="amenities-title">
              Amenities & <span className="text-gradient">Rooms</span>
            </h1>
            <p className="text-[#A1A1AA] text-lg mt-6 max-w-2xl mx-auto">
              Discover world-class facilities and luxurious accommodations designed for the ultimate escape
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Amenities */}
      <section className="section-padding" data-testid="main-amenities">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection direction="up" className="mb-16">
            <span className="inline-block px-4 py-2 border border-[#E62429]/50 text-[#E62429] text-sm font-medium tracking-[0.3em] uppercase mb-6">
              World-Class Facilities
            </span>
            <h2 className="font-heading font-black text-4xl md:text-5xl uppercase tracking-tight text-white">
              Premium <span className="text-gradient">Amenities</span>
            </h2>
          </AnimatedSection>

          <div className="space-y-24">
            {amenities.map((amenity, index) => {
              const Icon = amenity.icon;
              const isEven = index % 2 === 0;
              
              return (
                <div 
                  key={amenity.id}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:flex-row-reverse' : ''}`}
                  data-testid={`amenity-detail-${amenity.id}`}
                >
                  <AnimatedSection direction={isEven ? 'left' : 'right'} className={!isEven ? 'lg:order-2' : ''}>
                    <div className="relative overflow-hidden group">
                      <img
                        src={amenity.image}
                        alt={amenity.title}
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
                      {amenity.title}
                    </h3>
                    <p className="text-[#A1A1AA] text-lg leading-relaxed mb-8">
                      {amenity.description}
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      {amenity.features.map((feature, i) => (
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

      {/* Additional Amenities Strip */}
      <section className="py-16 bg-[#0F0F11] border-y border-white/5" data-testid="additional-amenities">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {additionalAmenities.map((item, index) => {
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

      {/* Rooms Section */}
      <section className="section-padding" data-testid="rooms-section">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection direction="up" className="text-center mb-16">
            <span className="inline-block px-4 py-2 border border-[#E62429]/50 text-[#E62429] text-sm font-medium tracking-[0.3em] uppercase mb-6">
              Luxurious Accommodations
            </span>
            <h2 className="font-heading font-black text-4xl md:text-5xl uppercase tracking-tight text-white">
              Our <span className="text-gradient">Rooms</span>
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8">
            {rooms.map((room, index) => (
              <AnimatedSection
                key={room.id}
                direction={index % 2 === 0 ? 'left' : 'right'}
                delay={index * 0.1}
              >
                <div 
                  className="card-hover bg-[#161618] border border-white/5 overflow-hidden group"
                  data-testid={`room-card-${room.id}`}
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.title}
                      className="card-image w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-[#E62429] px-4 py-2">
                      <span className="font-bold text-white text-sm">{room.price}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading font-bold text-2xl text-white mb-3 uppercase">
                      {room.title}
                    </h3>
                    <p className="text-[#A1A1AA] text-sm mb-4">
                      {room.description}
                    </p>
                    <div className="flex items-center gap-6 pt-4 border-t border-white/5">
                      <div className="flex items-center gap-2">
                        <Bed size={16} className="text-[#E62429]" />
                        <span className="text-white text-sm">{room.size}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users size={16} className="text-[#E62429]" />
                        <span className="text-white text-sm">{room.capacity}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection direction="up" delay={0.4} className="text-center mt-12">
            <Link
              to="/#contact"
              className="btn-skewed bg-[#E62429] hover:bg-[#C41E23] text-white px-10 py-4 font-bold tracking-[0.2em] uppercase transition-all duration-300 glow-red-hover inline-block"
              data-testid="book-room-btn"
            >
              <span>Book Your Room</span>
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Amenities;

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Award, 
  Target, 
  Eye, 
  Heart,
  Calendar,
  Trophy,
  Building2,
  Lightbulb,
  CheckCircle,
  Star
} from 'lucide-react';
import AnimatedSection from '../components/UI/AnimatedSection';

const About: React.FC = () => {
  const values = [
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We embrace cutting-edge technologies and creative solutions to deliver exceptional results.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Heart,
      title: 'Trust',
      description: 'Building lasting relationships through transparency, reliability, and honest communication.',
      color: 'from-red-500 to-red-600'
    },
    {
      icon: Award,
      title: 'Quality',
      description: 'Uncompromising commitment to excellence in every aspect of our work and service.',
      color: 'from-amber-500 to-amber-600'
    },
    {
      icon: Users,
      title: 'Client-First',
      description: 'Your vision drives our mission. We prioritize your needs and exceed expectations.',
      color: 'from-green-500 to-green-600'
    }
  ];

  const timeline = [
    {
      year: '2008',
      title: 'Company Founded',
      description: 'Dreamboat Infra was established with a vision to revolutionize construction industry.',
      icon: Building2
    },
    {
      year: '2011',
      title: 'First Major Project',
      description: 'Completed our first commercial complex, setting new standards for quality.',
      icon: Trophy
    },
    {
      year: '2015',
      title: 'Interior Design Division',
      description: 'Expanded services to include comprehensive interior design solutions.',
      icon: Lightbulb
    },
    {
      year: '2018',
      title: '100+ Projects Milestone',
      description: 'Achieved significant milestone with over 100 successful project completions.',
      icon: CheckCircle
    },
    {
      year: '2021',
      title: 'Sustainability Focus',
      description: 'Launched green building initiatives and sustainable construction practices.',
      icon: Heart
    },
    {
      year: '2024',
      title: 'Industry Recognition',
      description: 'Received multiple awards for excellence in construction and design innovation.',
      icon: Star
    }
  ];

  const team = [
    {
      name: 'John Anderson',
      position: 'Founder & CEO',
      experience: '20+ years',
      specialty: 'Strategic Leadership',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg'
    },
    {
      name: 'Sarah Mitchell',
      position: 'Chief Architect',
      experience: '15+ years',
      specialty: 'Sustainable Design',
      image: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg'
    },
    {
      name: 'Michael Chen',
      position: 'Project Director',
      experience: '18+ years',
      specialty: 'Project Management',
      image: 'https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg'
    },
    {
      name: 'Emily Rodriguez',
      position: 'Interior Design Lead',
      experience: '12+ years',
      specialty: 'Luxury Interiors',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg'
    },
    {
      name: 'David Thompson',
      position: 'Construction Manager',
      experience: '16+ years',
      specialty: 'Commercial Projects',
      image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg'
    },
    {
      name: 'Lisa Park',
      position: 'Quality Assurance Head',
      experience: '14+ years',
      specialty: 'Quality Control',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg'
    }
  ];

  const achievements = [
    { number: '500+', label: 'Projects Completed', icon: Building2 },
    { number: '15+', label: 'Years of Excellence', icon: Calendar },
    { number: '50+', label: 'Expert Professionals', icon: Users },
    { number: '25+', label: 'Industry Awards', icon: Trophy }
  ];

  return (
    <div className="bg-white dark:bg-gray-900 transition-colors duration-300 pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              About <span className="text-amber-500">Dreamboat Infra</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Building dreams into reality for over 15 years. We are more than just a construction company – 
              we are your partners in creating spaces that inspire, function beautifully, and stand the test of time.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg"
                  alt="Construction site"
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-8 -right-8 bg-amber-500 text-white p-6 rounded-2xl shadow-lg">
                  <div className="text-3xl font-bold">15+</div>
                  <div className="text-sm">Years Experience</div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Our Story
              </h2>
              <div className="space-y-6 text-gray-600 dark:text-gray-300 leading-relaxed">
                <p>
                  Dreamboat Infra was founded in 2008 with a simple yet powerful vision: to turn construction 
                  and design dreams into stunning realities. What started as a small team of passionate builders 
                  has grown into one of the region's most trusted construction and interior design companies.
                </p>
                <p>
                  Our journey began when our founder, John Anderson, recognized the need for a construction 
                  company that truly understood the importance of combining functionality with aesthetic appeal. 
                  With years of experience in both construction and design, we set out to create spaces that 
                  not only meet practical needs but also inspire and delight.
                </p>
                <p>
                  Today, we specialize in creating functional, aesthetic, and sustainable spaces that reflect 
                  our clients' unique personalities and requirements. From luxury residential complexes to 
                  cutting-edge commercial developments, we bring innovation, expertise, and unwavering 
                  commitment to every project.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Values */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Our Foundation
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <AnimatedSection>
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
                <Target className="w-16 h-16 text-amber-500 mb-6" />
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Our Mission
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  To deliver exceptional construction and interior design solutions that exceed client 
                  expectations while maintaining the highest standards of quality, innovation, and sustainability.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
                <Eye className="w-16 h-16 text-amber-500 mb-6" />
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Our Vision
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  To be the leading construction and design company, recognized for transforming spaces 
                  into inspiring environments that enhance lives and communities for generations to come.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
                <Heart className="w-16 h-16 text-amber-500 mb-6" />
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Our Promise
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Every project is a commitment to excellence. We promise to deliver not just buildings, 
                  but dreams realized through meticulous craftsmanship and innovative design solutions.
                </p>
              </div>
            </AnimatedSection>
          </div>

          {/* Core Values */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div
                  className="text-center group cursor-pointer"
                  whileHover={{ y: -10 }}
                >
                  <div className={`w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r ${value.color} flex items-center justify-center group-hover:shadow-lg transition-all duration-300`}>
                    <value.icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    {value.description}
                  </p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Our Journey
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              From humble beginnings to industry leadership, explore the key milestones 
              that have shaped our company's growth and success.
            </p>
          </AnimatedSection>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-amber-500 hidden md:block" />

            <div className="space-y-16">
              {timeline.map((item, index) => (
                <AnimatedSection key={index} delay={index * 0.1}>
                  <div className={`flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-col md:flex-row`}>
                    <div className={`flex-1 ${
                      index % 2 === 0 ? 'md:text-right md:pr-16' : 'md:text-left md:pl-16'
                    } text-center md:text-left`}>
                      <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
                        <div className="text-2xl font-bold text-amber-500 mb-2">{item.year}</div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                          {item.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {/* Timeline icon */}
                    <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center shadow-lg z-10 my-8 md:my-0">
                      <item.icon className="w-8 h-8 text-white" />
                    </div>

                    <div className="flex-1" />
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-gradient-to-r from-amber-500 to-amber-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              Our Achievements
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="text-center text-white">
                  <achievement.icon className="w-16 h-16 mx-auto mb-4 opacity-80" />
                  <motion.div
                    className="text-4xl md:text-5xl font-bold mb-2"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    {achievement.number}
                  </motion.div>
                  <p className="text-amber-100 font-medium">
                    {achievement.label}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Meet Our Expert Team
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Behind every successful project is a team of dedicated professionals. 
              Get to know the experts who bring your vision to life.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div
                  className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
                  whileHover={{ y: -10 }}
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <div className="text-sm font-medium">{member.experience}</div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                      {member.name}
                    </h3>
                    <p className="text-amber-500 font-medium mb-2">{member.position}</p>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      Specializing in {member.specialty}
                    </p>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
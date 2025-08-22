import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Award, 
  Users, 
  Clock, 
  Star,
  Building,
  Palette,
  Wrench,
  BarChart3,
  Quote
} from 'lucide-react';
import AnimatedSection from '../components/UI/AnimatedSection';
import ConstructionAnimation from '../components/UI/ConstructionAnimation';

const Home: React.FC = () => {
  const services = [
    {
      icon: Building,
      title: 'Construction',
      description: 'Complete construction solutions from foundation to finishing',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Palette,
      title: 'Interior Design',
      description: 'Stunning interior designs that reflect your personality',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Wrench,
      title: 'Renovation',
      description: 'Transform your existing spaces into modern masterpieces',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: BarChart3,
      title: 'Project Management',
      description: 'End-to-end project management for seamless execution',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const whyChooseUs = [
    { title: 'Trusted Expertise', description: '15+ years of industry experience' },
    { title: 'Innovative Designs', description: 'Cutting-edge architectural solutions' },
    { title: 'On-Time Delivery', description: '98% projects completed on schedule' },
    { title: 'Client Satisfaction', description: '500+ happy customers and counting' }
  ];

  const featuredProjects = [
    {
      title: 'Luxury Villa Complex',
      description: 'Modern residential development with sustainable features',
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg',
      category: 'Residential'
    },
    {
      title: 'Corporate Office Tower',
      description: 'State-of-the-art commercial building with smart technology',
      image: 'https://images.pexels.com/photos/2883049/pexels-photo-2883049.jpeg',
      category: 'Commercial'
    },
    {
      title: 'Contemporary Interior',
      description: 'Elegant interior design for modern living spaces',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      category: 'Interior'
    },
    {
      title: 'Boutique Hotel',
      description: 'Luxury hospitality project with unique architectural elements',
      image: 'https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg',
      category: 'Hospitality'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Homeowner',
      content: 'Dreamboat Infra transformed our vision into reality. Their attention to detail and professionalism exceeded our expectations.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Business Owner',
      content: 'The team delivered our commercial project on time and within budget. Outstanding quality and service throughout.',
      rating: 5
    },
    {
      name: 'Emma Williams',
      role: 'Property Developer',
      content: 'Working with Dreamboat Infra was a pleasure. They brought innovation and efficiency to our residential complex project.',
      rating: 5
    }
  ];

  return (
    <div className="bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black opacity-90" />
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg')] bg-cover bg-center" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mb-12"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              From <span className="text-amber-500">Vision</span> to{' '}
              <span className="text-amber-500">Reality</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              We Build, We Design, We Deliver
            </p>
          </motion.div>

          {/* Construction Animation */}
          <AnimatedSection delay={1}>
            <ConstructionAnimation />
          </AnimatedSection>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 4.5 }}
            className="mt-16"
          >
            <p className="text-2xl md:text-3xl text-white font-semibold mb-8">
              "From Vision to Reality – We Build, We Design, We Deliver."
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-amber-600 hover:to-amber-700 transition-all duration-300 transform hover:scale-105"
            >
              <span>Start Your Project</span>
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              About Dreamboat Infra
            </h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                We are a trusted name in construction and interiors, delivering quality projects on time with 
                innovation, sustainability, and excellence. Our team of experienced professionals is committed 
                to transforming your dreams into architectural masterpieces.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                With over 15 years of industry expertise, we have successfully completed hundreds of projects 
                ranging from luxury residential complexes to cutting-edge commercial developments. Our commitment 
                to quality, innovation, and client satisfaction sets us apart in the industry.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '500+', label: 'Projects Completed' },
              { number: '15+', label: 'Years Experience' },
              { number: '50+', label: 'Expert Team' },
              { number: '98%', label: 'Client Satisfaction' }
            ].map((stat, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="text-center">
                  <motion.div
                    className="text-4xl font-bold text-amber-500 mb-2"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    {stat.number}
                  </motion.div>
                  <p className="text-gray-600 dark:text-gray-300 font-medium">
                    {stat.label}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Our Services at a Glance
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              From concept to completion, we provide comprehensive construction and design solutions 
              tailored to your unique needs and vision.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 h-full hover:shadow-2xl transition-all duration-300"
                  whileHover={{ y: -10 }}
                >
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${service.color} flex items-center justify-center mb-6`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {service.description}
                  </p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-r from-amber-500 to-amber-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              Why Choose Us
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="text-center text-white">
                  <Award className="w-12 h-12 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-amber-100">{item.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Featured Projects
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Explore our portfolio of exceptional projects that showcase our expertise 
              in construction and interior design.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div
                  className="bg-white dark:bg-gray-900 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
                  whileHover={{ y: -5 }}
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4 bg-amber-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {project.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {project.description}
                    </p>
                    <Link
                      to="/portfolio"
                      className="inline-flex items-center space-x-1 text-amber-500 hover:text-amber-600 font-medium"
                    >
                      <span>View Details</span>
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Client Testimonials
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what our satisfied clients have to say 
              about their experience working with us.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300"
                  whileHover={{ y: -5 }}
                >
                  <div className="flex items-center mb-4">
                    <Quote className="w-8 h-8 text-amber-500 mr-2" />
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mb-6 italic">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </h4>
                    <p className="text-amber-500 text-sm">{testimonial.role}</p>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Build Your Dream?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Let's discuss your project and turn your vision into reality. 
              Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-amber-600 hover:to-amber-700 transition-all duration-300 transform hover:scale-105"
              >
                <span>Contact Us Today</span>
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center space-x-2 border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-gray-900 transition-all duration-300"
              >
                <span>View Our Work</span>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Home;
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Building,
  Palette,
  Wrench,
  BarChart3,
  Home,
  Building2,
  Factory,
  Sofa,
  Sparkles,
  Minimize,
  Crown,
  Users,
  Calendar,
  Target,
  CheckCircle,
  ArrowRight,
  Shield,
  Zap,
  Award
} from 'lucide-react';
import AnimatedSection from '../components/UI/AnimatedSection';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  const mainServices = [
    {
      icon: Building,
      title: 'Construction Services',
      description: 'Comprehensive construction solutions from foundation to finish',
      color: 'from-blue-500 to-blue-600',
      features: ['Quality Materials', 'Expert Craftsmanship', 'Timely Delivery', 'Safety Standards'],
      subcategories: [
        {
          icon: Home,
          title: 'Residential Construction',
          description: 'Custom homes, apartments, and residential complexes designed for modern living.',
          image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg'
        },
        {
          icon: Building2,
          title: 'Commercial Construction',
          description: 'Office buildings, retail spaces, and commercial complexes built to last.',
          image: 'https://images.pexels.com/photos/2883049/pexels-photo-2883049.jpeg'
        },
        {
          icon: Factory,
          title: 'Industrial Construction',
          description: 'Manufacturing facilities, warehouses, and industrial infrastructure.',
          image: 'https://images.pexels.com/photos/1106473/pexels-photo-1106473.jpeg'
        }
      ]
    },
    {
      icon: Palette,
      title: 'Interior Design',
      description: 'Transform spaces with innovative and beautiful interior solutions',
      color: 'from-purple-500 to-purple-600',
      features: ['Custom Designs', 'Space Planning', '3D Visualization', 'Project Coordination'],
      subcategories: [
        {
          icon: Sofa,
          title: 'Modern Interiors',
          description: 'Clean lines, functional furniture, and contemporary design elements.',
          image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg'
        },
        {
          icon: Sparkles,
          title: 'Contemporary Design',
          description: 'Current trends with timeless appeal and sophisticated aesthetics.',
          image: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg'
        },
        {
          icon: Minimize,
          title: 'Minimalist Style',
          description: 'Less is more approach with focus on simplicity and functionality.',
          image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg'
        },
        {
          icon: Crown,
          title: 'Luxury Interiors',
          description: 'High-end materials and exclusive designs for sophisticated spaces.',
          image: 'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg'
        }
      ]
    },
    {
      icon: Wrench,
      title: 'Renovation & Remodeling',
      description: 'Breathe new life into existing spaces with expert renovation',
      color: 'from-green-500 to-green-600',
      features: ['Space Optimization', 'Modern Updates', 'Structural Changes', 'Value Enhancement'],
      subcategories: [
        {
          icon: Building2,
          title: 'Office Renovation',
          description: 'Modern workplace transformations for improved productivity and aesthetics.',
          image: 'https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg'
        },
        {
          icon: Home,
          title: 'Home Remodeling',
          description: 'Complete home makeovers including kitchens, bathrooms, and living spaces.',
          image: 'https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg'
        }
      ]
    },
    {
      icon: BarChart3,
      title: 'Project Management',
      description: 'End-to-end project coordination ensuring seamless execution',
      color: 'from-orange-500 to-orange-600',
      features: ['Timeline Management', 'Budget Control', 'Quality Assurance', 'Risk Management'],
      subcategories: [
        {
          icon: Calendar,
          title: 'Planning & Scheduling',
          description: 'Detailed project planning with realistic timelines and milestones.',
          image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg'
        },
        {
          icon: Users,
          title: 'Team Coordination',
          description: 'Expert coordination of contractors, suppliers, and stakeholders.',
          image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg'
        },
        {
          icon: Target,
          title: 'Quality Control',
          description: 'Rigorous quality checks at every phase of the project.',
          image: 'https://images.pexels.com/photos/1181472/pexels-photo-1181472.jpeg'
        }
      ]
    }
  ];

  const processSteps = [
    {
      number: '01',
      title: 'Consultation',
      description: 'We start with understanding your vision, requirements, and budget.',
      icon: Users
    },
    {
      number: '02',
      title: 'Design & Planning',
      description: 'Our experts create detailed plans and 3D visualizations for your approval.',
      icon: Palette
    },
    {
      number: '03',
      title: 'Execution',
      description: 'Skilled craftsmen bring the design to life with precision and quality.',
      icon: Building
    },
    {
      number: '04',
      title: 'Delivery',
      description: 'We deliver your completed project on time and within budget.',
      icon: CheckCircle
    }
  ];

  const whyChooseUs = [
    {
      icon: Shield,
      title: 'Quality Assurance',
      description: 'Rigorous quality control at every stage of the project'
    },
    {
      icon: Zap,
      title: 'Fast Turnaround',
      description: 'Efficient processes that deliver results without compromising quality'
    },
    {
      icon: Award,
      title: 'Expert Team',
      description: 'Skilled professionals with years of industry experience'
    },
    {
      icon: CheckCircle,
      title: 'Guaranteed Results',
      description: 'We stand behind our work with comprehensive warranties'
    }
  ];

  return (
    <div className="bg-white dark:bg-gray-900 transition-colors duration-300 pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Our <span className="text-amber-500">Services</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              From concept to completion, we offer comprehensive construction and design solutions 
              that transform your vision into stunning reality. Explore our full range of services 
              designed to meet your unique needs.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Main Services */}
      {mainServices.map((service, serviceIndex) => (
        <section key={serviceIndex} className={`py-20 ${serviceIndex % 2 === 1 ? 'bg-gray-50 dark:bg-gray-800' : ''}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Service Header */}
            <AnimatedSection className="text-center mb-16">
              <div className={`w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r ${service.color} flex items-center justify-center`}>
                <service.icon className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                {service.title}
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
                {service.description}
              </p>
              
              {/* Service Features */}
              <div className="flex flex-wrap justify-center gap-4">
                {service.features.map((feature, index) => (
                  <span
                    key={index}
                    className="bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 px-4 py-2 rounded-full text-sm font-medium"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </AnimatedSection>

            {/* Service Subcategories */}
            <div className={`grid grid-cols-1 ${
              service.subcategories.length === 2 ? 'md:grid-cols-2' :
              service.subcategories.length === 3 ? 'md:grid-cols-3' :
              'md:grid-cols-2 lg:grid-cols-3'
            } gap-8`}>
              {service.subcategories.map((subcategory, index) => (
                <AnimatedSection key={index} delay={index * 0.1}>
                  <motion.div
                    className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
                    whileHover={{ y: -10 }}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={subcategory.image}
                        alt={subcategory.title}
                        className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <div className="absolute top-4 left-4">
                        <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${service.color} flex items-center justify-center`}>
                          <subcategory.icon className="w-6 h-6 text-white" />
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                        {subcategory.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        {subcategory.description}
                      </p>
                      <Link
                        to="/contact"
                        className="inline-flex items-center space-x-1 text-amber-500 hover:text-amber-600 font-medium"
                      >
                        <span>Learn More</span>
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Our Process */}
      <section className="py-20 bg-gradient-to-r from-amber-500 to-amber-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              Our Process
            </h2>
            <p className="text-xl text-amber-100 max-w-3xl mx-auto">
              We follow a proven process that ensures your project is delivered 
              on time, within budget, and exceeds your expectations.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="text-center text-white">
                  <div className="relative mb-8">
                    <div className="w-20 h-20 mx-auto bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                      <step.icon className="w-10 h-10" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-white text-amber-500 rounded-full flex items-center justify-center text-sm font-bold">
                      {step.number}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-amber-100">{step.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Why Choose Our Services
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              We combine expertise, innovation, and dedication to deliver exceptional results 
              that stand the test of time.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="text-center group cursor-pointer">
                  <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full flex items-center justify-center group-hover:shadow-lg transition-all duration-300">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {item.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Let's discuss your vision and create something extraordinary together. 
              Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-amber-600 hover:to-amber-700 transition-all duration-300 transform hover:scale-105"
              >
                <span>Get Free Quote</span>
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

export default Services;
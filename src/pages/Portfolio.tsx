import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ExternalLink,
  Calendar,
  MapPin,
  Users,
  Square,
  Award,
  Filter,
  X
} from 'lucide-react';
import AnimatedSection from '../components/UI/AnimatedSection';

const Portfolio: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const categories = ['All', 'Residential', 'Commercial', 'Interior', 'Hospitality', 'Industrial'];

  const projects = [
    {
      id: 1,
      title: 'Luxury Villa Complex',
      category: 'Residential',
      description: 'A stunning collection of luxury villas featuring modern architecture and sustainable design elements.',
      location: 'Beverly Hills, CA',
      year: '2023',
      area: '15,000 sq ft',
      client: 'Elite Residences',
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg',
      gallery: [
        'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg',
        'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
        'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg'
      ],
      features: ['Smart Home Technology', 'Solar Panels', 'Infinity Pool', 'Private Garden'],
      status: 'Completed'
    },
    {
      id: 2,
      title: 'Corporate Office Tower',
      category: 'Commercial',
      description: 'A 20-story state-of-the-art office building with cutting-edge technology and sustainable features.',
      location: 'Downtown LA, CA',
      year: '2023',
      area: '200,000 sq ft',
      client: 'Tech Solutions Corp',
      image: 'https://images.pexels.com/photos/2883049/pexels-photo-2883049.jpeg',
      gallery: [
        'https://images.pexels.com/photos/2883049/pexels-photo-2883049.jpeg',
        'https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg',
        'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg'
      ],
      features: ['LEED Certified', 'Sky Gardens', 'Smart Elevators', 'Conference Centers'],
      status: 'Completed'
    },
    {
      id: 3,
      title: 'Contemporary Interior Design',
      category: 'Interior',
      description: 'Modern interior transformation of a luxury penthouse with minimalist design principles.',
      location: 'Manhattan, NY',
      year: '2023',
      area: '5,000 sq ft',
      client: 'Private Client',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      gallery: [
        'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
        'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg',
        'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg'
      ],
      features: ['Custom Furniture', 'Italian Marble', 'Smart Lighting', 'Wine Cellar'],
      status: 'Completed'
    },
    {
      id: 4,
      title: 'Boutique Hotel Renovation',
      category: 'Hospitality',
      description: 'Complete renovation of a historic hotel with modern amenities while preserving original character.',
      location: 'San Francisco, CA',
      year: '2022',
      area: '50,000 sq ft',
      client: 'Heritage Hotels',
      image: 'https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg',
      gallery: [
        'https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg',
        'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
        'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg'
      ],
      features: ['Historic Preservation', 'Luxury Suites', 'Rooftop Terrace', 'Spa & Wellness'],
      status: 'Completed'
    },
    {
      id: 5,
      title: 'Modern Shopping Center',
      category: 'Commercial',
      description: 'A contemporary retail complex with innovative design and sustainable features.',
      location: 'Phoenix, AZ',
      year: '2022',
      area: '100,000 sq ft',
      client: 'Retail Ventures LLC',
      image: 'https://images.pexels.com/photos/2883049/pexels-photo-2883049.jpeg',
      gallery: [
        'https://images.pexels.com/photos/2883049/pexels-photo-2883049.jpeg',
        'https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg'
      ],
      features: ['Skylight Design', 'Green Roof', 'Electric Vehicle Charging', 'Public Art'],
      status: 'Completed'
    },
    {
      id: 6,
      title: 'Industrial Manufacturing Facility',
      category: 'Industrial',
      description: 'State-of-the-art manufacturing facility designed for efficiency and worker safety.',
      location: 'Austin, TX',
      year: '2022',
      area: '75,000 sq ft',
      client: 'Manufacturing Inc.',
      image: 'https://images.pexels.com/photos/1106473/pexels-photo-1106473.jpeg',
      gallery: [
        'https://images.pexels.com/photos/1106473/pexels-photo-1106473.jpeg',
        'https://images.pexels.com/photos/2883049/pexels-photo-2883049.jpeg'
      ],
      features: ['Clean Room Technology', 'Energy Efficient Systems', 'Safety Features', 'Automated Systems'],
      status: 'Completed'
    },
    {
      id: 7,
      title: 'Luxury Residential Complex',
      category: 'Residential',
      description: 'High-end residential development with premium amenities and modern architecture.',
      location: 'Miami, FL',
      year: '2023',
      area: '300,000 sq ft',
      client: 'Oceanview Developers',
      image: 'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg',
      gallery: [
        'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg',
        'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg'
      ],
      features: ['Ocean Views', 'Private Beach Access', 'Fitness Center', 'Concierge Service'],
      status: 'In Progress'
    },
    {
      id: 8,
      title: 'Executive Interior Makeover',
      category: 'Interior',
      description: 'Complete interior renovation of executive offices with modern and functional design.',
      location: 'Chicago, IL',
      year: '2023',
      area: '8,000 sq ft',
      client: 'Executive Solutions',
      image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg',
      gallery: [
        'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg',
        'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg'
      ],
      features: ['Ergonomic Design', 'Acoustic Solutions', 'Natural Lighting', 'Technology Integration'],
      status: 'Completed'
    }
  ];

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="bg-white dark:bg-gray-900 transition-colors duration-300 pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Our <span className="text-amber-500">Portfolio</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Explore our collection of exceptional projects that showcase our expertise in construction, 
              design, and innovation. Each project tells a unique story of vision transformed into reality.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="flex flex-wrap justify-center gap-4">
              <Filter className="w-6 h-6 text-gray-600 dark:text-gray-400 mr-2" />
              {categories.map((category) => (
                <motion.button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-amber-500 text-white shadow-lg'
                      : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-amber-100 dark:hover:bg-gray-600'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {category}
                </motion.button>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence>
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                  whileHover={{ y: -10 }}
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="bg-amber-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {project.category}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        project.status === 'Completed' 
                          ? 'bg-green-500 text-white' 
                          : 'bg-blue-500 text-white'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                      <div className="flex items-center text-sm">
                        <MapPin size={14} className="mr-1" />
                        {project.location}
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center">
                        <Calendar size={14} className="mr-1" />
                        {project.year}
                      </div>
                      <div className="flex items-center">
                        <Square size={14} className="mr-1" />
                        {project.area}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-2xl max-w-4xl max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-64 md:h-96 object-cover"
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
                >
                  <X size={20} />
                </button>
                <div className="absolute bottom-4 left-4 text-white">
                  <h2 className="text-3xl font-bold mb-2">{selectedProject.title}</h2>
                  <div className="flex items-center">
                    <MapPin size={16} className="mr-2" />
                    {selectedProject.location}
                  </div>
                </div>
              </div>

              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                      Project Details
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                      {selectedProject.description}
                    </p>

                    <div className="space-y-3 mb-6">
                      <div className="flex items-center">
                        <Calendar className="w-5 h-5 text-amber-500 mr-3" />
                        <span className="text-gray-600 dark:text-gray-300">
                          Completed in {selectedProject.year}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <Square className="w-5 h-5 text-amber-500 mr-3" />
                        <span className="text-gray-600 dark:text-gray-300">
                          {selectedProject.area}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <Users className="w-5 h-5 text-amber-500 mr-3" />
                        <span className="text-gray-600 dark:text-gray-300">
                          Client: {selectedProject.client}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <Award className="w-5 h-5 text-amber-500 mr-3" />
                        <span className="text-gray-600 dark:text-gray-300">
                          Status: {selectedProject.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                      Key Features
                    </h3>
                    <div className="grid grid-cols-1 gap-3">
                      {selectedProject.features.map((feature: string, index: number) => (
                        <div key={index} className="flex items-center">
                          <div className="w-2 h-2 bg-amber-500 rounded-full mr-3"></div>
                          <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Gallery */}
                {selectedProject.gallery && selectedProject.gallery.length > 1 && (
                  <div className="mt-8">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                      Project Gallery
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {selectedProject.gallery.slice(1).map((image: string, index: number) => (
                        <img
                          key={index}
                          src={image}
                          alt={`${selectedProject.title} - Image ${index + 2}`}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-amber-500 to-amber-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-6">
              Portfolio Highlights
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '500+', label: 'Projects Completed' },
              { number: '2M+', label: 'Sq Ft Built' },
              { number: '98%', label: 'On-Time Delivery' },
              { number: '25+', label: 'Industry Awards' }
            ].map((stat, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="text-center text-white">
                  <motion.div
                    className="text-4xl md:text-5xl font-bold mb-2"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    {stat.number}
                  </motion.div>
                  <p className="text-amber-100 font-medium">{stat.label}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
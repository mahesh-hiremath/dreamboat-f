import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Clock, User, ArrowRight, Tag, TrendingUp, Lightbulb, Icon as Eco, Home, Building, Palette } from 'lucide-react';
import AnimatedSection from '../components/UI/AnimatedSection';

const Blog: React.FC = () => {
  const featuredPost = {
    id: 1,
    title: 'The Future of Sustainable Construction: Green Building Technologies in 2024',
    excerpt: 'Discover how innovative green technologies are revolutionizing the construction industry and creating more sustainable, energy-efficient buildings for the future.',
    content: `The construction industry is undergoing a remarkable transformation as we embrace sustainable building practices and cutting-edge green technologies. In 2024, we're witnessing unprecedented innovations that are not only reducing environmental impact but also creating healthier, more efficient spaces for occupants.

    Smart building systems now integrate AI-powered energy management, reducing consumption by up to 40% compared to traditional buildings. Solar panel efficiency has improved dramatically, with new photovoltaic cells achieving over 26% efficiency rates. Green roofs and living walls are becoming standard features, providing natural insulation and improving air quality.

    The use of recycled and sustainable materials has expanded beyond traditional options. We're now working with innovative materials like cross-laminated timber (CLT), recycled steel, and even bio-based insulation made from agricultural waste. These materials not only reduce environmental impact but often provide superior performance characteristics.

    Water management systems have evolved to include greywater recycling, rainwater harvesting, and permeable concrete that helps manage stormwater runoff. These integrated systems can reduce a building's water consumption by up to 50% while contributing to urban sustainability goals.

    The future of construction is clearly green, and we're excited to be at the forefront of this transformation, delivering buildings that are not just structures, but positive contributors to environmental health and occupant wellbeing.`,
    author: 'Sarah Mitchell',
    date: '2024-01-15',
    readTime: '8 min read',
    category: 'Sustainability',
    image: 'https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg',
    tags: ['Green Building', 'Sustainability', 'Innovation', 'Technology']
  };

  const blogPosts = [
    {
      id: 2,
      title: 'Top Interior Design Trends Transforming Homes in 2024',
      excerpt: 'From biophilic design to smart home integration, explore the latest trends that are reshaping modern interior design.',
      author: 'Emily Rodriguez',
      date: '2024-01-12',
      readTime: '6 min read',
      category: 'Interior Design',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      tags: ['Design Trends', 'Interior Design', 'Home Decor']
    },
    {
      id: 3,
      title: 'How Smart Construction Technology is Reducing Project Costs',
      excerpt: 'Learn how IoT sensors, AI, and automation are streamlining construction processes and delivering significant cost savings.',
      author: 'Michael Chen',
      date: '2024-01-10',
      readTime: '7 min read',
      category: 'Technology',
      image: 'https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg',
      tags: ['Smart Construction', 'Technology', 'Cost Reduction']
    },
    {
      id: 4,
      title: 'Maximizing Small Spaces: Creative Solutions for Urban Living',
      excerpt: 'Discover innovative design strategies that make small urban spaces feel larger, more functional, and beautifully organized.',
      author: 'Lisa Park',
      date: '2024-01-08',
      readTime: '5 min read',
      category: 'Design Tips',
      image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg',
      tags: ['Small Spaces', 'Urban Design', 'Space Planning']
    },
    {
      id: 5,
      title: 'The Rise of Modular Construction: Benefits and Applications',
      excerpt: 'Explore how modular construction is revolutionizing the building industry with faster timelines and improved quality control.',
      author: 'David Thompson',
      date: '2024-01-05',
      readTime: '6 min read',
      category: 'Construction',
      image: 'https://images.pexels.com/photos/2883049/pexels-photo-2883049.jpeg',
      tags: ['Modular Construction', 'Innovation', 'Efficiency']
    },
    {
      id: 6,
      title: 'Creating Wellness-Focused Workspaces: Design for Employee Health',
      excerpt: 'Learn how thoughtful office design can improve employee wellness, productivity, and overall job satisfaction.',
      author: 'John Anderson',
      date: '2024-01-03',
      readTime: '8 min read',
      category: 'Commercial Design',
      image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg',
      tags: ['Workplace Design', 'Employee Wellness', 'Productivity']
    },
    {
      id: 7,
      title: 'Luxury Home Features That Add Real Value',
      excerpt: 'Discover which luxury features provide the best return on investment and truly enhance your living experience.',
      author: 'Sarah Mitchell',
      date: '2024-01-01',
      readTime: '7 min read',
      category: 'Luxury Design',
      image: 'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg',
      tags: ['Luxury Homes', 'Property Value', 'Investment']
    }
  ];

  const categories = [
    { name: 'Sustainability', icon: Eco, count: 8 },
    { name: 'Interior Design', icon: Palette, count: 12 },
    { name: 'Technology', icon: Lightbulb, count: 6 },
    { name: 'Construction', icon: Building, count: 15 },
    { name: 'Design Tips', icon: Home, count: 10 }
  ];

  const trendingTags = [
    'Green Building', 'Smart Homes', 'Interior Trends', 'Sustainability', 
    'Construction Tech', 'Design Innovation', 'Urban Living', 'Luxury Design'
  ];

  return (
    <div className="bg-white dark:bg-gray-900 transition-colors duration-300 pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Insights & <span className="text-amber-500">Ideas</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Stay informed with the latest trends, insights, and innovations in construction and interior design. 
              Our expert team shares valuable knowledge to inspire your next project.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-3xl overflow-hidden shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8 lg:p-12 text-white">
                  <div className="flex items-center mb-4">
                    <TrendingUp className="w-6 h-6 mr-2" />
                    <span className="text-amber-100 font-medium">Featured Article</span>
                  </div>
                  <h2 className="text-3xl lg:text-4xl font-bold mb-4 leading-tight">
                    {featuredPost.title}
                  </h2>
                  <p className="text-amber-100 mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center mb-6 text-amber-100">
                    <User className="w-4 h-4 mr-2" />
                    <span className="mr-4">{featuredPost.author}</span>
                    <Calendar className="w-4 h-4 mr-2" />
                    <span className="mr-4">{new Date(featuredPost.date).toLocaleDateString()}</span>
                    <Clock className="w-4 h-4 mr-2" />
                    <span>{featuredPost.readTime}</span>
                  </div>
                  <button className="inline-flex items-center space-x-2 bg-white text-amber-500 px-6 py-3 rounded-full font-semibold hover:bg-amber-50 transition-colors">
                    <span>Read Full Article</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
                <div className="lg:h-full">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-64 lg:h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Blog Posts Grid */}
            <section className="pb-20">
              <AnimatedSection className="mb-12">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  Latest Articles
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                  Discover expert insights and stay updated with industry trends
                </p>
              </AnimatedSection>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {blogPosts.map((post, index) => (
                  <AnimatedSection key={post.id} delay={index * 0.1}>
                    <motion.article
                      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
                      whileHover={{ y: -5 }}
                    >
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="bg-amber-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                            {post.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                          {post.excerpt}
                        </p>
                        
                        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
                          <User className="w-4 h-4 mr-1" />
                          <span className="mr-4">{post.author}</span>
                          <Calendar className="w-4 h-4 mr-1" />
                          <span className="mr-4">{new Date(post.date).toLocaleDateString()}</span>
                          <Clock className="w-4 h-4 mr-1" />
                          <span>{post.readTime}</span>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {post.tags.map((tag, tagIndex) => (
                            <span
                              key={tagIndex}
                              className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded text-xs"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <Link
                          to={`/blog/${post.id}`}
                          className="inline-flex items-center space-x-1 text-amber-500 hover:text-amber-600 font-medium"
                        >
                          <span>Read More</span>
                          <ArrowRight size={16} />
                        </Link>
                      </div>
                    </motion.article>
                  </AnimatedSection>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-8">
              {/* Categories */}
              <AnimatedSection>
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    Categories
                  </h3>
                  <div className="space-y-3">
                    {categories.map((category, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center">
                          <category.icon className="w-5 h-5 text-amber-500 mr-3" />
                          <span className="text-gray-700 dark:text-gray-300">
                            {category.name}
                          </span>
                        </div>
                        <span className="bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 px-2 py-1 rounded-full text-xs">
                          {category.count}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>

              {/* Trending Tags */}
              <AnimatedSection>
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                    <Tag className="w-5 h-5 text-amber-500 mr-2" />
                    Trending Tags
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {trendingTags.map((tag, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 dark:bg-gray-700 hover:bg-amber-100 dark:hover:bg-amber-900/30 text-gray-600 dark:text-gray-300 hover:text-amber-800 dark:hover:text-amber-300 px-3 py-1 rounded-full text-sm cursor-pointer transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>

              {/* Newsletter Signup */}
              <AnimatedSection>
                <div className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl shadow-lg p-6 text-white">
                  <h3 className="text-xl font-semibold mb-3">
                    Stay Updated
                  </h3>
                  <p className="text-amber-100 mb-4 text-sm">
                    Get the latest insights delivered directly to your inbox.
                  </p>
                  <div className="space-y-3">
                    <input
                      type="email"
                      placeholder="Your email address"
                      className="w-full px-4 py-2 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/50"
                    />
                    <button className="w-full bg-white text-amber-500 px-4 py-2 rounded-lg font-semibold hover:bg-amber-50 transition-colors">
                      Subscribe Now
                    </button>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Have a Project in Mind?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Ready to transform your ideas into reality? Let's discuss your project 
              and explore how our expertise can bring your vision to life.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-amber-600 hover:to-amber-700 transition-all duration-300 transform hover:scale-105"
            >
              <span>Start Your Project</span>
              <ArrowRight size={20} />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Blog;
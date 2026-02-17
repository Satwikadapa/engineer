import React, { useState, useEffect, useRef } from 'react';
import { ExternalLink, Calendar, MapPin, Building } from 'lucide-react';

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elements = entry.target.querySelectorAll('.animate-on-scroll');
            elements.forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('animate');
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'fabrication', name: 'Fabrication' },
    { id: 'erection', name: 'Erection' },
    { id: 'piping', name: 'Piping' },
    { id: 'painting', name: 'Painting' }
  ];

  const projects = [
    {
      id: 1,
      title: "Steel Structure Fabrication - Power Plant",
      category: "fabrication",
      client: "Reliance Power Ltd.",
      location: "Gujarat, India",
      duration: "8 months",
      image: "https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      description: "Complete fabrication of steel structures for 500MW thermal power plant including boiler support structures and turbine foundations."
    },
    {
      id: 2,
      title: "Industrial Complex Erection",
      category: "erection",
      client: "Tata Steel",
      location: "Odisha, India",
      duration: "12 months",
      image: "https://images.pexels.com/photos/162568/construction-site-build-construction-work-162568.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      description: "Erection of pre-engineered buildings and heavy machinery installation for steel manufacturing facility."
    },
    {
      id: 3,
      title: "Underground Pipeline Network",
      category: "piping",
      client: "ONGC",
      location: "Rajasthan, India",
      duration: "6 months",
      image: "https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      description: "Installation of 50km underground pipeline network for oil and gas transportation with advanced leak detection systems."
    },
    {
      id: 4,
      title: "Chemical Plant Coating Project",
      category: "painting",
      client: "BASF India",
      location: "Maharashtra, India",
      duration: "4 months",
      image: "https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      description: "Specialized anti-corrosive coating application for chemical processing equipment and storage tanks."
    },
    {
      id: 5,
      title: "Refinery Maintenance Project",
      category: "fabrication",
      client: "Indian Oil Corporation",
      location: "Gujarat, India",
      duration: "10 months",
      image: "https://images.pexels.com/photos/236698/pexels-photo-236698.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      description: "Comprehensive maintenance including fabrication of replacement parts and structural modifications."
    },
    {
      id: 6,
      title: "Cement Plant Infrastructure",
      category: "erection",
      client: "UltraTech Cement",
      location: "Andhra Pradesh, India",
      duration: "14 months",
      image: "https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      description: "Complete erection of cement manufacturing equipment and conveyor systems for 5000 TPD capacity plant."
    }
  ];

  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section ref={sectionRef} id="projects" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="animate-on-scroll text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="text-orange-500">Projects</span>
          </h2>
          <p className="animate-on-scroll text-xl text-gray-600 max-w-3xl mx-auto">
            Showcasing our expertise through successful project deliveries across various 
            industrial sectors. Each project represents our commitment to excellence and innovation.
          </p>
        </div>

        {/* Category Filter */}
        <div className="animate-on-scroll flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 ${
                activeCategory === category.id
                  ? 'bg-orange-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="animate-on-scroll bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Project Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-blue-900/60 group-hover:bg-blue-900/40 transition-colors duration-300"></div>
                <div className="absolute top-4 right-4">
                  <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold capitalize">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-900 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Project Details */}
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-sm text-gray-600">
                    <Building className="w-4 h-4 mr-2 text-orange-500" />
                    <span>{project.client}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="w-4 h-4 mr-2 text-orange-500" />
                    <span>{project.location}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="w-4 h-4 mr-2 text-orange-500" />
                    <span>{project.duration}</span>
                  </div>
                </div>

                {/* View Details Button */}
                <button className="w-full bg-blue-900 hover:bg-orange-500 text-white py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center group hover:scale-105">
                  View Details
                  <ExternalLink className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Removed 'What Our Clients Say' section and testimonials */}
      </div>
    </section>
  );
};

export default Projects;
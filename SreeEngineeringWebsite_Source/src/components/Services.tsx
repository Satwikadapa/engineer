import React, { useEffect, useRef } from 'react';
import { Wrench, Layers, Paintbrush, Building, Users, Shield, ChevronDown, Droplets } from 'lucide-react';

const serviceGroups = [
  {
    icon: Wrench,
    title: 'Fabrication and Erection',
    image: '/fabrication-erection.jpg',
    items: [
      'Structural works',
      'Piping',
      'Storage tanks',
    ],
  },
  {
    icon: Paintbrush,
    title: 'Surface Preparation and Painting',
    image: 'https://images.pexels.com/photos/209235/pexels-photo-209235.jpeg?auto=compress&fit=crop&w=600&q=80',
    items: [
      'Abrasive blasting',
      'Sand blasting',
      'Copper slag',
      'Painting',
    ],
  },
  {
    icon: Building,
    title: 'Civil Works',
    image: 'https://images.pexels.com/photos/416405/pexels-photo-416405.jpeg?auto=compress&fit=crop&w=600&q=80',
    items: [
      'Foundations',
      'Precast',
      'Pre cast boundary wall',
      'Rod binding',
      'Shuttering',
      'Concreting services',
    ],
  },
  {
    icon: Layers,
    title: 'HDPE - LDPE',
    image: 'https://images.pexels.com/photos/46148/pexels-photo-46148.jpeg?auto=compress&fit=crop&w=600&q=80',
    items: [
      'HDPE/LDPE piping',
      'HDPE/LDPE sheet laying and jointing',
    ],
  },
  {
    icon: Shield,
    title: 'Fencing Works',
    image: 'https://images.pexels.com/photos/209251/pexels-photo-209251.jpeg?auto=compress&fit=crop&w=600&q=80',
    items: [
      'GI chain link fencing',
      'Barbed wire fencing',
      'Compound wall barbed fencing',
    ],
  },
  {
    icon: Users,
    title: 'Man Power Supply Services',
    image: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&fit=crop&w=600&q=80',
    items: [
      'Supply of ITI fitters, welders, electricians for plant operation & maintenance services',
      'Supply of arc and TIG welders, fabricators, riggers, helpers',
      'Supply of civil mason rod',
    ],
  },
  {
    icon: Droplets,
    title: 'Bitumen Laying Works',
    image: 'https://images.pexels.com/photos/4484078/pexels-photo-4484078.jpeg?auto=compress&fit=crop&w=600&q=80',
    items: [
      'Tank foundation bitumen laying',
    ],
  },
];

const Services = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elements = entry.target.querySelectorAll('.service-group');
            elements.forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('fade-in-up');
              }, index * 180);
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

  return (
    <section ref={sectionRef} id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="text-orange-500">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive construction and industrial solutions tailored for your project needs.
          </p>
        </div>
        {/* Service Groups */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {serviceGroups.map((group, idx) => (
            <div
              key={group.title}
              className="service-group opacity-0 translate-y-8 bg-white rounded-2xl shadow-lg p-8 flex flex-col gap-4 transition-all duration-700"
            >
              <div className="w-full h-40 rounded-xl overflow-hidden mb-4">
                <img src={group.image} alt={group.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex items-center gap-4 mb-2">
                <div className="w-14 h-14 bg-orange-500 rounded-xl flex items-center justify-center">
                  <group.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{group.title}</h3>
              </div>
              <ul className="pl-2 mt-2 space-y-2">
                {group.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-700 text-base">
                    <ChevronDown className="w-4 h-4 text-orange-400 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-blue-900 rounded-2xl p-8 md:p-12 hover:scale-105 transition-transform duration-300">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Need a Custom Solution?
            </h3>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Our expert team can design and implement tailored industrial solutions 
              to meet your specific requirements.
            </p>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              Discuss Your Project
            </button>
          </div>
        </div>
      </div>
      <style>{`
        .fade-in-up {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </section>
  );
};

export default Services;
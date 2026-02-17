import React, { useEffect, useRef } from 'react';
import { Shield, Award, Users, Target, CheckCircle, Clock } from 'lucide-react';
import { getFormattedYears } from '../utils/experienceCalculator';

const About = () => {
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

  const values = [
    {
      icon: Target,
      title: "Precision Engineering",
      description: "Every project is executed with meticulous attention to detail and engineering excellence."
    },
    {
      icon: Shield,
      title: "Safety First",
      description: "Uncompromising commitment to safety standards and protocols in all our operations."
    },
    {
      icon: CheckCircle,
      title: "Quality Assurance",
      description: "Rigorous quality control processes ensure superior results in every project."
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Highly skilled professionals with extensive experience in industrial contracting."
    }
  ];

  return (
    <section ref={sectionRef} id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="animate-on-scroll text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Construction Service Solutions for <span className="text-orange-500">Industrial Projects</span>
          </h2>
          <p className="animate-on-scroll text-xl text-gray-600 max-w-3xl mx-auto">
            With over 5+ years of experience in industrial contracting, SREE INFRA has established 
            itself as a trusted partner for comprehensive industrial solutions across various sectors.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Content */}
          <div>
            <h3 className="animate-on-scroll text-3xl font-bold text-gray-900 mb-6">
              Building Industrial Excellence Since 2020
            </h3>
            <p className="animate-on-scroll text-gray-600 mb-6 leading-relaxed">
              SREE INFRA was founded with a vision to provide world-class industrial contracting 
              services that meet the evolving needs of modern manufacturing and industrial facilities. 
              Our commitment to quality, safety, and innovation has made us a preferred partner for 
              leading industrial companies.
            </p>
            <p className="animate-on-scroll text-gray-600 mb-8 leading-relaxed">
              From precision fabrication to complex erection projects, we bring together cutting-edge 
              technology, skilled craftsmanship, and rigorous safety standards to deliver exceptional 
              results that exceed client expectations.
            </p>

            {/* Key Points */}
            <div className="space-y-4">
              <div className="animate-on-scroll flex items-start hover-lift">
                <CheckCircle className="w-6 h-6 text-orange-500 mr-3 mt-1 transition-transform duration-300 hover:scale-110" />
                <div>
                  <h4 className="font-semibold text-gray-900">Comprehensive Solutions</h4>
                  <p className="text-gray-600">End-to-end industrial contracting services</p>
                </div>
              </div>
            </div>

            {/* Advanced Equipment Section */}
            <div className="mt-8">
              <h4 className="animate-on-scroll font-semibold text-gray-900 mb-4 text-lg">Advanced Equipment</h4>
              <p className="animate-on-scroll text-gray-600 mb-4">
                We provide a comprehensive range of advanced equipment to support various industrial and infrastructure projects, including:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <div className="animate-on-scroll flex items-start hover-lift">
                  <CheckCircle className="w-5 h-5 text-orange-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Farana cranes</span>
                </div>
                <div className="animate-on-scroll flex items-start hover-lift">
                  <CheckCircle className="w-5 h-5 text-orange-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Hydra cranes</span>
                </div>
                <div className="animate-on-scroll flex items-start hover-lift">
                  <CheckCircle className="w-5 h-5 text-orange-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">JCB machines</span>
                </div>
                <div className="animate-on-scroll flex items-start hover-lift">
                  <CheckCircle className="w-5 h-5 text-orange-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Welding equipment</span>
                </div>
                <div className="animate-on-scroll flex items-start hover-lift">
                  <CheckCircle className="w-5 h-5 text-orange-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Blasting and epoxy painting equipment</span>
                </div>
                <div className="animate-on-scroll flex items-start hover-lift">
                  <CheckCircle className="w-5 h-5 text-orange-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Air compressors</span>
                </div>
                <div className="animate-on-scroll flex items-start hover-lift">
                  <CheckCircle className="w-5 h-5 text-orange-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Fabrication and erection tools and tackles</span>
                </div>
                <div className="animate-on-scroll flex items-start hover-lift">
                  <CheckCircle className="w-5 h-5 text-orange-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Civil project tools and tackles with testing equipment</span>
                </div>
                <div className="animate-on-scroll flex items-start hover-lift">
                  <CheckCircle className="w-5 h-5 text-orange-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Electrical generators</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="animate-on-scroll relative">
            <img
              src="https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
              alt="Industrial facility"
              className="rounded-2xl shadow-2xl hover:shadow-3xl transition-shadow duration-500"
            />
            <div className="absolute -bottom-6 -left-6 bg-orange-500 text-white p-6 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300">
              <div className="text-3xl font-bold">{getFormattedYears()}</div>
              <div className="text-sm">Years of Excellence</div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div>
          <h3 className="animate-on-scroll text-3xl font-bold text-gray-900 text-center mb-12">
            Our Core Values
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="animate-on-scroll text-center hover-lift">
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6 hover:bg-orange-500 transition-colors duration-300 group">
                  <value.icon className="w-8 h-8 text-blue-900 group-hover:text-white transition-colors duration-300" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h4>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
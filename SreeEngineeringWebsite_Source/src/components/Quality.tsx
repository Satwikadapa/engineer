import React from 'react';
import { CheckCircle, ClipboardList, FileText, Award, Shield, Users } from 'lucide-react';

const Quality = () => {
  return (
    <section id="quality" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Quality &amp; Safety
          </h2>
          <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto">
            At Sree Infra, quality and safety are not just priorities—they are fundamental to everything we do. We maintain the highest standards in all our operations to ensure exceptional results and zero accidents.
          </p>
        </div>

        {/* Main Two Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {/* Quality Standards */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Quality Standards</h3>
            <p className="text-gray-700 mb-6 text-sm">
              Our commitment to quality is reflected in our comprehensive quality management system and rigorous standards that ensure consistent, superior results.
            </p>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <Award className="w-8 h-8 text-orange-500 flex-shrink-0" />
                <div>
                  <div className="font-semibold text-gray-900">ISO Certification</div>
                  <div className="text-gray-600 text-sm">ISO 9001:2015 certified quality management system</div>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <ClipboardList className="w-8 h-8 text-orange-500 flex-shrink-0" />
                <div>
                  <div className="font-semibold text-gray-900">Quality Control</div>
                  <div className="text-gray-600 text-sm">Rigorous inspection and testing procedures</div>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Shield className="w-8 h-8 text-orange-500 flex-shrink-0" />
                <div>
                  <div className="font-semibold text-gray-900">Material Standards</div>
                  <div className="text-gray-600 text-sm">Premium grade materials and components</div>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <FileText className="w-8 h-8 text-orange-500 flex-shrink-0" />
                <div>
                  <div className="font-semibold text-gray-900">Documentation</div>
                  <div className="text-gray-600 text-sm">Comprehensive quality documentation and traceability</div>
                </div>
              </li>
            </ul>
          </div>

          {/* Safety Protocols */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Safety Protocols</h3>
            <p className="text-gray-700 mb-6 text-sm">
              Safety is our top priority. Our comprehensive safety protocols and continuous training ensure a secure work environment for all personnel.
            </p>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <Users className="w-8 h-8 text-blue-900 flex-shrink-0" />
                <div>
                  <div className="font-semibold text-gray-900">Safety Training</div>
                  <div className="text-gray-600 text-sm">Regular safety training and certification programs</div>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Shield className="w-8 h-8 text-blue-900 flex-shrink-0" />
                <div>
                  <div className="font-semibold text-gray-900">Risk Assessment</div>
                  <div className="text-gray-600 text-sm">Comprehensive risk assessment and mitigation strategies</div>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle className="w-8 h-8 text-blue-900 flex-shrink-0" />
                <div>
                  <div className="font-semibold text-gray-900">Emergency Procedures</div>
                  <div className="text-gray-600 text-sm">Well-defined emergency response protocols</div>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <ClipboardList className="w-8 h-8 text-blue-900 flex-shrink-0" />
                <div>
                  <div className="font-semibold text-gray-900">Safety Equipment</div>
                  <div className="text-gray-600 text-sm">Latest safety equipment and protective gear</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Certifications & Recognition */}
        <div className="bg-gray-50 rounded-2xl p-8 md:p-12 mt-8">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Our Certifications &amp; Recognition
            </h3>
            <p className="text-gray-600 text-sm max-w-2xl mx-auto">
              Industry recognition and certifications that validate our commitment to quality and safety
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
              <Award className="w-12 h-12 text-orange-500 mb-4" />
              <div className="font-bold text-gray-900 mb-1">ISO 9001:2015</div>
              <div className="text-xs text-gray-600 mb-2">Quality Management System</div>
            </div>
            <div className="flex flex-col items-center text-center">
              <Shield className="w-12 h-12 text-blue-900 mb-4" />
              <div className="font-bold text-gray-900 mb-1">OHSAS 18001</div>
              <div className="text-xs text-gray-600 mb-2">Occupational Health &amp; Safety</div>
            </div>
            <div className="flex flex-col items-center text-center">
              <FileText className="w-12 h-12 text-orange-500 mb-4" />
              <div className="font-bold text-gray-900 mb-1">NSIC Certificate</div>
              <div className="text-xs text-gray-600 mb-2">National Small Industries</div>
            </div>
            <div className="flex flex-col items-center text-center">
              <Users className="w-12 h-12 text-blue-900 mb-4" />
              <div className="font-bold text-gray-900 mb-1">Zero Accidents</div>
              <div className="text-xs text-gray-600 mb-2">Safety Achievement Record</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Quality;
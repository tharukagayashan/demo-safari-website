import React from 'react';
import { Card } from '../components/ui/card';
import { CheckCircle2, MapPin, Clock } from 'lucide-react';

const About = ({ aboutData }) => {
  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
              {aboutData.title}
            </h2>
            <p className="text-lg text-slate-700 leading-relaxed">
              {aboutData.description}
            </p>
            
            {/* Highlights */}
            <div className="space-y-4 pt-4">
              {aboutData.highlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 text-lg">{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Info Cards */}
          <div className="space-y-6">
            <Card className="p-8 border-2 border-emerald-100 hover:border-emerald-300 transition-all duration-300 hover:shadow-lg">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-emerald-100 rounded-full">
                  <MapPin className="h-6 w-6 text-emerald-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl text-slate-900 mb-2">Location</h3>
                  <p className="text-slate-700">{aboutData.location}</p>
                </div>
              </div>
            </Card>

            <Card className="p-8 border-2 border-amber-100 hover:border-amber-300 transition-all duration-300 hover:shadow-lg">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-amber-100 rounded-full">
                  <Clock className="h-6 w-6 text-amber-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl text-slate-900 mb-2">Operating Hours</h3>
                  <p className="text-slate-700">{aboutData.hours}</p>
                </div>
              </div>
            </Card>

            {/* Feature Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-3xl font-bold text-emerald-600">100+</div>
                <div className="text-sm text-slate-600 mt-1">Species</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-3xl font-bold text-emerald-600">35ha</div>
                <div className="text-sm text-slate-600 mt-1">Park Size</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-3xl font-bold text-emerald-600">1M+</div>
                <div className="text-sm text-slate-600 mt-1">Annual Visitors</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

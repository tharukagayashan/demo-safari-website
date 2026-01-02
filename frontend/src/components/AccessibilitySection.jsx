import React from 'react';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { CheckCircle2, Accessibility } from 'lucide-react';

const AccessibilitySection = ({ accessibilityData }) => {
  return (
    <section id="accessibility" className="py-24 bg-gradient-to-b from-emerald-50 to-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-600 rounded-full">
                <Accessibility className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
                {accessibilityData.title}
              </h2>
            </div>
            
            <p className="text-xl text-slate-700 leading-relaxed">
              We're committed to ensuring all visitors can enjoy the Night Safari experience. 
              Our park is designed with comprehensive accessibility features.
            </p>

            <Badge className="bg-emerald-600 text-white px-4 py-2 text-sm font-semibold">
              Inclusive for All Visitors
            </Badge>
          </div>

          {/* Right Content - Features Grid */}
          <Card className="p-8 border-2 border-emerald-100">
            <div className="grid sm:grid-cols-2 gap-4">
              {accessibilityData.features.map((feature, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-3 p-4 rounded-lg hover:bg-emerald-50 transition-colors duration-200"
                >
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 text-sm font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AccessibilitySection;

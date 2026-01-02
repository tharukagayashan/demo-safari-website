import React from 'react';
import { Card } from '../components/ui/card';
import { MapPin, Navigation, Lightbulb, Compass } from 'lucide-react';

const PlanVisit = ({ planVisitData }) => {
  const mapUrl = planVisitData.location;
  return (
    <section id="plan" className="py-24 bg-slate-900 text-white">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            {planVisitData.title}
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Everything you need to know to make the most of your visit
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Location & Directions */}
          <Card className="bg-slate-800 border-slate-700 p-8 space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-emerald-600 rounded-full">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white">Location & Directions</h3>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-slate-700/50 rounded-lg">
                <p className="text-emerald-400 font-semibold mb-1">Address</p>
                <p className="text-white">{planVisitData.address}</p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                  <Navigation className="h-5 w-5" />
                  <span>How to Get Here</span>
                </div>
                {planVisitData.directions.map((direction, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-slate-700/30 rounded-lg">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-slate-300 text-sm">{direction}</p>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Nearby Attractions & Tips */}
          <div className="space-y-8">
            {/* Nearby Attractions */}
            <Card className="bg-slate-800 border-slate-700 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-amber-600 rounded-full">
                  <Compass className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">Nearby Attractions</h3>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {planVisitData.nearbyAttractions.map((attraction, index) => (
                  <div
                    key={index}
                    className="p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors text-center"
                  >
                    <p className="text-white text-sm font-medium">{attraction}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Visitor Tips */}
            <Card className="bg-slate-800 border-slate-700 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-amber-600 rounded-full">
                  <Lightbulb className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">Visitor Tips</h3>
              </div>

              <div className="space-y-3">
                {planVisitData.tips.map((tip, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors">
                    <div className="w-6 h-6 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0 text-white text-sm font-bold">
                      {index + 1}
                    </div>
                    <p className="text-slate-300 text-sm">{tip}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* Map Placeholder */}
        <Card className="mt-10 bg-slate-900/80 border border-slate-700 rounded-2xl overflow-hidden shadow-xl">

          {/* Map Wrapper */}
          <div className="relative w-full h-[420px]">

            {/* Google Map */}
            <iframe
              src={mapUrl}
              className="absolute inset-0 w-full h-full"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Night Safari Location"
            />

            {/* Gradient Overlay for readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

            {/* Floating Info Card */}
            <div className="absolute bottom-6 left-6 right-6 md:left-10 md:right-auto md:max-w-md
                    bg-slate-900/90 backdrop-blur-md border border-slate-700
                    rounded-xl p-5 shadow-2xl">

              <div className="flex items-start gap-4">
                <div className="bg-emerald-500/20 p-3 rounded-lg">
                  <MapPin size={24} className="text-emerald-400" />
                </div>

                <div className="space-y-1">
                  <h3 className="text-white font-semibold text-lg">
                    Night Safari Singapore
                  </h3>
                  <p className="text-slate-300 text-sm">
                    80 Mandai Lake Rd, Singapore 729826
                  </p>
                  <p className="text-slate-400 text-xs">
                    Opens daily from 7:15 PM
                  </p>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-4">
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=80+Mandai+Lake+Rd+Singapore+729826"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium
                     text-emerald-400 hover:text-emerald-300 transition"
                >
                  Get Directions →
                </a>
              </div>
            </div>
          </div>

        </Card>

      </div>
    </section>
  );
};

export default PlanVisit;

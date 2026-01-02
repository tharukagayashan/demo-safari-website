import React from 'react';
import { Card } from '../components/ui/card';
import { UtensilsCrossed, ShowerHead, Coffee, Tent, ParkingSquare, ShoppingBag } from 'lucide-react';

const iconMap = {
  UtensilsCrossed,
  ShowerHead,
  Coffee,
  Tent,
  ParkingSquare,
  ShoppingBag
};

const Facilities = ({ facilitiesData }) => {
  return (
    <section id="facilities" className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
            Facilities & Amenities
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Everything you need for a comfortable and memorable visit
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilitiesData.map((facility) => {
            const IconComponent = iconMap[facility.icon];
            
            return (
              <Card 
                key={facility.id}
                className="group overflow-hidden border-2 border-slate-100 hover:border-emerald-300 transition-all duration-300 hover:shadow-xl cursor-pointer"
              >
                {/* Image or Icon Background */}
                {facility.image ? (
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={facility.image} 
                      alt={facility.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent"></div>
                    
                    {/* Icon Badge */}
                    <div className="absolute bottom-4 left-4 p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg">
                      {IconComponent && <IconComponent className="h-6 w-6 text-emerald-700" />}
                    </div>
                  </div>
                ) : (
                  <div className="h-48 bg-gradient-to-br from-emerald-100 to-emerald-50 flex items-center justify-center">
                    <div className="p-6 bg-white rounded-full shadow-lg">
                      {IconComponent && <IconComponent className="h-12 w-12 text-emerald-700" />}
                    </div>
                  </div>
                )}

                {/* Content */}
                <div className="p-6 space-y-2">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                    {facility.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {facility.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Facilities;

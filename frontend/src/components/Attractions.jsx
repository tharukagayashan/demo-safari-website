import React from 'react';
import { Card } from '../components/ui/card';
import { Train, Moon, Eye, Theater, Trees, Cat } from 'lucide-react';

const iconMap = {
  Train,
  Moon,
  Eye,
  Theater,
  Trees,
  Cat
};

const Attractions = ({ attractionsData }) => {
  return (
    <section id="attractions" className="py-24 bg-slate-900 text-white">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            Attractions & Experiences
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Discover unique nocturnal wildlife experiences and adventures that await you
          </p>
        </div>

        {/* Attractions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {attractionsData.map((attraction) => {
            const IconComponent = iconMap[attraction.icon];
            
            return (
              <Card 
                key={attraction.id} 
                className="group overflow-hidden bg-slate-800 border-slate-700 hover:border-emerald-500 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/20 cursor-pointer"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={attraction.image} 
                    alt={attraction.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
                  
                  {/* Icon Badge */}
                  <div className="absolute top-4 right-4 p-3 bg-emerald-600 rounded-full shadow-lg">
                    {IconComponent && <IconComponent className="h-6 w-6 text-white" />}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <h3 className="text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {attraction.title}
                  </h3>
                  <p className="text-slate-300 leading-relaxed">
                    {attraction.description}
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

export default Attractions;

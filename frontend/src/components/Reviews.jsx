import React from 'react';
import { Card } from '../components/ui/card';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Star, Quote } from 'lucide-react';

const Reviews = ({ reviewsData }) => {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star 
        key={index}
        className={`h-4 w-4 ${
          index < rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
        }`}
      />
    ));
  };

  return (
    <section id="reviews" className="py-24 bg-slate-900 text-white">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold">
            Visitor Reviews & Ratings
          </h2>
          
          {/* Overall Rating */}
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-6xl font-bold text-emerald-400">{reviewsData.overallRating}</span>
              <div className="flex flex-col items-start">
                <div className="flex gap-1">
                  {renderStars(Math.round(reviewsData.overallRating))}
                </div>
                <span className="text-slate-400 text-sm mt-1">
                  {reviewsData.totalReviews.toLocaleString()} reviews
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {reviewsData.testimonials.map((review) => (
            <Card 
              key={review.id}
              className="relative bg-slate-800 border-slate-700 p-8 hover:border-emerald-500 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/10"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-4 right-4 h-12 w-12 text-emerald-600/20" />
              
              <div className="space-y-4">
                {/* User Info */}
                <div className="flex items-center gap-4">
                  <Avatar className="h-14 w-14 border-2 border-emerald-500">
                    <AvatarFallback className="bg-emerald-600 text-white font-semibold">
                      {review.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg text-white">{review.name}</h4>
                    <p className="text-sm text-slate-400">{review.date}</p>
                  </div>
                  <div className="flex gap-1">
                    {renderStars(review.rating)}
                  </div>
                </div>

                {/* Review Comment */}
                <p className="text-slate-300 leading-relaxed relative z-10">
                  {review.comment}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button className="text-emerald-400 hover:text-emerald-300 font-semibold text-lg transition-colors underline decoration-2 underline-offset-4">
            Read More Reviews
          </button>
        </div>
      </div>
    </section>
  );
};

export default Reviews;

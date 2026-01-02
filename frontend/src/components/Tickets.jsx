import React, { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { CheckCircle2, Ticket, Smartphone } from 'lucide-react';

const Tickets = ({ ticketData }) => {
  const [selectedTicket, setSelectedTicket] = useState(null);

  const handleBooking = (ticketId) => {
    setSelectedTicket(ticketId);
    // Mock booking - in real implementation, this would open a booking form
    setTimeout(() => {
      alert(`Ticket selected: ${ticketData.options.find(t => t.id === ticketId)?.title}\n\nIn a live version, this would proceed to checkout.`);
      setSelectedTicket(null);
    }, 500);
  };

  return (
    <section id="tickets" className="py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12 space-y-4">
          <Badge className="bg-emerald-600 text-white px-4 py-2 text-sm font-semibold">
            {ticketData.notice}
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
            Tickets & Pricing
          </h2>
          <div className="flex items-center justify-center gap-3 text-slate-600">
            <Smartphone className="h-5 w-5" />
            <span>{ticketData.mobileTicket && 'Mobile tickets available'}</span>
          </div>
        </div>

        {/* Ticket Options */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {ticketData.options.map((ticket) => (
            <Card 
              key={ticket.id}
              className={`relative overflow-hidden transition-all duration-300 hover:shadow-2xl ${
                ticket.id === 3 ? 'border-2 border-emerald-500 shadow-lg' : 'border border-slate-200'
              }`}
            >
              {/* Best Value Badge */}
              {ticket.id === 3 && (
                <div className="absolute top-0 right-0 bg-emerald-600 text-white px-4 py-1 text-sm font-semibold rounded-bl-lg">
                  Best Value
                </div>
              )}

              <div className="p-8 space-y-6">
                {/* Ticket Icon */}
                <div className="flex items-center justify-center">
                  <div className="p-4 bg-emerald-100 rounded-full">
                    <Ticket className="h-8 w-8 text-emerald-700" />
                  </div>
                </div>

                {/* Title & Price */}
                <div className="text-center space-y-2">
                  <h3 className="text-2xl font-bold text-slate-900">{ticket.title}</h3>
                  <div className="text-5xl font-bold text-emerald-600">{ticket.price}</div>
                  <p className="text-slate-600">{ticket.description}</p>
                </div>

                {/* Features */}
                <div className="space-y-3 py-4">
                  {ticket.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Book Button */}
                <Button 
                  onClick={() => handleBooking(ticket.id)}
                  disabled={selectedTicket === ticket.id}
                  className={`w-full py-6 text-lg font-semibold rounded-full transition-all duration-300 ${
                    ticket.id === 3 
                      ? 'bg-emerald-600 hover:bg-emerald-700' 
                      : 'bg-slate-800 hover:bg-slate-900'
                  }`}
                >
                  {selectedTicket === ticket.id ? 'Processing...' : 'Buy Tickets Now'}
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <p className="text-center text-slate-600 text-sm">
          {ticketData.additionalInfo}
        </p>
      </div>
    </section>
  );
};

export default Tickets;

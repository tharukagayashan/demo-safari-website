// Mock data for Night Safari Wildlife Park website

export const heroData = {
  title: "Discover Wildlife After Dark",
  subtitle: "A world-famous night zoo with tram rides and walking trails through lush rainforest",
  heroImage: "https://images.pexels.com/photos/1750820/pexels-photo-1750820.jpeg",
  ctaButtons: [
    { text: "Book Tickets", link: "/tickets" },
    { text: "Plan Your Visit", link: "/plan" }
  ]
};

export const aboutData = {
  title: "About the Park",
  description: "A world-renowned Night Safari Wildlife Park offering unique nocturnal animal experiences. Our park features tram rides, walking trails, and live animal presentations in a stunning rainforest environment.",
  highlights: [
    "Rainforest environment",
    "Nocturnal wildlife encounters",
    "Educational and family-friendly experiences"
  ],
  location: "80 Mandai Lake Rd, Singapore 729826",
  hours: "Open daily from 7:15 PM"
};

export const attractionsData = [
  {
    id: 1,
    title: "Guided Tram Rides",
    description: "Explore the night safari on our comfortable guided tram with English commentary",
    icon: "Train",
    image: "https://images.unsplash.com/photo-1535940587896-3a4e0ce292f4"
  },
  {
    id: 2,
    title: "Nocturnal Animal Trails",
    description: "Walk through carefully designed trails to observe animals in their natural nocturnal habitat",
    icon: "Moon",
    image: "https://images.unsplash.com/photo-1656955191761-794c5160a23d"
  },
  {
    id: 3,
    title: "Wildlife Encounters",
    description: "Get up close with elephants, tigers, leopards, and rhinos in safe viewing areas",
    icon: "Eye",
    image: "https://images.pexels.com/photos/14954798/pexels-photo-14954798.jpeg"
  },
  {
    id: 4,
    title: "Amphitheatre Animal Shows",
    description: "Enjoy entertaining and educational animal presentations at our outdoor amphitheatre",
    icon: "Theater",
    image: "https://images.pexels.com/photos/35413122/pexels-photo-35413122.jpeg"
  },
  {
    id: 5,
    title: "Rainforest Walking Trails",
    description: "Immerse yourself in nature with guided walks through pristine rainforest paths",
    icon: "Trees",
    image: "https://images.pexels.com/photos/1735675/pexels-photo-1735675.jpeg"
  },
  {
    id: 6,
    title: "Tiger Territory",
    description: "Witness majestic tigers in their specially designed nocturnal habitat",
    icon: "Cat",
    image: "https://images.pexels.com/photos/792381/pexels-photo-792381.jpeg"
  }
];

export const ticketData = {
  notice: "Book in Advance Recommended",
  options: [
    {
      id: 1,
      title: "Adult Ticket",
      price: "$49",
      description: "Standard admission for adults (13+ years)",
      features: ["Tram ride included", "Access to all trails", "Valid for selected date"]
    },
    {
      id: 2,
      title: "Child Ticket",
      price: "$33",
      description: "For children aged 3-12 years",
      features: ["Tram ride included", "Access to all trails", "Valid for selected date"]
    },
    {
      id: 3,
      title: "Family Package",
      price: "$145",
      description: "2 Adults + 2 Children",
      features: ["Tram ride included", "Access to all trails", "Best value for families", "Valid for selected date"]
    }
  ],
  additionalInfo: "Additional fees may apply for special experiences",
  mobileTicket: true
};

export const reviewsData = {
  overallRating: 4.3,
  totalReviews: 33941,
  testimonials: [
    {
      id: 1,
      name: "Sarah Johnson",
      rating: 5,
      date: "2 weeks ago",
      comment: "Absolutely amazing experience! The tram ride was informative and we saw so many animals. Perfect for families with children.",
      avatar: "SJ"
    },
    {
      id: 2,
      name: "Michael Chen",
      rating: 4,
      date: "1 month ago",
      comment: "Excellent tram rides and animal shows. Staff were very helpful and knowledgeable. Would definitely recommend booking in advance.",
      avatar: "MC"
    },
    {
      id: 3,
      name: "Emma Williams",
      rating: 5,
      date: "3 weeks ago",
      comment: "The night safari experience was magical! Seeing nocturnal animals in their element was unforgettable. The walking trails were well-maintained.",
      avatar: "EW"
    },
    {
      id: 4,
      name: "David Martinez",
      rating: 4,
      date: "1 week ago",
      comment: "Great family outing! Kids loved the animal shows at the amphitheatre. Food options were decent and facilities were clean.",
      avatar: "DM"
    }
  ]
};

export const facilitiesData = [
  {
    id: 1,
    title: "Restaurants & Food Court",
    description: "Ulu Ulu Safari Restaurant and various food stations",
    icon: "UtensilsCrossed",
    image: "https://images.unsplash.com/photo-1759866614095-d867221143f7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwyfHxvdXRkb29yJTIwcmVzdGF1cmFudCUyMGFtYmllbnQlMjBsaWdodGluZ3xlbnwwfHx8fDE3NjczNzY5MDR8MA&ixlib=rb-4.1.0&q=85"
  },
  {
    id: 2,
    title: "Rest Facilities",
    description: "Public toilets and rest areas throughout the park",
    icon: "ShowerHead",
    image: "https://images.unsplash.com/photo-1759866614103-376bde0fc66f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwzfHxvdXRkb29yJTIwcmVzdGF1cmFudCUyMGFtYmllbnQlMjBsaWdodGluZ3xlbnwwfHx8fDE3NjczNzY5MDR8MA&ixlib=rb-4.1.0&q=85"
  },
  {
    id: 3,
    title: "Refreshments",
    description: "Vending machines and beverage stations",
    icon: "Coffee",
    image: "https://images.unsplash.com/photo-1752606300942-c395b2d691e6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHw0fHxvdXRkb29yJTIwcmVzdGF1cmFudCUyMGFtYmllbnQlMjBsaWdodGluZ3xlbnwwfHx8fDE3NjczNzY5MDR8MA&ixlib=rb-4.1.0&q=85"
  },
  {
    id: 4,
    title: "Picnic Areas",
    description: "Designated picnic tables for family gatherings",
    icon: "Tent",
    image: "https://images.pexels.com/photos/32671310/pexels-photo-32671310.jpeg"
  },
  {
    id: 5,
    title: "Parking",
    description: "Paid multi-storey parking available on-site",
    icon: "ParkingSquare",
    image: "https://images.pexels.com/photos/15158145/pexels-photo-15158145.jpeg"
  },
  {
    id: 6,
    title: "Gift Shop",
    description: "Souvenir shop with wildlife-themed merchandise",
    icon: "ShoppingBag",
    image: "https://images.pexels.com/photos/6119142/pexels-photo-6119142.jpeg"
  }
];

export const accessibilityData = {
  title: "Accessibility & Services",
  features: [
    "Wheelchair-accessible parking",
    "Wheelchair-accessible entrances",
    "Wheelchair-accessible seating",
    "Wheelchair-accessible toilets",
    "Assisted listening devices",
    "Hearing loop available",
    "Kid-friendly activities",
    "Family-friendly hikes",
    "On-site services"
  ]
};

export const galleryData = [
  {
    id: 1,
    title: "Tawny Frogmouth Owl",
    image: "https://images.unsplash.com/photo-1630713769856-033f6a1e20d1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwyfHxub2N0dXJuYWwlMjBhbmltYWxzfGVufDB8fHx8MTc2NzM3NjgzN3ww&ixlib=rb-4.1.0&q=85"
  },
  {
    id: 2,
    title: "Western Tarsier",
    image: "https://images.unsplash.com/photo-1706574549909-1000ecc9e06a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHw0fHxub2N0dXJuYWwlMjBhbmltYWxzfGVufDB8fHx8MTc2NzM3NjgzN3ww&ixlib=rb-4.1.0&q=85"
  },
  {
    id: 3,
    title: "Giraffe in Safari",
    image: "https://images.unsplash.com/photo-1763878119119-aff0820121fd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwxfHx3aWxkbGlmZSUyMHNhZmFyaXxlbnwwfHx8fDE3NjczNzY4NDJ8MA&ixlib=rb-4.1.0&q=85"
  },
  {
    id: 4,
    title: "Standing Giraffe",
    image: "https://images.unsplash.com/photo-1731355776006-9567df865d94?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwyfHx3aWxkbGlmZSUyMHNhZmFyaXxlbnwwfHx8fDE3NjczNzY4NDJ8MA&ixlib=rb-4.1.0&q=85"
  },
  {
    id: 5,
    title: "Zebra Grazing",
    image: "https://images.unsplash.com/photo-1674787657711-e8e84fc89c19?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwzfHx3aWxkbGlmZSUyMHNhZmFyaXxlbnwwfHx8fDE3NjczNzY4NDJ8MA&ixlib=rb-4.1.0&q=85"
  },
  {
    id: 6,
    title: "Elephants in the Wild",
    image: "https://images.unsplash.com/photo-1664270734194-256bbb732959?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHw0fHx3aWxkbGlmZSUyMHNhZmFyaXxlbnwwfHx8fDE3NjczNzY4NDJ8MA&ixlib=rb-4.1.0&q=85"
  },
  {
    id: 7,
    title: "Rhinos and Wildlife",
    image: "https://images.unsplash.com/photo-1763879184289-5e8a9ff7ca0c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxyaGlubyUyMGRlZXJ8ZW58MHx8fHwxNzY3Mzc2ODQ4fDA&ixlib=rb-4.1.0&q=85"
  },
  {
    id: 8,
    title: "Owl-faced Monkey",
    image: "https://images.unsplash.com/photo-1703437872295-955e5be8256c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njl8MHwxfHNlYXJjaHwxfHxtb25rZXklMjBvd2x8ZW58MHx8fHwxNzY3Mzc2ODU2fDA&ixlib=rb-4.1.0&q=85"
  }
];

export const planVisitData = {
  title: "Plan Your Visit",
  address: "80 Mandai Lake Rd, Singapore 729826",
  directions: [
    "By Car: Take the Bukit Timah Expressway (BKE) and exit at Mandai Road",
    "By Public Transport: Take bus service 927 from Choa Chu Kang MRT or Ang Mo Kio MRT",
    "By Taxi/Grab: Direct drop-off at main entrance"
  ],
  location: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.087215044013!2d103.81523401538842!3d1.404635737472087!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da17a4fb91aee1%3A0x14e80f3f2aca7762!2sNight%20Safari%20Singapore!5e0!3m2!1sen!2ssg!4v1704345600000!5m2!1sen!2ssg",
  nearbyAttractions: [
    "Mandai Wildlife Reserve",
    "Singapore Zoo",
    "River Wonders",
    "Bird Paradise"
  ],
  tips: [
    "Download the official Mandai Wildlife app for navigation",
    "Arrive 30 minutes before opening for parking",
    "Wear comfortable walking shoes",
    "Bring insect repellent",
    "Book tickets online in advance to avoid queues"
  ]
};

export const footerData = {
  quickLinks: [
    { title: "Tickets", link: "/tickets" },
    { title: "Reviews", link: "/reviews" },
    { title: "Contact", link: "/contact" },
    { title: "FAQs", link: "/faqs" },
    { title: "About Us", link: "/about" }
  ],
  contact: {
    email: "info@nightsafari.com.sg",
    phone: "+65 6269 3411",
    hours: "7:15 PM - 12:00 AM (Daily)"
  },
  social: [
    { platform: "Facebook", icon: "Facebook", link: "#" },
    { platform: "Instagram", icon: "Instagram", link: "#" },
    { platform: "Twitter", icon: "Twitter", link: "#" },
    { platform: "Youtube", icon: "Youtube", link: "#" }
  ],
  copyright: "© 2025 Night Safari Wildlife Park. All rights reserved."
};
